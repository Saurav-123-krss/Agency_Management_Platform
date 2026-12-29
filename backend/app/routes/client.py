from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas
from app.auth import require_role
from pwdlib import PasswordHash
from app.auth import create_access_token

router = APIRouter(
    prefix="/clients",
    tags=["Clients"]
)

password_hash = PasswordHash.recommended()

@router.get("/")
def get_all_clients(
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_role("admin"))
):
    clients = db.query(models.Client).all()

    result = []

    for client in clients:
        project_count = db.query(models.Project).filter(
            models.Project.client_id == client.id
        ).count()

        result.append({
            "id": client.id,
            "name": client.name,
            "email": client.email,
            "projects": project_count
        })

    return result


@router.post("/register", response_model=schemas.ClientResponse)
def register_client(
    client: schemas.ClientCreate,
    db: Session = Depends(get_db)
):
    # Check whether email already exists
    existing_client = db.query(models.Client).filter(
        models.Client.email == client.email
    ).first()

    if existing_client:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    # Hash the password
    hashed_password = password_hash.hash(client.password)

    # Create new client
    new_client = models.Client(
        name=client.name,
        email=client.email,
        password=hashed_password
    )

    # Save client in database
    db.add(new_client)
    db.commit()
    db.refresh(new_client)

    return new_client

@router.post("/login", response_model=schemas.TokenResponse)
def login_client(
    client: schemas.ClientLogin,
    db: Session = Depends(get_db)
):
    # Find client by email
    existing_client = db.query(models.Client).filter(
        models.Client.email == client.email
    ).first()

    # Check whether client exists
    if not existing_client:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    # Verify password
    if not password_hash.verify(
        client.password,
        existing_client.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    # Generate JWT token
    access_token = create_access_token(
        data={
            "sub": str(existing_client.id),
            "role": "client"
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user_id": existing_client.id,
        "role": "client"
    }
    
@router.get("/me")
def get_client_profile(
    current_user: dict = Depends(require_role("client"))
):
    client = current_user["user"]

    return {
        "id": client.id,
        "name": client.name,
        "email": client.email
    }
