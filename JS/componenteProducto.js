class Producto extends HTMLElement{
    constructor(){
        super()
    }

    connectedCallback(){
        this.innerHTML=this.template;
    }


    get template(){
        let idDisco =this.getAttribute("id");
        let titulo = this.getAttribute("titulo");
        let artista = this.getAttribute("artista");
        let precio = this.getAttribute("precio");
        let imagen = this.getAttribute("imagen");
        

        return `<div class="producto">
                    <div class="producto-imagen">
                        <img src="./imagenes/${imagen}" alt="discos" class="imagenDisco">
                    </div>
                    <div class="descripcion">
                        <p class="titulo">${titulo}</p>
                        <p class="artista">${artista}</p>
                        <p class="precio">${precio}</p>
                        <button type=button class="addCarrito" onclick="addACarrito(${idDisco})">Añadir al Carrito</button>
                    </div>
                </div>`;
    } 
    static get observedAttributes() { 
        return ["id","titulo","artista","precio","imagen"]; 
    }  
        
    attributeChangedCallback() {
        this.innerHTML = this.template;
    }
}
export const etiquetaProducto= window.customElements.define("app-producto", Producto);