class Producto extends HTMLElement{
    constructor(){
        super()
    }

    connectedCallBack(){
        this.innerHTML=this.template;
    }


    get template(){
        let contenido=this.getAttribute("texto");
        let idDisco =this.getAttribute("id");
        let titulo = this.getAttribute("titulo");
        let artista = this.getAttribute("artista");
        let precio = this.getAttribute("precio");
        let imagen = this.getAttribute("imagen");
        

        return `<div class="producto">
                    <img src="" alt"" class="imagenDisco">
                    <div class="descripcion">
                        <p class="titulo"></p>
                        <p class="artista"></p>
                        <p class="precio"></p>
                        <button type=button class="addCarrito" onclick="addACarrito()">Añadir al Carrito</button>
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
export const etiquetaProducto= window.customElements.define("app-producto", Producto);