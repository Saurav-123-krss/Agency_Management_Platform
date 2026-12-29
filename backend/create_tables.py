from app.database import Base, engine
from app import models
from app.models import Client, Employee, Project, Admin

# Register models and create database tables
print(models.Client.__tablename__)
print(models.Employee.__tablename__)
print(models.Project.__tablename__)


Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")
