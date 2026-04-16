let spese = [];
let editIndex = null;

const form = document.getElementById("expense-form");
const lista = document.getElementById("lista-spese");
const totaleEl = document.getElementById("totale");
const conteggioEl = document.getElementById("conteggio");
const searchInput = document.getElementById("search");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const descrizione = document.getElementById("descrizione").value.trim();
    const importo = parseFloat(document.getElementById("importo").value);
    const categoria = document.getElementById("categoria").value;
    const data = document.getElementById("data").value;

    // Validazione
    if (!descrizione || !categoria || !data || importo <= 0) {
        alert("Compila tutti i campi correttamente!");
        return;
    }

    const nuovaSpesa = { descrizione, importo, categoria, data };

    if (editIndex === null) {
        spese.push(nuovaSpesa);
    } else {
        spese[editIndex] = nuovaSpesa;
        editIndex = null;
    }

    form.reset();
    aggiornaDashboard();
});

function aggiornaDashboard() {
    mostraSpese();
    aggiornaRiepilogo();
}

function mostraSpese() {
    lista.innerHTML = "";

    const filtro = searchInput.value.toLowerCase();

    spese
        .filter(s => s.descrizione.toLowerCase().includes(filtro))
        .forEach((spesa, index) => {
            const col = document.createElement("div");
            col.className = "col-md-4 mb-3";

            col.innerHTML = `
                <div class="card spesa-card p-3">
                    <h5>${spesa.descrizione}</h5>
                    <p><strong>€${spesa.importo}</strong></p>
                    <p>${spesa.categoria}</p>
                    <p>${spesa.data}</p>
                    <button class="btn btn-warning btn-sm" onclick="modificaSpesa(${index})">Modifica</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminaSpesa(${index})">Elimina</button>
                </div>
            `;

            lista.appendChild(col);
        });
}

function aggiornaRiepilogo() {
    const totale = spese.reduce((sum, s) => sum + s.importo, 0);
    totaleEl.textContent = "€" + totale.toFixed(2);
    conteggioEl.textContent = spese.length;
}

function eliminaSpesa(index) {
    spese.splice(index, 1);
    aggiornaDashboard();
}

function modificaSpesa(index) {
    const spesa = spese[index];

    document.getElementById("descrizione").value = spesa.descrizione;
    document.getElementById("importo").value = spesa.importo;
    document.getElementById("categoria").value = spesa.categoria;
    document.getElementById("data").value = spesa.data;

    editIndex = index;
}

searchInput.addEventListener("input", mostraSpese);