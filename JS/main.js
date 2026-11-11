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


    let nombreUsuario = document.getElementById("nombre");
    let passwordUsuario = document.getElementById("password");

    let UsuarioLogeado= listaUsuarios.find(usuario => usuario.nombre == nombreUsuario.value && usuario.password == passwordUsuario.value);
    if(!UsuarioLogeado){
        passwordUsuario.insertAdjacentHTML("afterend","<p class='error'>Nombre o/y Contraseña incorrecta</p>")
    }else{
        localStorage.setItem('usuarioActivo', JSON.stringify(UsuarioLogeado));
        window.location.href="./index.html"; 
    }   
}

function creandoUsuario(evento){
    evento.preventDefault();

    let errores= 0;

    let nombreUsuario = document.getElementById("nombre");
    let nombre = nombreUsuario.value.trim();
    if(!nombre.match(/^(?=.*[A-Z])(?=.*\d).{6,}$/) || nombre==""){
        nombreUsuario.insertAdjacentHTML("afterend","<p class='error'>El nombre de usuario debe ser minimo 6 caracteres, tener una mayuscula y un numero o esta vacio</p>");
        errores++;
    }
    let correoUsuario = document.getElementById("correo");
    let correo=correoUsuario.value.trim().toLowerCase();
    if(!correo.match(/^\w+@\w+\.\w+$/) || correo==""){
        correoUsuario.insertAdjacentHTML("afterend","<p class='error'>El formato del correo no es correcto o esta vacio</p>");
        errores++;
    }

    let passwordUsuario = document.getElementById("password");
    if(!passwordUsuario.value.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*]).{8,}$/)|| passwordUsuario==""){
        passwordUsuario.insertAdjacentHTML("afterend","<p class='error'>La contraseña debe tener minimo 8 caracteres, una mayuscula , una minuscula y simbolo(!@#$%^&*)</p>");
        errores++;
    }

    


    let estaUsuarioRegistrado = listaUsuarios.find(usuario => usuario.correo == correoUsuario);

    if(errores <= 0){
        if(estaUsuarioRegistrado){
            return console.log("Usuario ya Registrado");
        }else{
            let idUsuario;
            if(listaUsuarios.length > 0){
                let listaId=listaUsuarios.map(usuario => usuario.id);
                    
                listaId.sort((a,b),b - a);

                idUsuario = listaId[0]+1;
            }
            let UsuarioRegistrado = new Usuario(idUsuario,nombreUsuario.value,correoUsuario.value,passwordUsuario.value,"cliente");

            listaUsuarios.push(UsuarioRegistrado);

            window.location.href="./login.html";
        }
    }
}

function cerrarSesion(){
    localStorage.removeItem("usuarioActivo");
    window.location.href="./index.html"
}