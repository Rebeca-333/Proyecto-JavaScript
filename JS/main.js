import { etiquetaMenu } from "./componenteMenu.js";
import { etiquetaProducto } from "./componenteProducto.js";
import { etiquetaProductoDetalle } from "./componenteProductoDetalle.js";
import { etiquetaPerfil } from "./componentePerfil.js";
import { Disco ,Usuario, Administrador} from "./clases.js";


let listaDiscos=[];
let listaUsuarios=[];

fetch("JS/JSON/discos.json")
    .then(respuesta=> respuesta.json())
    .then(discos=>{
        listaDiscos = discos;
        MostrarProductos(listaDiscos);
        GuardarListaDiscos(listaDiscos);
    });
//Pillamos los datos de discos.js y mostramos los Productos

fetch("JS/JSON/usuarios.json")
    .then(respuesta=> respuesta.json())
    .then(usuarios=>listaUsuarios = usuarios);
//Pillamos una lista de UsuarlistaUsuariosios para poder luego hacer el inicio de Sesion

onload=()=>{
    //Cargamos las funciones para el login , registro y cierre de sesion del usuario
    document.getElementById("formulario-login")?.addEventListener("submit",logeandoUsuario);
    document.getElementById("formulario-registro")?.addEventListener("submit",creandoUsuario);
    document.getElementById("btncerrarSesion")?.addEventListener("click",cerrarSesion);

    //Cargamos la funciones de filtrado de los discos 
    document.getElementsByName("genero").forEach((checkbox) => {
        checkbox.addEventListener("change", filtrarPorGenero);
    });
    document.getElementsByName("novedad")[0]?.addEventListener("change",filtrarPorNovedad);
    document.getElementsByName("ultimasUnidades")[0]?.addEventListener("change",ofertasUltimasUnidades);
    document.querySelectorAll(".enlaceDiscos").forEach((enlace) => {
        enlace?.addEventListener("click", filtrardesdeMenu);
    });

    const contenedorDetalle = document.getElementById("productoDetalle");
    if (contenedorDetalle) {
        mostrarProductoDetalle();
    }

    //Cargamos las funciones para el panel admin
    document.getElementById("agregarDisco").addEventListener("click",agregarDisco);
    document.getElementById("eliminarDisco").addEventListener("click",eliminarDisco);
    document.getElementById("modificarStockDisco").addEventListener("click",modificarStockDisco);

    actualizarCatalogoDiscos();
    actualizaraddporAdmin();
}

function ObtenerListaDiscos(){
    let listaStorageDiscos=localStorage.getItem("inventario-discos");
    return listaStorageDiscos;
}

function GuardarListaDiscos(lista){
    localStorage.setItem("inventario-discos",JSON.stringify(lista));
}

