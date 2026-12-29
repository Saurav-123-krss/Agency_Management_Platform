from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.auth import create_access_token
from app.database import get_db
from app import models, schemas
from pwdlib import PasswordHash
from app.auth import create_access_token, require_role


router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)

password_hash = PasswordHash.recommended()


@router.post("/register", response_model=schemas.EmployeeResponse)
def register_employee(
    employee: schemas.EmployeeCreate,
    db: Session = Depends(get_db)
):
    # Check whether email already exists
    existing_employee = db.query(models.Employee).filter(
        models.Employee.email == employee.email
    ).first()

    if existing_employee:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    # Hash the password
    hashed_password = password_hash.hash(employee.password)

    # Create new employee
    new_employee = models.Employee(
        name=employee.name,
        email=employee.email,
        password=hashed_password,
        role=employee.role
    )

    # Save employee in database
    db.add(new_employee)
    db.commit()
    db.refresh(new_employee)

    return new_employee

@router.post("/login", response_model=schemas.TokenResponse)
def login_employee(
    employee: schemas.EmployeeLogin,
    db: Session = Depends(get_db)
):
    # Find employee by email
    existing_employee = db.query(models.Employee).filter(
        models.Employee.email == employee.email
    ).first()

    # Check employee exists
    if not existing_employee:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    # Verify password
    if not password_hash.verify(
        employee.password,
        existing_employee.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    # Generate JWT token
    access_token = create_access_token(
        data={
            "sub": str(existing_employee.id),
            "role": "employee"
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user_id": existing_employee.id,
        "role": "employee"
    }
    
@router.get("/me")
def get_employee_profile(
    current_user: dict = Depends(require_role("employee"))
):
    employee = current_user["user"]

    return {
        "id": employee.id,
        "name": employee.name,
        "email": employee.email
    }

@router.get("/", response_model=list[schemas.EmployeeResponse])
def get_all_employees(
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_role("admin"))
):
    employees = db.query(models.Employee).all()

    return employees
