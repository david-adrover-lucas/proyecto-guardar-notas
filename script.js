const listaNotas = document.getElementById("listaNotas");

let notas = JSON.parse(localStorage.getItem("notas")) || [];

function mostrarNotas() {
    listaNotas.innerHTML = "";

    notas.forEach((texto, i) => {
        const li = document.createElement("li");
        
        const spanTexto = document.createElement("span");
        spanTexto.textContent = texto; 
        
        const eliminar = document.createElement("button");
        eliminar.style.backgroundColor = "#fe0000";
        eliminar.style.color = "#ffffff";
        eliminar.style.borderRadius = "8px";
        eliminar.textContent = " eliminar ";
        
        li.appendChild(spanTexto);
        li.appendChild(eliminar);
        listaNotas.appendChild(li);
        
        eliminar.addEventListener("click", () => {
            notas.splice(i, 1); 
            localStorage.setItem("notas", JSON.stringify(notas)); 
            mostrarNotas(); 
        });
    });
}

document.getElementById("guardar").addEventListener("click", () => {
    const nota = document.getElementById("nota").value.trim();

    if (nota) {
        notas.push(nota);
        localStorage.setItem("notas", JSON.stringify(notas));
        mostrarNotas();
        document.getElementById("nota").value = "";
    }
});

function borrarNotas() {
    localStorage.removeItem("notas");
    notas = [];
    mostrarNotas();
}

document.getElementById("borrar").addEventListener("click", borrarNotas);
mostrarNotas();
