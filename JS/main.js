import { etiquetaMenu } from "./componenteMenu.js";
import { etiquetaProducto } from "./componenteProducto.js";

let listaDiscos=[];
let listaUsuarios=[];

fetch("./discos.js")
    .then(respuesta=> respuesta.json())
    .then(discos=>{
        listaDiscos = discos;
        MostrarProductos(listaDiscos);
    });
//Pillamos los datos de discos.js y mostramos los Productos


fetch("./usuarios.js")
    .then(respuesta=> respuesta.json())
    .then(usuarios=>listaUsuarios = usuarios);
//Pillamos una lista de Usuarios para poder luego hacer el inicio de Sesion

onload=()=>{

}

function MostrarProductos(listaDiscos) {
    let contenedorProductos=document.getElementById("contenedorProductos");
    listaDiscos.forEach(disco => {
        let etiqueta;
        etiqueta.setAttribute("titulo",disco.titulo);
        contenedorProductos.appendChild(etiqueta);
    });

}

function filtrarPorGenero(idDisco) {}

function filtrarPorNovedad(idDisco) {}

function filtrarPorAntigüedad(idDisco) {}

function ofertasUltimasUnidades(idDisco) {}


