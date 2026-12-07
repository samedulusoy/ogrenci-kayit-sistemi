(function () {
  'use strict';

  var STORAGE_KEY = 'studentRegistry.students';

  var form = document.getElementById('studentForm');
  var firstNameInput = document.getElementById('firstName');
  var lastNameInput = document.getElementById('lastName');
  var studentNoInput = document.getElementById('studentNo');
  var gradeSelect = document.getElementById('grade');
  var formAlert = document.getElementById('formAlert');
  var tableBody = document.getElementById('studentTableBody');
  var studentCount = document.getElementById('studentCount');
  var clearAllBtn = document.getElementById('clearAllBtn');

  var students = loadStudents();

  function loadStudents() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error('Kayıtlar okunamadı:', error);
      return [];
    }
  }

  function saveStudents() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch (error) {
      console.error('Kayıtlar kaydedilemedi:', error);
      showAlert('Kayıtlar tarayıcıya yazılamadı. Depolama alanınız dolu olabilir.', 'danger');
    }
  }

  function showAlert(message, type) {
    formAlert.innerHTML = '';

    var alert = document.createElement('div');
    alert.className = 'alert alert-' + type + ' mb-0 py-2';
    alert.setAttribute('role', 'alert');
    alert.textContent = message;
    formAlert.appendChild(alert);

    if (type === 'success') {
      window.setTimeout(function () {
        if (formAlert.contains(alert)) {
          formAlert.innerHTML = '';
        }
      }, 3000);
    }
  }

  function escapeHtml(value) {
    var div = document.createElement('div');
    div.textContent = value == null ? '' : String(value);
    return div.innerHTML;
  }

  function renderTable() {
    tableBody.innerHTML = '';

    if (students.length === 0) {
      var emptyRow = document.createElement('tr');
      var emptyCell = document.createElement('td');
      emptyCell.colSpan = 6;
      emptyCell.className = 'empty-row';
      emptyCell.textContent = 'Henüz kayıtlı öğrenci yok. Yukarıdaki formdan ekleyebilirsiniz.';
      emptyRow.appendChild(emptyCell);
      tableBody.appendChild(emptyRow);
    } else {
      students.forEach(function (student, index) {
        var row = document.createElement('tr');

        row.innerHTML =
          '<td class="ps-3">' + (index + 1) + '</td>' +
          '<td>' + escapeHtml(student.firstName) + '</td>' +
          '<td>' + escapeHtml(student.lastName) + '</td>' +
          '<td>' + escapeHtml(student.studentNo) + '</td>' +
          '<td><span class="badge text-bg-info">' + escapeHtml(student.grade) + '</span></td>' +
          '<td class="text-end pe-3">' +
            '<button type="button" class="btn btn-sm btn-outline-danger" data-delete-id="' + escapeHtml(student.id) + '">Sil</button>' +
          '</td>';

        tableBody.appendChild(row);
      });
    }

    studentCount.textContent = students.length + ' kayıt';
    clearAllBtn.disabled = students.length === 0;
  }

  function validateForm() {
    var isValid = true;

    form.classList.add('was-validated');

    [firstNameInput, lastNameInput, studentNoInput, gradeSelect].forEach(function (field) {
      if (!field.value.trim()) {
        field.classList.add('is-invalid');
        isValid = false;
      } else {
        field.classList.remove('is-invalid');
      }
    });

    return isValid;
  }

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'st-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function addStudent(event) {
    event.preventDefault();

    if (!validateForm()) {
      showAlert('Lütfen tüm alanları doldurun.', 'danger');
      return;
    }

    var studentNo = studentNoInput.value.trim();
    var duplicate = students.some(function (student) {
      return String(student.studentNo).toLowerCase() === studentNo.toLowerCase();
    });

    if (duplicate) {
      studentNoInput.classList.add('is-invalid');
      showAlert('Bu numaraya sahip bir öğrenci zaten kayıtlı.', 'danger');
      return;
    }

    students.push({
      id: createId(),
      firstName: firstNameInput.value.trim(),
      lastName: lastNameInput.value.trim(),
      studentNo: studentNo,
      grade: gradeSelect.value
    });

    saveStudents();
    renderTable();

    form.reset();
    form.classList.remove('was-validated');
    firstNameInput.focus();

    showAlert('Öğrenci başarıyla eklendi.', 'success');
  }

  function deleteStudent(id) {
    var student = students.find(function (item) {
      return item.id === id;
    });

    if (!student) return;

    var label = student.firstName + ' ' + student.lastName;
    if (!window.confirm(label + ' adlı öğrenciyi silmek istediğinize emin misiniz?')) {
      return;
    }

    students = students.filter(function (item) {
      return item.id !== id;
    });

    saveStudents();
    renderTable();
    showAlert('Öğrenci silindi.', 'success');
  }

  function clearAllStudents() {
    if (students.length === 0) return;

    if (!window.confirm('Tüm öğrenci kayıtlarını silmek istediğinize emin misiniz? Bu işlem geri alınamaz.')) {
      return;
    }

    students = [];
    saveStudents();
    renderTable();
    showAlert('Tüm kayıtlar silindi.', 'success');
  }

  form.addEventListener('submit', addStudent);

  form.addEventListener('reset', function () {
    form.classList.remove('was-validated');
    formAlert.innerHTML = '';
    [firstNameInput, lastNameInput, studentNoInput, gradeSelect].forEach(function (field) {
      field.classList.remove('is-invalid');
    });
  });

  tableBody.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-delete-id]');
    if (button) {
      deleteStudent(button.getAttribute('data-delete-id'));
    }
  });

  clearAllBtn.addEventListener('click', clearAllStudents);

  // One-off cleanup: clear mark of a previously failed duplicate attempt when number changes.
  studentNoInput.addEventListener('input', function () {
    studentNoInput.classList.remove('is-invalid');
  });

  renderTable();
})();
