import getpass
from app.database import SessionLocal
from app import models
from pwdlib import PasswordHash

password_hash = PasswordHash.recommended()
db = SessionLocal()

try:
    email = input("Enter employee email: ").strip()

    employee = db.query(models.Employee).filter(
        models.Employee.email == email
    ).first()

    if not employee:
        print("Employee account not found!")
    else:
        new_password = getpass.getpass("Enter new password: ")
        confirm_password = getpass.getpass("Confirm new password: ")

        if new_password != confirm_password:
            print("Passwords do not match!")

        elif len(new_password) < 8:
            print("Password must contain at least 8 characters!")

        else:
            employee.password = password_hash.hash(new_password)
            db.commit()
            print("Employee password reset successfully!")

except Exception as e:
    db.rollback()
    print("Error:", e)

finally:
    db.close()
