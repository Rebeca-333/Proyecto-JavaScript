class Menu extends HTMLElement{
    constructor(){
        super()
    }

    connectedCallBack(){
        this.innerHTML=this.template;
    }


    get template(){
        let contenido=this.getAttribute("texto");
        return `<div class="menu">
                    <div class="enlaces">
                        <nav>
                            <a href="./tienda.html">Discos</a>
                            <a href=""></a>
                            <a href=""></a>
                        </nav>
                    </div>
                    <div class="logo"><a href="./index.html">Tienda<img src="" alt=""></a></div>
                    <div class="usuario"><a href=""><img src="" alt=""></a></div>
                    <div class="carrito">
                        <a href="./carrito.html"><img src="" alt=""></a><span>0</span>
                    </div>
                    
                    <p>${contenido}</p>
                </div>`;
    } 
    static get observedAttributes() { 
        return ["texto"]; 
    }  
        
    attributeChangedCallback() {
        this.innerHTML = this.template;
    }
}
export const etiquetaMenu= window.customElements.define("app-menu", Menu);