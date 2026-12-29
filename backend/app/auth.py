import os

from datetime import datetime, timedelta, timezone
from dotenv import load_dotenv
from jose import jwt
from jose import JWTError
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session

from app.database import get_db
from app import models

# Load environment variables
load_dotenv()

# JWT configuration
SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30")
)

if not SECRET_KEY:
    raise RuntimeError("SECRET_KEY is missing from .env file")


# Generate JWT access token
def create_access_token(data: dict):

    to_encode = data.copy()

    # Set token expiration time
    expire = datetime.now(timezone.utc) + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({
        "exp": expire
    })

    # Generate signed JWT token
    encoded_jwt = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return encoded_jwt

# Verify JWT access token
def verify_access_token(token: str):

    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        # Get user ID from token
        user_id = payload.get("sub")

        # Get user role from token
        user_role = payload.get("role")

        if user_id is None or user_role is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token",
                headers={"WWW-Authenticate": "Bearer"}
            )

        return payload

    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"}
        )

# Extract Bearer token from request
security = HTTPBearer(auto_error=False)


# Get currently logged-in user
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):

    # Check whether token exists
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required",
            headers={"WWW-Authenticate": "Bearer"}
        )

    # Verify token
    payload = verify_access_token(credentials.credentials)

    user_id = int(payload["sub"])
    user_role = payload["role"]

    # Find user according to role
    if user_role == "client":
        user = db.query(models.Client).filter(
            models.Client.id == user_id
        ).first()

    elif user_role == "employee":
        user = db.query(models.Employee).filter(
            models.Employee.id == user_id
        ).first()

    elif user_role == "admin":
        user = db.query(models.Admin).filter(
            models.Admin.id == user_id
        ).first()

    else:
        raise HTTPException(
            status_code=403,
            detail="Invalid user role"
        )

    # Check whether user exists
    if not user:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    return {
        "user": user,
        "role": user_role
    }

# Check user role
def require_role(*allowed_roles: str):

    def role_checker(
        current_user: dict = Depends(get_current_user)
    ):
        if current_user["role"] not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You don't have permission to access this resource"
            )

        return current_user

    return role_checker
