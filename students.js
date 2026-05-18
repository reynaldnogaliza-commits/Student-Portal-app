/**
 * Students — CRUD operations & table rendering
 */

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = e => resolve(e.target.result);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

async function handleAddStudent() {
  const idno       = document.getElementById('add_idno').value.trim();
  const lastname   = document.getElementById('add_lastname').value.trim();
  const firstname  = document.getElementById('add_firstname').value.trim();
  const middlename = document.getElementById('add_middlename').value.trim();
  const email      = document.getElementById('add_email').value.trim();
  const course     = document.getElementById('add_course').value.trim();
  const imageFile  = document.getElementById('add_image').files[0];
  const errEl      = document.getElementById('addStudentError');

  errEl.classList.add('hidden');

  if (!idno || !lastname || !firstname || !email || !course) {
    errEl.textContent = 'Please fill in all required fields.';
    errEl.classList.remove('hidden');
    return;
  }

  if (isNaN(idno) || Number(idno) <= 0) {
    errEl.textContent = 'ID Number must be a valid positive number.';
    errEl.classList.remove('hidden');
    return;
  }

  if (DB.idnoExists(idno)) {
    errEl.textContent = 'A student with this ID Number already exists.';
    errEl.classList.remove('hidden');
    return;
  }

  let imageData = '';
  if (imageFile) {
    try { imageData = await readFileAsDataURL(imageFile); }
    catch { imageData = ''; }
  }

  DB.addStudent({
    idno: Number(idno),
    lastname, firstname, middlename, email, course,
    image: imageData
  });

  // Reset form
  ['add_idno','add_lastname','add_firstname','add_middlename','add_email','add_course'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('add_image').value = '';
  document.getElementById('fileNameDisplay').textContent = '📷 Choose Photo';

  renderTable();
  showToast('Student added successfully!', 'success');
}

async function handleUpdateStudent() {
  if (!currentEditId) return;

  const lastname   = document.getElementById('edit_lastname').value.trim();
  const firstname  = document.getElementById('edit_firstname').value.trim();
  const middlename = document.getElementById('edit_middlename').value.trim();
  const email      = document.getElementById('edit_email').value.trim();
  const course     = document.getElementById('edit_course').value.trim();
  const imageFile  = document.getElementById('edit_image').files[0];
  const errEl      = document.getElementById('editError');

  errEl.classList.add('hidden');

  if (!lastname || !firstname || !email || !course) {
    errEl.textContent = 'Please fill in all required fields.';
    errEl.classList.remove('hidden');
    return;
  }

  const updated = { lastname, firstname, middlename, email, course };

  if (imageFile) {
    try { updated.image = await readFileAsDataURL(imageFile); }
    catch { /* keep existing */ }
  }

  DB.updateStudent(currentEditId, updated);
  closeModal('editModal');
  renderTable();
  showToast('Student updated successfully!', 'success');
}

function renderTable() {
  const query    = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const students = DB.getAllStudents();
  const tbody    = document.getElementById('studentBody');
  const empty    = document.getElementById('emptyState');

  const filtered = students.filter(s => {
    const fullname = `${s.lastname} ${s.firstname} ${s.middlename}`.toLowerCase();
    return (
      fullname.includes(query) ||
      String(s.idno).includes(query) ||
      s.course.toLowerCase().includes(query) ||
      s.email.toLowerCase().includes(query)
    );
  });

  tbody.innerHTML = '';

  if (filtered.length === 0) {
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  filtered.forEach(s => {
    const fullname = `${s.lastname}, ${s.firstname} ${s.middlename}`;
    const imgSrc   = s.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(s.firstname+'+'+s.lastname)}&background=6c63ff&color=fff&size=38&rounded=true`;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${s.idno}</td>
      <td><img src="${imgSrc}" class="student-img" alt="${s.firstname}"></td>
      <td class="name-cell">${htmlEscape(fullname)}</td>
      <td class="email-cell">${htmlEscape(s.email)}</td>
      <td><span class="course-chip">${htmlEscape(s.course)}</span></td>
      <td class="actions">
        <button class="action-btn view-btn"   onclick="openView(${s.idno})">View</button>
        <button class="action-btn edit-btn"   onclick="openEdit(${s.idno})">Edit</button>
        <button class="action-btn delete-btn" onclick="openDeleteConfirm(${s.idno})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function htmlEscape(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Toast notification
function showToast(msg, type = 'success') {
  let toast = document.getElementById('sp-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'sp-toast';
    toast.className = 'sp-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = `sp-toast sp-toast-${type} show`;
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2800);
}
