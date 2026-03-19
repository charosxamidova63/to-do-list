
let notes = [];
let trash = [];
let idCounter = 0;

const noteList = document.getElementById('noteList');
const trashList = document.getElementById('trashList');
const emptyMsg = document.getElementById('emptyMsg');
const trashEmpty = document.getElementById('trashEmpty');
const noteCount = document.getElementById('noteCount');
const trashCount = document.getElementById('trashCount');
const inp = document.getElementById('inp');

inp.addEventListener('keydown', e => { if (e.key === 'Enter') addNote(); });

function addNote() {
    const val = inp.value.trim();
    if (!val) return;
    const note = { id: ++idCounter, text: val };
    notes.unshift(note);
    inp.value = '';
    renderNotes();
}

function deleteNote(id) {
    const idx = notes.findIndex(n => n.id === id);
    if (idx === -1) return;
    const [removed] = notes.splice(idx, 1);
    trash.unshift(removed);
    renderNotes();
    renderTrash();
}

function restoreNote(id) {
    const idx = trash.findIndex(n => n.id === id);
    if (idx === -1) return;
    const [restored] = trash.splice(idx, 1);
    notes.unshift(restored);
    renderNotes();
    renderTrash();
}

function clearTrash() {
    if (!trash.length) return;
    trash = [];
    renderTrash();
}

function renderNotes() {
    noteList.innerHTML = '';
    emptyMsg.style.display = notes.length ? 'none' : 'block';
    noteCount.textContent = notes.length;
    notes.forEach((n, i) => {
        const li = document.createElement('li');
        li.innerHTML = `
        <span class="li-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="li-text">${escHtml(n.text)}</span>
        <button class="del-btn" onclick="deleteNote(${n.id})" title="O'chirish">✕</button>
      `;
        noteList.appendChild(li);
    });
}

function renderTrash() {
    trashList.innerHTML = '';
    trashEmpty.style.display = trash.length ? 'none' : 'block';
    trashCount.textContent = trash.length;
    trash.forEach(n => {
        const li = document.createElement('li');
        li.innerHTML = `
        <span class="li-text">${escHtml(n.text)}</span>
        <button class="restore-btn" onclick="restoreNote(${n.id})" title="Qaytarish">↩</button>
      `;
        trashList.appendChild(li);
    });
}

function escHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    document.getElementById('themeIcon').textContent = isDark ? '🌙' : '☀️';
    document.getElementById('themeLabel').textContent = isDark ? 'Dark' : 'Light';
}

// init
renderNotes();
renderTrash();