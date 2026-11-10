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
            `<a href="./tienda.html?genero=${encodeURIComponent(genero)}">${genero}</a>`
        ).join('');

        let linksCatalogo = `
            <div class="dropdown">
                <a href="./tienda.html" class="dropbtn">Discos ▾</a>
                <div class="dropdown-content mega-dropdown">
                    <div class="dropdown-section">
                        <span class="dropdown-title">Catálogo</span>
                        <a href="./tienda.html">Catálogo Completo</a>
                        <a href="./tienda.html?filtro=novedades">Novedades</a>
                        <a href="./tienda.html?filtro=ofertas">Ofertas</a>
                    </div>

                    <div class="dropdown-divider"></div>

                    <div class="dropdown-section">
                        <span class="dropdown-title">Géneros</span>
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
                    <div class="usuario">
                        <a href="./login.html" class="enlace-login"><span class="material-symbols-outlined">person</span><span>Iniciar Sesion</span></a>
                    </div>
                    <div class="carrito">
                        <a href="./carrito.html"><span class="material-symbols-outlined">shopping_cart</span></a><span>0</span>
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