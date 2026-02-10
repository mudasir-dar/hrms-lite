from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import Employee, Attendance
from database import db
from bson import ObjectId

app = FastAPI()

used_ids = db.used_employee_ids

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- EMPLOYEES ----------------

@app.post("/employees")
async def add_employee(emp: Employee):
    # Prevent reuse of employee ID
    if await used_ids.find_one({"employeeId": emp.employeeId}):
        raise HTTPException(
            status_code=409,
            detail="Employee ID already exists and cannot be reused"
        )

    await db.employees.insert_one(emp.dict())
    await used_ids.insert_one({"employeeId": emp.employeeId})

    return {"message": "Employee added successfully"}


@app.get("/employees")
async def get_employees():
    employees = []
    async for emp in db.employees.find():
        emp["_id"] = str(emp["_id"])
        employees.append(emp)
    return employees


@app.delete("/employees/{id}")
async def delete_employee(id: str):
    result = await db.employees.delete_one({"_id": ObjectId(id)})

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    # Remove attendance records linked to this employee
    await db.attendance.delete_many({"employeeId": id})

    return {"message": "Employee deleted successfully"}

# ---------------- ATTENDANCE ----------------

@app.post("/attendance")
async def mark_attendance(att: Attendance):
    # Enforce ONE attendance per employee per date
    existing = await db.attendance.find_one({
        "employeeId": att.employeeId,
        "date": att.date
    })

    if existing:
        raise HTTPException(
            status_code=409,
            detail="Attendance already marked for this employee on this date"
        )

    await db.attendance.insert_one(att.dict())

    return {"message": "Attendance marked successfully"}


@app.get("/attendance/{employeeId}")
async def get_attendance(employeeId: str):
    records = []
    async for r in db.attendance.find({"employeeId": employeeId}):
        r["_id"] = str(r["_id"])
        records.append(r)
    return records
