class Menu extends HTMLElement{
    constructor(){
        super()
    }

    connectedCallback(){
        this.innerHTML=this.template;
    }


    get template(){
       const generosPermitidos = [
            "Rock", "Metal", "Pop", "Kpop", "Hip-hop", "Soundtrack", "Electronica", "Vocaloid"
        ];

        let despegableGeneros = generosPermitidos.map(genero => 
            `<a href="./tienda.html" class="enlaceDiscos" name="${genero}">${genero}</a>`
        ).join('');
        //A partir de una lista de generos dentro del codigo se mapea y se hace que se generen varios links a  la lista de discos filtrada por genero 

        let usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
        //pillamos desde el localstorage el usuario activo 

        let usuarioElementos = "";

        if (!usuarioActivo) {
            // Cuando el usuario no esta logueado debera Iniciar Sesion 
            usuarioElementos = `<a href="./login.html" title="Iniciar Sesión" class="enlace"><span class="material-symbols-outlined">login</span>Iniciar Sesión</a>`;
        } else if (usuarioActivo.rol === 'admin') {
            // En el caso de que el usuario Logueado sea un Administrador le aparecera esta opcion para poder acceder a su panel exclusivo
            usuarioElementos = `<a href="./usuario.html"><span class="material-symbols-outlined">admin_panel_settings</span>Panel Admin</a>
                                <button id="btncerrarSesion" title="Cerrar Sesión"><span class="material-symbols-outlined">logout</span>Cerrar Sesión (${usuarioActivo.nombre})</button>`;
        } else {
            // En el caso de que el usuario Logueado sea un Cliente le aparecera la opcion para poder dirigirse a su perfil
            usuarioElementos = `<a href="./usuario.html"><span class="material-symbols-outlined">person</span>Mi Perfil (${usuarioActivo.nombre})</a>
                                <button id="btncerrarSesion" title="Cerrar Sesión"><span class="material-symbols-outlined">logout</span>Cerrar Sesión</button>`;
        }
        //El menu despegable con los links al catalogo 
        let linksCatalogo = `
            <div class="despegable">
                <a href="./tienda.html" class="despegablebtn">Discos ▾</a>
                <div class="despegable-contenido mega-despegable">
                    <div class="despegable-seccion">
                        <span class="despegable-titulo">Catálogo</span>
                        <a href="./tienda.html" class="enlaceDiscos" name="catalogo">Catálogo Completo</a>
                        <a href="./tienda.html" class="enlaceDiscos" name="novedades">Novedades</a>
                        <a href="./tienda.html" class="enlaceDiscos" name="ofertas">Ofertas</a>
                    </div>

                    <div class="despegable-divisor"></div>

                    <div class="despegable-seccion">
                        <span class="despegable-titulo">Géneros</span>
                        ${despegableGeneros}
                    </div>
                </div>
            </div>
        `;
         
        return `<div class="menu">
                    <div class="enlaces">
                        <nav>
                            ${linksCatalogo}
                        </nav>
                    </div>
                    <div class="logo"><a href="./index.html"><img src="./imagenes/Logo.png" alt="logo" class="logo"></a></div>
                    <div class="elementos_usuarioYcarrito">
                        <div class="usuario">
                            ${usuarioElementos}
                        </div>
                        <div class="carrito">
                            <a href="./carrito.html"><span class="material-symbols-outlined">shopping_cart</span></a><span id="numeroProductos">0</span>
                        </div>
                    </div>
                </div>`;
                

    } 
    
    /*static get observedAttributes() { 
        return []; 
    }  
        
    attributeChangedCallback() {
        this.innerHTML = this.template;
    }*/
}
export const etiquetaMenu= window.customElements.define("app-menu", Menu);