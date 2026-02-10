async function addEmployee() {
  const eidEl = document.getElementById("eid");
  const nameEl = document.getElementById("fullName");
  const emailEl = document.getElementById("email");
  const deptEl = document.getElementById("dept");

  const eidErr = document.getElementById("eidErr");
  const nameErr = document.getElementById("nameErr");
  const emailErr = document.getElementById("emailErr");
  const deptErr = document.getElementById("deptErr");

  // Clear previous errors
  eidErr.innerText = nameErr.innerText = emailErr.innerText = deptErr.innerText = "";

  let valid = true;

  if (!eidEl.value.trim()) {
    eidErr.innerText = "Employee ID is required";
    valid = false;
  }
  if (!nameEl.value.trim()) {
    nameErr.innerText = "Full name is required";
    valid = false;
  }
  if (!emailEl.value.trim()) {
    emailErr.innerText = "Email is required";
    valid = false;
  } else if (!emailEl.value.includes("@")) {
    emailErr.innerText = "Invalid email format";
    valid = false;
  }
  if (!deptEl.value.trim()) {
    deptErr.innerText = "Department is required";
    valid = false;
  }

  if (!valid) return;

  try {
    await request("/employees", "POST", {
      employeeId: eidEl.value,
      fullName: nameEl.value,
      email: emailEl.value,
      department: deptEl.value
    });

    eidEl.value = nameEl.value = emailEl.value = deptEl.value = "";
    loadEmployees();
  } catch (e) {
    eidErr.innerText = e; // backend message shown near ID
  }
}



async function loadEmployees() {
  const data = await request("/employees", "GET");
  empTable.innerHTML = "<tr><th>Name</th><th>Dept</th><th>Action</th></tr>";
  attEmp.innerHTML = "";

  if (data.length === 0) {
  empTable.innerHTML =
    "<tr><td colspan='3'>No employees found</td></tr>";
  attEmp.innerHTML = "";
  return;
}

  data.forEach(e => {
    empTable.innerHTML += `
      <tr>
        <td>${e.fullName}</td>
        <td>${e.department}</td>
        <td><button class="danger" onclick="delEmp('${e._id}')">Delete</button></td>
      </tr>`;
    attEmp.innerHTML += `<option value="${e.employeeId}">${e.fullName}</option>`;
  });
}

async function delEmp(id) {
  const confirmDelete = confirm("Are you sure you want to delete this employee?");
  if (!confirmDelete) return;

  await request(`/employees/${id}`, "DELETE");
  loadEmployees();
}

