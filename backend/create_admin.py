from app.database import SessionLocal
from app import models
from pwdlib import PasswordHash
import getpass

password_hash = PasswordHash.recommended()

db = SessionLocal()

try:
    name = input("Enter admin name: ").strip()
    email = input("Enter admin email: ").strip()
    password = getpass.getpass("Enter admin password: ")

    existing_admin = db.query(models.Admin).filter(
        models.Admin.email == email
    ).first()

    if existing_admin:
        print("Admin already exists!")

    elif not name or not email or len(password) < 8:
        print("Enter valid details. Password must be at least 8 characters.")

    else:
        hashed_password = password_hash.hash(password)

        new_admin = models.Admin(
            name=name,
            email=email,
            password=hashed_password
        )

        db.add(new_admin)
        db.commit()

        print("Admin created successfully!")

except Exception as e:
    db.rollback()
    print("Error:", e)

finally:
    db.close()
