document.addEventListener("DOMContentLoaded",() => {
    
    const noteInput = document.getElementById("noteInput");
     const saveBtn = document.getElementById("saveBtn");
    const copyBtn = document.getElementById("copyBtn");
    const speakBtn = document.getElementById("speakBtn");
    const clearBtn = document.getElementById("clearBtn");
    const notesList = document.getElementById("notesList");

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    function renderNotes() {
        notesList.innerHTML = "";

        notes.forEach((note, index) => {
            const div = document.createElement("div");
            div.className = "note";
            div.innerHTML = `
                ${note}
                <button onclick="deleteNote(${index})">Delete</button>
            `;
            notesList.appendChild(div);
        });
    }

    saveBtn.addEventListener("click", () => {
        if (!noteInput.value) return;

        notes.push(noteInput.value);
        localStorage.setItem("notes", JSON.stringify(notes));

        noteInput.value = "";
        renderNotes();
    });

    copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(noteInput.value);
        alert("Copied!");
    });

    speakBtn.addEventListener("click", () => {
        const speech = new SpeechSynthesisUtterance(noteInput.value);
        window.speechSynthesis.speak(speech);
    });

    clearBtn.addEventListener("click", () => {
        noteInput.value = "";
    });

    window.deleteNote = (index) => {
        notes.splice(index, 1);
        localStorage.setItem("notes", JSON.stringify(notes));
        renderNotes();
    };

    renderNotes();

});