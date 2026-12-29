from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas
from pwdlib import PasswordHash
from app.auth import create_access_token
from app.auth import require_role

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)

password_hash = PasswordHash.recommended()

@router.post("/login", response_model=schemas.TokenResponse)
def login_admin(
    admin: schemas.AdminLogin,
    db: Session = Depends(get_db)
):
    # Find admin by email
    existing_admin = db.query(models.Admin).filter(
        models.Admin.email == admin.email
    ).first()

    # Check admin exists
    if not existing_admin:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    # Verify password
    if not password_hash.verify(
        admin.password,
        existing_admin.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    # Generate JWT token
    access_token = create_access_token(
        data={
            "sub": str(existing_admin.id),
            "role": "admin"
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user_id": existing_admin.id,
        "role": "admin"
    }

@router.get("/me", response_model=schemas.AdminResponse)
def get_admin_profile(
    current_user: dict = Depends(require_role("admin"))
):
    return current_user["user"]
