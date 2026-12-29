from app.database import SessionLocal
from app import models
from pwdlib import PasswordHash
import getpass

password_hash = PasswordHash.recommended()

db = SessionLocal()

try:
    email = input("Enter client email: ")

    client = db.query(models.Client).filter(
        models.Client.email == email
    ).first()

    if not client:
        print("Client not found!")
    else:
        new_password = getpass.getpass("Enter new password: ")
        confirm_password = getpass.getpass("Confirm new password: ")

        if new_password != confirm_password:
            print("Passwords do not match!")
        else:
            client.password = password_hash.hash(new_password)
            db.commit()
            print("Client password reset successfully!")

finally:
    db.close()
