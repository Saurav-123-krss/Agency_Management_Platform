from app.auth import (
    create_access_token,
    verify_access_token
)

test_data = {
    "sub": "1",
    "role": "client"
}

# Generate token
token = create_access_token(test_data)

print("Token Generated Successfully!")

# Verify token
verified_data = verify_access_token(token)

print("Token Verified Successfully!")
print("User ID:", verified_data["sub"])
print("User Role:", verified_data["role"])
