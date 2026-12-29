from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas
from app.auth import require_role

router = APIRouter(
    prefix="/projects",
    tags=["Projects"]
)

@router.post(
    "/create",
    response_model=schemas.ProjectResponse,
    status_code=status.HTTP_201_CREATED
)
def create_project(
    project: schemas.ProjectCreate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_role("client"))
):
    client_id = current_user["user"].id

    new_project = models.Project(
        project_name=project.project_name,
        category=project.category,
        description=project.description,
        budget=project.budget,
        deadline=project.deadline,
        client_id=client_id
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)

    return new_project

@router.get("/")
def get_all_projects(
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_role("admin"))
):
    projects = db.query(models.Project).all()

    result = []

    for project in projects:
        client = db.query(models.Client).filter(
            models.Client.id == project.client_id
        ).first()

        employee = None

        if project.employee_id:
            employee = db.query(models.Employee).filter(
                models.Employee.id == project.employee_id
            ).first()

        result.append({
            "id": project.id,
            "project_name": project.project_name,
            "category": project.category,
            "description": project.description,
            "budget": project.budget,
            "deadline": project.deadline,
            "status": project.status,
            "client_id": project.client_id,
            "client_name": client.name if client else None,
            "employee_id": project.employee_id,
            "employee_name": employee.name if employee else None
        })

    return result

@router.put("/{project_id}/assign")
def assign_employee(
    project_id: int,
    assignment: schemas.AssignEmployee,
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_role("admin"))
):
    # Find the project
    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    # Find the employee
    employee = db.query(models.Employee).filter(
        models.Employee.id == assignment.employee_id
    ).first()

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    # Assign employee to project
    project.employee_id = employee.id
    project.status = "Assigned"

    # Save changes
    db.commit()
    db.refresh(project)

    return {
        "message": "Employee assigned successfully",
        "project_id": project.id,
        "employee_id": employee.id,
        "employee_name": employee.name,
        "status": project.status
    }

@router.put("/{project_id}/status")
def update_project_status(
    project_id: int,
    status_update: schemas.ProjectStatusUpdate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_role("employee"))
):
    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    # Check whether this project belongs to the logged-in employee
    if project.employee_id != current_user["user"].id:
        raise HTTPException(
            status_code=403,
            detail="You cannot update another employee's project"
        )

    # Employees can only set these two statuses
    allowed_statuses = ["In Progress", "Completed"]

    if status_update.status not in allowed_statuses:
        raise HTTPException(
            status_code=400,
            detail="Invalid project status"
        )

    project.status = status_update.status

    db.commit()
    db.refresh(project)

    return {
        "message": "Project status updated successfully",
        "project": project
    }

@router.get(
    "/employee/{employee_id}",
    response_model=list[schemas.EmployeeProjectResponse]
)
def get_employee_projects(
    employee_id: int,
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_role("employee"))
):
    # Check employee ownership
    if current_user["user"].id != employee_id:
        raise HTTPException(
            status_code=403,
            detail="You cannot access another employee's projects"
        )

    # Find employee
    employee = db.query(models.Employee).filter(
        models.Employee.id == employee_id
    ).first()

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    # Get assigned projects
    projects = db.query(models.Project).filter(
        models.Project.employee_id == employee_id
    ).all()

    return projects

@router.get("/client/{client_id}")
def get_client_projects(
    client_id: int,
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_role("client"))
):
    if current_user["user"].id != client_id:
        raise HTTPException(
            status_code=403,
            detail="You cannot access another client's projects"
        )

    projects = db.query(models.Project).filter(
        models.Project.client_id == client_id
    ).all()

    result = []

    for project in projects:
        employee = None

        if project.employee_id:
            employee = db.query(models.Employee).filter(
                models.Employee.id == project.employee_id
            ).first()

        result.append({
            "id": project.id,
            "project_name": project.project_name,
            "category": project.category,
            "description": project.description,
            "budget": project.budget,
            "deadline": project.deadline,
            "status": project.status,
            "client_id": project.client_id,
            "employee_id": project.employee_id,
            "employee_name": employee.name if employee else None
        })

    return result

@router.put("/{project_id}/client/{client_id}")
def update_client_project(
    project_id: int,
    client_id: int,
    project_update: schemas.ProjectUpdate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_role("client"))
):
    # Find the project
    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    if current_user["user"].id != client_id:
       raise HTTPException(
          status_code=403,
          detail="You cannot edit another client's project"
    )

    # Check project ownership
    if project.client_id != client_id:
        raise HTTPException(
            status_code=403,
            detail="You cannot edit another client's project"
        )

    # Allow editing only Pending projects
    if project.status != "Pending":
        raise HTTPException(
            status_code=400,
            detail="Only Pending projects can be edited"
        )

    # Get only the fields provided by the client
    update_data = project_update.model_dump(exclude_unset=True)

    if not update_data:
        raise HTTPException(
            status_code=400,
            detail="No update data provided"
        )

    # Update project fields
    for field, value in update_data.items():
        setattr(project, field, value)

    # Save changes
    db.commit()
    db.refresh(project)

    return {
        "message": "Project updated successfully",
        "project": schemas.ProjectResponse.model_validate(project)
    }

@router.delete("/{project_id}/client/{client_id}")
def delete_client_project(
    project_id: int,
    client_id: int,
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_role("client"))
):
    # Verify logged-in client
    if current_user["user"].id != client_id:
        raise HTTPException(
            status_code=403,
            detail="You cannot delete another client's project"
        )

    # Find the project
    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    # Check project ownership
    if project.client_id != client_id:
        raise HTTPException(
            status_code=403,
            detail="You cannot delete another client's project"
        )

    # Only Pending projects can be deleted
    if project.status != "Pending":
        raise HTTPException(
            status_code=400,
            detail="Only Pending projects can be deleted"
        )

    db.delete(project)
    db.commit()

    return {
        "message": "Project deleted successfully",
        "project_id": project_id
    }

@router.get("/{project_id}")
def get_project_details(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_role("admin"))
):
    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    client = db.query(models.Client).filter(
        models.Client.id == project.client_id
    ).first()

    employee = None

    if project.employee_id:
        employee = db.query(models.Employee).filter(
            models.Employee.id == project.employee_id
        ).first()

    return {
        "id": project.id,
        "project_name": project.project_name,
        "category": project.category,
        "description": project.description,
        "budget": project.budget,
        "deadline": project.deadline,
        "status": project.status,
        "client_id": project.client_id,
        "client_name": client.name if client else None,
        "employee_id": project.employee_id,
        "employee_name": employee.name if employee else None
    }
