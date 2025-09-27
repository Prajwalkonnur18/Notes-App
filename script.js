// Load notes on page load
window.onload = getNotes;

// Add Note
function addNote() {
  let title = document.getElementById("title").value.trim();
  let description = document.getElementById("description").value.trim();

  if (!title || !description) {
    alert("Please enter both title and description!");
    return;
  }

  let notes = JSON.parse(localStorage.getItem("notes")) || [];

  let note = {
    title,
    description,
    date: new Date().toLocaleString(),
    color: getRandomColor() // assign random color
  };

  notes.push(note);
  localStorage.setItem("notes", JSON.stringify(notes));

  document.getElementById("title").value = "";
  document.getElementById("description").value = "";

  getNotes();
}

// Display Notes
function getNotes() {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  let container = document.getElementById("notes-container");
  container.innerHTML = "";

  notes.forEach((note, index) => {
    container.innerHTML += `
      <div class="note" onclick="toggleNote(this)" style="background:${note.color}">
        <h3>${note.title}</h3>
        <p>${note.description}</p>
        <small>📅 ${note.date}</small><br><br>
        <button class="edit-btn" onclick="editNote(event, ${index})">✏️ Edit</button>
        <button class="delete-btn" onclick="deleteNote(event, ${index})">🗑️ Delete</button>
      </div>
    `;
  });
}

// Generate random pastel color
function getRandomColor() {
  const r = Math.floor(Math.random() * 127 + 127);
  const g = Math.floor(Math.random() * 127 + 127);
  const b = Math.floor(Math.random() * 127 + 127);
  return `rgb(${r},${g},${b})`;
}

// Toggle note expand/collapse
function toggleNote(card) {
  card.classList.toggle("expanded");
}

// Delete Note
function deleteNote(e, index) {
  e.stopPropagation(); // prevent toggling
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  getNotes();
}

// Edit Note
function editNote(e, index) {
  e.stopPropagation(); // prevent toggling
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  let note = notes[index];

  document.getElementById("title").value = note.title;
  document.getElementById("description").value = note.description;

  deleteNote(e, index);
}

// Search Notes
function searchNotes() {
  let query = document.getElementById("search").value.toLowerCase();
  let notes = document.querySelectorAll(".note");

  notes.forEach(note => {
    let title = note.querySelector("h3").innerText.toLowerCase();
    let desc = note.querySelector("p").innerText.toLowerCase();
    note.style.display = (title.includes(query) || desc.includes(query)) ? "block" : "none";
  });
}

// Dark Mode Toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  let btn = document.getElementById("themeToggle");
  if (document.body.classList.contains("dark")) {
    btn.innerText = "☀️ Light Mode";
  } else {
    btn.innerText = "🌙 Dark Mode";
  }
});


