async function markAttendance() {
  const empEl = document.getElementById("attEmp");
  const dateEl = document.getElementById("attDate");
  const statusEl = document.getElementById("status");

  // Frontend validation (UX)
  if (!empEl.value) {
    alert("Please select an employee");
    return;
  }

  if (!dateEl.value) {
    alert("Please select a date");
    return;
  }

  try {
    await request("/attendance", "POST", {
      employeeId: empEl.value,
      date: dateEl.value,
      status: statusEl.value
    });

    // Refresh attendance list after marking
    loadAttendance();
  } catch (e) {
    // Show readable backend error
    alert(typeof e === "string" ? e : "Unable to mark attendance");
  }
}

async function loadAttendance() {
  const empEl = document.getElementById("attEmp");
  const attListEl = document.getElementById("attList");

  // If no employee selected, clear list
  if (!empEl.value) {
    attListEl.innerHTML = "<li>Select an employee to view attendance</li>";
    return;
  }

  try {
    const data = await request(`/attendance/${empEl.value}`, "GET");

    attListEl.innerHTML = "";

    if (data.length === 0) {
      attListEl.innerHTML = "<li>No attendance records</li>";
      return;
    }

    data.forEach(a => {
      attListEl.innerHTML += `<li>${a.date} - ${a.status}</li>`;
    });
  } catch {
    attListEl.innerHTML = "<li>Failed to load attendance</li>";
  }
}
