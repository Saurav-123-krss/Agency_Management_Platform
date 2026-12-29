from pydantic import BaseModel, EmailStr, ConfigDict
from datetime import date, datetime
from decimal import Decimal
from typing import Optional

# Data received during client registration
class ClientCreate(BaseModel):
    name: str
    email: EmailStr
    password: str

# Data returned to the frontend
class ClientResponse(BaseModel):
    id: int
    name: str
    email: EmailStr

    model_config = ConfigDict(from_attributes=True)

# Employee Registration
class EmployeeCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str = "Employee"


# Employee Response
class EmployeeResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str

    model_config = ConfigDict(from_attributes=True)


# Project Creation
class ProjectCreate(BaseModel):
    project_name: str
    category: str
    description: str
    budget: Decimal
    deadline: date

# Project Response
class ProjectResponse(BaseModel):
    id: int
    project_name: str
    category: str
    description: str
    budget: Decimal
    deadline: date
    status: str
    client_id: int
    employee_id: Optional[int] = None
    created_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

# AssignEmployee
class AssignEmployee(BaseModel):
    employee_id: int

class ProjectStatusUpdate(BaseModel):
    status: str

class EmployeeProjectResponse(BaseModel):
    id: int
    project_name: str
    category: str
    description: str
    deadline: date
    status: str
    created_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

class ProjectUpdate(BaseModel):
    project_name: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    budget: Optional[Decimal] = None
    deadline: Optional[date] = None

class ClientLogin(BaseModel):
    email: EmailStr
    password: str

class EmployeeLogin(BaseModel):
    email: EmailStr
    password: str

class AdminLogin(BaseModel):
    email: EmailStr
    password: str


class AdminResponse(BaseModel):
    id: int
    name: str
    email: EmailStr

    model_config = ConfigDict(from_attributes=True)

class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    user_id: int
    role: str
