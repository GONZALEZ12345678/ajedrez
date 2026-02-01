let origen = null;
let muertasBlancas = 0;
let muertasNegras = 0;


const casillas = document.querySelectorAll(".tablero div");

casillas.forEach(casilla => {
    casilla.addEventListener("click", () => {

        // Seleccionar ficha
        if (origen === null) {
            if (casilla.innerHTML.trim() !== "") {
                origen = casilla;
                casilla.style.outline = "3px solid red";
            }
            return;
        }

        // Cancelar selección
        if (origen === casilla) {
            origen.style.outline = "none";
            origen = null;
            return;
        }

        // Mover ficha
        casilla.innerHTML = origen.innerHTML;
        origen.innerHTML = "";
        origen.style.outline = "none";
        origen = null;
        
    });
});

