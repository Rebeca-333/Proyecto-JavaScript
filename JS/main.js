import { etiquetaMenu } from "./componenteMenu.js";
import { etiquetaProducto } from "./componenteProducto.js";

let listaDiscos=[];
let listaUsuarios=[];

fetch("JS/JSON/discos.json")
    .then(respuesta=> respuesta.json())
    .then(discos=>{
        listaDiscos = discos;
        MostrarProductos(listaDiscos);
    });
//Pillamos los datos de discos.js y mostramos los Productos


/*fetch("JS/JSON/usuarios.js")
    .then(respuesta=> respuesta.json())
    .then(usuarios=>listaUsuarios = usuarios);*/
//Pillamos una lista de Usuarios para poder luego hacer el inicio de Sesion

onload=()=>{

}

function MostrarProductos(lista) {
    let contenedorProductos=document.getElementById("contenedorProductos");
    contenedorProductos.innerHTML="";
    lista.forEach(disco => {
        let etiqueta= document.createElement("app-producto");
        etiqueta.setAttribute("idDisco",disco.id);
        etiqueta.setAttribute("titulo",disco.titulo);
        etiqueta.setAttribute("artista",disco.artista);
        etiqueta.setAttribute("precio",disco.precio);
        etiqueta.setAttribute("imagen",disco.imagen);
        contenedorProductos.appendChild(etiqueta);
    });

}

function filtrarPorGenero(idDisco) {}

function filtrarPorNovedad(idDisco) {}

function filtrarPorAntigüedad(idDisco) {}

function ofertasUltimasUnidades(idDisco) {}


