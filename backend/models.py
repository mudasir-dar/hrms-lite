from pydantic import BaseModel, EmailStr
from typing import Literal

class Employee(BaseModel):
    employeeId: str
    fullName: str
    email: EmailStr
    department: str

class Attendance(BaseModel):
    employeeId: str
    date: str
    status: Literal["Present", "Absent"]
