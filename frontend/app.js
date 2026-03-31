const API_URL = "http://localhost:5000";

async function loadNotes() {
  try {
    const res = await fetch(`${API_URL}/api/notes`);
    const notes = await res.json();

    const notesContainer = document.getElementById("notes");
    notesContainer.innerHTML = "";

    notes.forEach((note) => {
      const div = document.createElement("div");
      div.className = "note";
      div.innerHTML = `
        <h3>${note.title}</h3>
        <p>${note.content}</p>
      `;
      notesContainer.appendChild(div);
    });
  } catch (error) {
    console.error("Lỗi tải notes:", error);
  }
}

async function addNote() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  if (!title || !content) {
    alert("Vui lòng nhập đầy đủ");
    return;
  }

  try {
    await fetch(`${API_URL}/api/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title, content })
    });

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    loadNotes();
  } catch (error) {
    console.error("Lỗi thêm note:", error);
  }
}

loadNotes();