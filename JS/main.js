import { etiquetaMenu } from "./componenteMenu.js";
import { etiquetaProducto } from "./componenteProducto.js";
import { Disco ,Usuario, Administrador} from "./clases.js";


let listaDiscos=[];
let listaUsuarios=[];

fetch("JS/JSON/discos.json")
    .then(respuesta=> respuesta.json())
    .then(discos=>{
        listaDiscos = discos;
        MostrarProductos(listaDiscos);
    });
//Pillamos los datos de discos.js y mostramos los Productos

fetch("JS/JSON/usuarios.json")
    .then(respuesta=> respuesta.json())
    .then(usuarios=>listaUsuarios = usuarios);
//Pillamos una lista de UsuarlistaUsuariosios para poder luego hacer el inicio de Sesion

onload=()=>{
    document.getElementById("formulario-login")?.addEventListener("submit",logeandoUsuario);
    document.getElementById("formulario-registro")?.addEventListener("submit",creandoUsuario);
    document.getElementById("btncerrarSesion")?.addEventListener("click",cerrarSesion);
}

/*Aqui se encuentran las funciones que serviran para el filtrado de discos */

function MostrarProductos(lista) {
    let contenedorProductos=document.getElementById("contenedorProductos"); 
    if (!contenedorProductos) return;
    contenedorProductos.innerHTML=""; //vaciamos el html del contendor para luego poder poner los componentes
    lista.forEach(disco => {
        const discoObj = new Disco(
            disco.id, 
            disco.titulo, 
            disco.artista, 
            disco.precio,
            disco.stock,
            disco.imagen,
            disco.genero,
            disco.fechaAgregado
        );
        //creamos un objeto para poder usar los metodos del Objeto Disco

        let estadoStock= discoObj.obtenerEstadoStock(); 
        //Para obtener el estado del stock de cada producto y poner una etiqueta al respecto

        let etiqueta= document.createElement("app-producto");
        etiqueta.setAttribute("idDisco",discoObj.id);
        etiqueta.setAttribute("titulo",discoObj.titulo);
        etiqueta.setAttribute("artista",discoObj.artista);
        etiqueta.setAttribute("precio",discoObj.precio);
        etiqueta.setAttribute("imagen",discoObj.imagen);
        etiqueta.setAttribute("stock_texto", estadoStock.texto);
        etiqueta.setAttribute("stock_clase", estadoStock.clase);
        etiqueta.setAttribute("stock_valor", discoObj.stock);
        //Introducimos los atributos para el componente de producto

        contenedorProductos.appendChild(etiqueta);
    });

}

function filtrarPorGenero(idDisco) {}

function filtrarPorNovedad(idDisco) {}

function filtrarPorAntigüedad(idDisco) {}

function ofertasUltimasUnidades(idDisco) {}


//funciones para el Login y el registro

function logeandoUsuario(evento){
    evento.preventDefault();


    let nombreUsuario = document.getElementById("nombre").value;
    let passwordUsuario = document.getElementById("password").value;

    let UsuarioLogeado= listaUsuarios.find(usuario => usuario.nombre == nombreUsuario && usuario.password == passwordUsuario);
    if(!UsuarioLogeado){
        alert("Nombre o/y Contraseña incorrecta")
    }else{
        localStorage.setItem('usuarioActivo', JSON.stringify(UsuarioLogeado));
        window.location.href="./index.html"; 
    }   
}

function creandoUsuario(evento){
    evento.preventDefault();

    let errores= 0;

    let nombreUsuario = document.getElementById("nombre");
    if(!nombreUsuario.value.test(/^(?=.*[A-Z])(?=.*\d).{6,}$/)){
        nombreUsuario.insertAdjacentHTML("afterend","<p class=error>El nombre de usuario debe ser minimo 6 caracteres, tener una mayuscula y un numero</p>");
        errores++;
    }
    let correoUsuario = document.getElementById("correo").value;
    let passwordUsuario = document.getElementById("password").value;

    let idUsuario;
    if(listaUsuarios.length > 0){
        let listaId=listaUsuarios.map(usuario => usuario.id);
        
        listaId.sort((a,b),b - a);

        idUsuario = listaId[0]+1;
    }


    let estaUsuarioRegistrado = listaUsuarios.find(usuario => usuario.correo == correoUsuario);

    if(estaUsuarioRegistrado){
        return console.log("Usuario Registrado");
    }else{

        let UsuarioRegistrado = new Usuario(idUsuario,nombreUsuario.value,correoUsuario.value,passwordUsuario.value,"cliente");

        listaUsuarios.push(UsuarioRegistrado);

        window.location.href="./registro.html";
    }
}

function cerrarSesion(){
    localStorage.removeItem("usuarioActivo");
    window.location.href="./index.html"
}