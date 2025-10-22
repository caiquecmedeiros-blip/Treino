const treinos = {
  terca: [
    { nome: "Supino reto com barra", video: "https://www.youtube.com/embed/SCVCLChPQFY" },
    { nome: "Supino inclinado com halteres", video: "https://www.youtube.com/embed/8iPEnn-ltC8" },
    { nome: "Crucifixo reto", video: "https://www.youtube.com/embed/eozdVDA78K0" },
    { nome: "Desenvolvimento de ombro com halteres", video: "https://www.youtube.com/embed/B-aVuyhvLHU" },
    { nome: "Elevação lateral de ombro", video: "https://www.youtube.com/embed/3VcKaXpzqRo" },
    { nome: "Tríceps testa", video: "https://www.youtube.com/embed/vB5OHsJ3EME" },
    { nome: "Mergulho entre bancos", video: "https://www.youtube.com/embed/6kALZikXxLc" }
  ],
  quinta: [
    { nome: "Puxada frente (pegada aberta)", video: "https://www.youtube.com/embed/CAwf7n6Luuc" },
    { nome: "Remada curvada", video: "https://www.youtube.com/embed/vT2GjY_Umpw" },
    { nome: "Puxada supinada", video: "https://www.youtube.com/embed/XeErfmGSwfE" },
    { nome: "Rosca direta com barra", video: "https://www.youtube.com/embed/ykJmrZ5v0Oo" },
    { nome: "Rosca alternada com halteres", video: "https://www.youtube.com/embed/ykJmrZ5v0Oo" },
    { nome: "Rosca martelo", video: "https://www.youtube.com/embed/zC3nLlEvin4" }
  ],
  sexta: [
    { nome: "Agachamento livre", video: "https://www.youtube.com/embed/aclHkVaku9U" },
    { nome: "Leg press", video: "https://www.youtube.com/embed/IZxyjW7MPJQ" },
    { nome: "Cadeira extensora", video: "https://www.youtube.com/embed/YyvSfVjQeL0" },
    { nome: "Cadeira flexora", video: "https://www.youtube.com/embed/1Tq3QdYUuHs" },
    { nome: "Panturrilha sentada", video: "https://www.youtube.com/embed/lJ2gC4U3zHI" },
    { nome: "Prancha abdominal", video: "https://www.youtube.com/embed/pSHjTRCQxIw" },
    { nome: "Elevação de pernas", video: "https://www.youtube.com/embed/l4kQd9eWclE" }
  ]
};

// Gerar os treinos dinamicamente
for (let dia in treinos) {
  const div = document.getElementById(dia);
  treinos[dia].forEach((ex, i) => {
    const exDiv = document.createElement("div");
    exDiv.className = "exercise";
    exDiv.innerHTML = `
      <h3>${ex.nome}</h3>
      <iframe src="${ex.video}" allowfullscreen></iframe>
      <button id="${dia}-${i}">Marcar como concluído</button>
    `;
    div.appendChild(exDiv);

    const btn = exDiv.querySelector("button");
    if (localStorage.getItem(btn.id) === "true") btn.classList.add("completed");
    btn.addEventListener("click", () => toggleComplete(btn));
  });
}

function toggleComplete(btn) {
  btn.classList.toggle("completed");
  const completed = btn.classList.contains("completed");
  localStorage.setItem(btn.id, completed);
  updateProgress();
  if (completed) markToday();
}

function updateProgress() {
  const total = document.querySelectorAll(".exercise button").length;
  const done = document.querySelectorAll(".exercise button.completed").length;
  document.getElementById("progress").textContent = `Progresso: ${done}/${total} exercícios concluídos`;
}

// Alternar abas
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Gerar calendário simples
function generateCalendar() {
  const table = document.getElementById("calendarTable");
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  table.innerHTML = "<tr><th>Dom</th><th>Seg</th><th>Ter</th><th>Qua</th><th>Qui</th><th>Sex</th><th>Sáb</th></tr>";
  let row = document.createElement("tr");

  for (let i = 0; i < firstDay; i++) row.innerHTML += "<td></td>";
  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("td");
    cell.textContent = d;
    const dateStr = `${year}-${month}-${d}`;
    if (localStorage.getItem("treino-" + dateStr) === "true") cell.classList.add("done");
    row.appendChild(cell);
    if ((d + firstDay) % 7 === 0 || d === daysInMonth) {
      table.appendChild(row);
      row = document.createElement("tr");
    }
  }
}

function markToday() {
  const today = new Date();
  const key = `treino-${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  localStorage.setItem(key, "true");
  generateCalendar();
}

updateProgress();
generateCalendar();