function MostrarProductos(lista) {
    let contenedorProductos=document.getElementById("contenedorProductos"); 
    if (!contenedorProductos){ return;}//esta linea sirve para que si hay un contenedor para los productos no se pinta nada 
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

function obtenerNumeroProductosCarrito() {
    let usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
    let numeroProductos = 0;
    if (usuarioActivo) {
        numeroProductos = usuarioActivo.carrito.length;
    }
    let numeroProductosElemento = document.getElementById("numeroProductos");
    if (numeroProductosElemento) {
        numeroProductosElemento.textContent = numeroProductos;
    }
}
/*Para mostrar un producto a detalle por la id de disco usando cookies*/

export function guardarIdDisco(idDisco) {
    localStorage.setItem("idDisco", idDisco);
}

window.guardarIdDisco = guardarIdDisco;

function mostrarProductoDetalle() {
    let productoDetalle = document.getElementById("productoDetalle");
    productoDetalle.innerHTML = "";
    const idDisco = localStorage.getItem("idDisco");
    const disco = listaDiscos.find(disco => disco.id == idDisco);
    if (disco) {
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
        let estadoStock= discoObj.obtenerEstadoStock();

        let etiqueta= document.createElement("app-producto-detalle");
        etiqueta.setAttribute("idDisco",discoObj.id);
        etiqueta.setAttribute("titulo",discoObj.titulo);
        etiqueta.setAttribute("artista",discoObj.artista);
        etiqueta.setAttribute("precio",discoObj.precio);
        etiqueta.setAttribute("imagen",discoObj.imagen);
        etiqueta.setAttribute("stock_texto", estadoStock.texto);
        etiqueta.setAttribute("stock_clase", estadoStock.clase);
        etiqueta.setAttribute("stock_valor", discoObj.stock);

        productoDetalle.appendChild(etiqueta);
    }
}

/*Aqui se encuentran las funciones que serviran para el filtrado de discos */
function filtrarPorGenero() {
    let checkboxesGenero = [...document.getElementsByName("genero")];
    let generosSeleccionados= checkboxesGenero.filter(checkbox => checkbox.checked).map(checkbox => checkbox.value);
    if(generosSeleccionados.length > 0){
        let listaFiltrada = listaDiscos.filter(disco => generosSeleccionados.includes(disco.genero));
        MostrarProductos(listaFiltrada);
    }else{
        MostrarProductos(listaDiscos);
    }
    
}

function filtrarPorNovedad() {
    if (document.getElementsByName("novedad")[0].checked) {
        let listaporNovedad =[...listaDiscos].sort((a,b) => new Date(b.fechaAgregado) - new Date(a.fechaAgregado));
        MostrarProductos(listaporNovedad);
    }else{
        MostrarProductos(listaDiscos);
    }
}

function ofertasUltimasUnidades() {
    if (document.getElementsByName("ultimasUnidades")[0].checked) {
        let listaporUltimasUnidades = listaDiscos.filter(disco => disco.stock <= 5);
        MostrarProductos(listaporUltimasUnidades);
    }else{
        MostrarProductos(listaDiscos);
    }
}

//funciones extras para filtrado desde menu 
function filtrardesdeMenu(evento) {
    evento.preventDefault();
    limpiarCheckboxesFiltros();
    let enlaceSeleccionado = this.getAttribute("name");
    if (enlaceSeleccionado == "novedades") {
        let checkboxnovedad = document.getElementsByName("novedad")[0];
        checkboxnovedad.checked = true;
        filtrarPorNovedad();
    } else if (enlaceSeleccionado == "ofertas") {
        let checkboxofertas = document.getElementsByName("ultimasUnidades")[0];
        checkboxofertas.checked = true;
        ofertasUltimasUnidades();
    } else {
        let checkboxesGenero = [...document.getElementsByName("genero")];
        checkboxesGenero.forEach(checkbox => {
            checkbox.checked = (checkbox.value == enlaceSeleccionado);
        });
       filtrarPorGenero();
    }

}

//funcion axuliar para limpiar los checkbox 
function limpiarCheckboxesFiltros() {
    document.getElementsByName("genero").forEach(checkbox => checkbox.checked = false);
    document.getElementsByName("novedad")[0].checked = false;
    document.getElementsByName("ultimasUnidades")[0].checked = false;
}

//funciones para el Login y el registro

function logeandoUsuario(evento){ 
    evento.preventDefault(); //evitamos que el evento del boton submit se ejecute 


    let nombreUsuario = document.getElementById("nombre");
    let passwordUsuario = document.getElementById("password");

    let UsuarioLogeado= listaUsuarios.find(usuario => usuario.nombre == nombreUsuario.value && usuario.password == passwordUsuario.value);
    if(!UsuarioLogeado){
        passwordUsuario.insertAdjacentHTML("afterend","<p class='error'>Nombre o/y Contraseña incorrecta</p>")
        //indicamos error por no coincidir con el usuario al hacer find 
    }else{
        localStorage.setItem('usuarioActivo', JSON.stringify(UsuarioLogeado));
        window.location.href="./index.html"; 
        //Usando window para redirigir al usuario a la pagina principal  
    }   
}

function creandoUsuario(evento){
    evento.preventDefault();//evitamos que el evento del boton submit se ejecute 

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

    //Comprobamos el formato del nombre , correo y contraseña para la creacion del usuario 

    let estaUsuarioRegistrado = listaUsuarios.find(usuario => usuario.correo == correoUsuario);
    //comprobamos si el usuario esta ya registrado usando el correo , sera lo que identifique que no haya dos usuarios con el mismo
    if(errores <= 0){
        if(estaUsuarioRegistrado){
            return console.log("Usuario ya Registrado");
        }else{
            let idUsuario; // para poder hacer el registro del usuario generamos la id a partir del ultimo usuario registrado
            if(listaUsuarios.length > 0){
                let listaId=listaUsuarios.map(usuario => usuario.id);//mapeamos las lista de id ya usados 
                    
                listaId.sort((a,b),b - a);//ordenamos la lista para ordenarlo de mayor a menor

                idUsuario = listaId[0]+1;//y sumamos 1 al primer numero (seria el numero mas alto de id en la lista de usuarios)
            }
            let UsuarioRegistrado = new Usuario(idUsuario,nombreUsuario.value,correoUsuario.value,passwordUsuario.value,"cliente");
            
            listaUsuarios.push(UsuarioRegistrado);
            //añadimos el usuario registrado a la lista de usuarios 
            window.location.href="./login.html";//redirigimos al login inmediatamente para que el usuario se loguee
        }
    }
}

function cerrarSesion(){
    localStorage.removeItem("usuarioActivo"); //eliminamos en el localstorage que el usuario esta activo 
    window.location.href="./index.html" // rdirigimos el usuario al index , tendra que mostrar sin ningun usuario logueado
}

//funciones axuliares para recoger el usuario activo
function obtenerUsuarioActivo() {
    let usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
    return new Usuario(usuarioActivo.id, usuarioActivo.nombre, usuarioActivo.email, usuarioActivo.password, usuarioActivo.rol, usuarioActivo.carrito);
}

function obtenerAdministradorActivo() {
    let usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
    return new Administrador(usuarioActivo.id, usuarioActivo.nombre, usuarioActivo.email, usuarioActivo.password);
}


//funciones para el panel del administrador

function agregarDisco(evento){
    evento.preventDefault();
    let administrador=obtenerAdministradorActivo();
    let nombre = document.getElementById("nombre").value.trim();
    
    let artista = document.getElementById("artista").value.trim();
    let precio = parseFloat(document.getElementById("precio").value);
    
    let listaGenero= document.getElementById("genero");
    let indiceGeneroSeleccionado=listaGenero.selectedIndex;
    let generoSeleccionado= listaGenero.options[indiceGeneroSeleccionado];
    let genero=generoSeleccionado.value;

    let stock = parseInt(document.getElementById("stock").value);
    let imagen = document.getElementById("imagen").value.trim();

    let nuevoDisco = new Disco(listaDiscos.length + 1, nombre, artista, precio, stock, imagen, genero , new Date().toISOString());
    administrador.agregarDiscoInventario(listaDiscos,nuevoDisco);
    actualizarCatalogoDiscos();
    actualizaraddporAdmin();
}

function eliminarDisco(evento){
    evento.preventDefault();
    let administrador=obtenerAdministradorActivo();
    let idDisco = parseInt(document.getElementById("idDiscoEliminar").value);

    const discoEliminado=administrador.eliminarDiscoInventario(listaDiscos,idDisco);
    if(!discoEliminado){
        alert("No se encontro ningun disco con el id introducido ");
        return;
    }else{
        alert("funciona")
    }

    actualizarCatalogoDiscos();
    actualizaraddporAdmin();   
}


function modificarStockDisco(evento){
    evento.preventDefault();
    let administrador=obtenerAdministradorActivo();
    let idDisco = parseInt(document.getElementById("idDiscoMod").value);
    let cantidadStock = parseInt(document.getElementById("stockMod").value);
    console.log(cantidadStock)
    administrador.actualizarStockDisco(idDisco, cantidadStock, listaDiscos);
    actualizarCatalogoDiscos();
    actualizaraddporAdmin();  
}

function actualizarCatalogoDiscos() {
    let cuerpoTabla = document.getElementById("cuerpotablaDiscos");
    cuerpoTabla.innerHTML = "";

    listaDiscos.forEach(disco => {
        let fila = document.createElement("tr");
        fila.insertAdjacentHTML("beforeend",`
            <td>${disco.id}</td>
            <td>${disco.titulo}</td>
            <td>${disco.artista}</td>
            <td>${disco.precio}</td>
            <td>${disco.genero}</td>
            <td>${disco.stock}</td>
            <td><img src="./imagenes/${disco.imagen}" alt="${disco.titulo}" width="50"></td>
        `);
        cuerpoTabla.appendChild(fila);
    });
}

function actualizaraddporAdmin() {
    let cuerpoTabla = document.getElementById("cuerpoTablaDiscosAdminCreados");
    cuerpoTabla.innerHTML = "";

    let usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
    let idDiscosAgregados= usuarioActivo.discosAgregados;

    if(idDiscosAgregados.length == 0){
        cuerpoTabla.insertAdjacentHTML("beforeend", "<tr><td colspan='7'>No hay discos añadidos por el administrador</td></tr>");
    }else{
        idDiscosAgregados.forEach(idDisco => {
            let disco = listaDiscos.find(disco => disco.id == idDisco);
            let fila = document.createElement("tr");
            if (disco) {
                    fila.insertAdjacentHTML("beforeend",`
                    <td>${disco.id}</td>
                    <td><img src="./imagenes/${disco.imagen}" alt="${disco.titulo}" width="50"></td>
                    <td>${disco.titulo}</td>
                    <td>${disco.artista}</td>
                    <td>${disco.precio}</td>
                    <td>${disco.genero}</td>
                    <td>${disco.stock}</td>
                    
                `);
                cuerpoTabla.appendChild(fila);
            }
        });
    }
}