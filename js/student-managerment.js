let students = [];
let isEditing = false;

const form = document.getElementById("student-form");
const ids = document.getElementById("student-id");
const names = document.getElementById("name");
const genders = document.getElementById("gender");
const classes = document.getElementById("class");
const scores = document.getElementById("score");
const btnSave = document.getElementById("btn-save");
const btnClear = document.getElementById("btn-clear");
const search = document.getElementById("search");
const filter = document.getElementById("filter-class");
const sort = document.getElementById("sort-score");
const table = document.getElementById("student-table-body");

//========> calculate grade by score
function calculateGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  if (score >= 50) return "E";
  return "F";
}
//==============> dashboard
function updateDashboard() {
  const total = document.getElementById("dash-total");
  const avg = document.getElementById("dash-avg");
  const max = document.getElementById("dash-max");
  const fail = document.getElementById("dash-failed");
  if (students.length === 0) {
    total.innerText = "0";
    avg.innerText = "0.0";
    max.innerText = "0";
    fail.innerText = "0";
    return;
  }

  const totalStudent = students.length;
  const sumScore = students.reduce((sum, curr) => sum + curr.score, 0);
  const avgStudent = (sumScore / totalStudent).toFixed(2);
  const maxScore = Math.max(...students.map((s) => s.score));
  const failStudent = students.filter(
    (s) => calculateGrade(s.score) === "F",
  ).length;

  //==============> input in keyborad
  total.innerText = totalStudent;
  avg.innerText = avgStudent;
  max.innerText = maxScore;
  fail.innerText = failStudent;
}

function renderTable() {
  table.innerHTML = "";
  let filters = students.filter((s) => {
    const matchSearch = s.name
      .toLowerCase()
      .includes(search.value.toLowerCase());
    const matchClass = filter.value === "" || s.class === filter.value;

    return matchSearch && matchClass;
  });

  if (sort.value === "asc") {
    filters.sort((a, b) => a.score - b.score);
  } else if (sort.value === "desc") {
    filters.sort((a, b) => b.score - a.score);
  }

  filters.forEach((stu, idx) => {
    const grade = calculateGrade(stu.score);
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${idx + 1}</td>
                <td>${stu.name}</td>
                <td>${stu.gender}</td>
                <td>${stu.class}</td>
                <td>${stu.score}</td>
                <td><span class="badge badge-${grade}">${grade}</span></td>
                <td>
                    <button class="action-btn btn-edit" onclick="editStudent(${stu.id})"><i class="fa-solid fa-pencil"></i></button>
                    <button class="action-btn btn-delete" onclick="deleteStudent(${stu.id})"><i class="fa-regular fa-trash-can"></i></button>
                </td>
        
        `;
    table.appendChild(row);
  });
  updateDashboard();
}
// ==========> form data
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const idStudent = ids.value;
  const nameStudent = names.value;
  const genderStudent = genders.value;
  const className = classes.value;
  const scoreStudent = parseInt(scores.value);

  if (isEditing) {
    students = students.map((s) =>
      s.id == idStudent
        ? {
            id: parseInt(idStudent),
            name: nameStudent,
            gender: genderStudent,
            class: className,
            score: scoreStudent,
          }
        : s,
    );
    isEditing = false;
    btnSave.innerHTML = `<i class="fa-solid fa-folder-plus"></i> រក្សាទុក`;
  } else {
    const newId =
      students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1;
    students.push({
      id: newId,
      name: nameStudent,
      gender: genderStudent,
      class: className,
      score: scoreStudent,
    });
  }

  resetForm();
  renderTable();
});

// =============> edith
window.editStudent = function (id) {
  const student = students.find((s) => s.id === id);
  if (student) {
    ids.value = student.id;
    names.value = student.name;
    genders.value = student.gender;
    classes.value = student.class;
    scores.value = student.score;

    isEditing = true;
    btnSave.innerHTML = `<i class="fa-solid fa-file-pen"></i> កែប្រែ`;
  }
};

// ==============> Remove
window.deleteStudent = function (id) {
  if (confirm("តើអ្នកពិតជាចង់លុបទិន្នន័យសិស្សនេះមែនទេ?")) {
    students = students.filter((s) => s.id !== id);
    renderTable();
  }
};

// =======> clear data by id
function resetForm() {
  form.reset();
  ids.value = "";
  isEditing = false;
  btnSave.innerHTML = `<i class="fa-solid fa-folder-plus"></i> រក្សាទុក`;
}

btnClear.addEventListener("click", resetForm);

//=====> filters search sort
search.addEventListener("input", renderTable);
filter.addEventListener("change", renderTable);
sort.addEventListener("change", renderTable);

renderTable();
