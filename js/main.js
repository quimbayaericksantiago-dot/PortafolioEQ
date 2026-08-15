// Funcion que oculta o muestra el menu
let menuVisible = false;
function mostrarOcultarMenu(){
    if(menuVisible){
        document.getElementById("nav").classList = "";
        menuVisible = false;
    }else{
        document.getElementById("nav").classList = "responsive";
        menuVisible = true;
    }
}

// Funcion que oculta el menu cuando se hace click en un elemento
function seleccionar() {
    document.getElementById("nav").classList = "";
    menuVisible = false;
}

// Funcion para darle el efecto de animacion a las habilidades
function efectoHabilidades() {
    var skills = document.getElementById("skills");
    var distancia_skills = window.innerHeight - skills.getBoundingClientRect().top;
    if(distancia_skills >= 300){
        let habilidades = document.getElementsByClassName("progreso");
        for(let i = 0; i < habilidades.length; i++){
            habilidades[i].classList.add(habilidades[i].dataset.skill);
        }
    }
}

window.addEventListener("scroll", efectoHabilidades);
efectoHabilidades();

