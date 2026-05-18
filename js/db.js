/**
 * DB — localStorage-based database layer
 * Replaces PHP + MySQL with in-browser persistent storage
 */
const DB = (() => {

  const USERS_KEY    = 'sp_users';
  const STUDENTS_KEY = 'sp_students';
  const SESSION_KEY  = 'sp_session';

  // ── Helpers ──────────────────────────────────────────
  function getUsers()    { return JSON.parse(localStorage.getItem(USERS_KEY)    || '[]'); }
  function getStudents() { return JSON.parse(localStorage.getItem(STUDENTS_KEY) || '[]'); }
  function saveUsers(u)    { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
  function saveStudents(s) { localStorage.setItem(STUDENTS_KEY, JSON.stringify(s)); }

  // ── Seed default user if none exist ──────────────────
  function seed() {
    if (getUsers().length === 0) {
      saveUsers([{
        id: 1,
        fullname: 'Reynald D Nogaliza',
        username: 'reynald',
        email: 'reynald@example.com',
        password: 'reynald123'
      }]);
    }
    if (getStudents().length === 0) {
      saveStudents([{
        idno: 29074,
        lastname: 'Nogaliza',
        firstname: 'Rey',
        middlename: 'Delfino',
        email: 'rey@example.com',
        course: 'BSIT',
        image: ''
      }]);
    }
  }

  // ── Session ───────────────────────────────────────────
  function getSession() {
    try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); }
    catch { return null; }
  }
  function setSession(user) { sessionStorage.setItem(SESSION_KEY, JSON.stringify(user)); }
  function clearSession()   { sessionStorage.removeItem(SESSION_KEY); }

  // ── Users ─────────────────────────────────────────────
  function findUserByUsername(username) {
    return getUsers().find(u => u.username.toLowerCase() === username.toLowerCase());
  }

  function addUser(user) {
    const users = getUsers();
    const newId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
    users.push({ ...user, id: newId });
    saveUsers(users);
  }

  // ── Students ──────────────────────────────────────────
  function getAllStudents() { return getStudents(); }

  function getStudentById(idno) {
    return getStudents().find(s => String(s.idno) === String(idno)) || null;
  }

  function idnoExists(idno) {
    return getStudents().some(s => String(s.idno) === String(idno));
  }

  function addStudent(student) {
    const students = getStudents();
    students.push(student);
    saveStudents(students);
  }

  function updateStudent(idno, data) {
    const students = getStudents();
    const idx = students.findIndex(s => String(s.idno) === String(idno));
    if (idx !== -1) {
      students[idx] = { ...students[idx], ...data };
      saveStudents(students);
      return true;
    }
    return false;
  }

  function deleteStudent(idno) {
    const students = getStudents().filter(s => String(s.idno) !== String(idno));
    saveStudents(students);
  }

  // Init
  seed();

  return {
    getSession, setSession, clearSession,
    findUserByUsername, addUser,
    getAllStudents, getStudentById, idnoExists,
    addStudent, updateStudent, deleteStudent
  };
})();
