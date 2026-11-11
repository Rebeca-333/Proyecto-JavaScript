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
        let stock_valor = this.getAttribute("stock_valor");
        let stock_texto = this.getAttribute("stock_texto");
        let stock_clase = this.getAttribute("stock_clase");

        

        return `<div class="producto">
                    <div class="producto-imagen">
                        <img src="./imagenes/${imagen}" alt="discos" class="imagenDisco">
                    </div>
                    <div class="descripcion">
                        <p class="titulo">${titulo}</p>
                        <p class="artista">${artista}</p>

                        <span class="mensaje ${stock_clase} ">${stock_texto}</span>

                        <p class="precio">${precio} €</p>
                        
                        <button type=button class="addCarrito" onclick="addACarrito(${idDisco})" ${stock_valor == 0 ? "disabled" : ""} >
                        ${stock_valor == 0 ? "No disponible" : "Añadir al Carrito"}
                        </button>
                    </div>
                </div>`;
    } 
    static get observedAttributes() { 
        return ["id","titulo","artista","precio","imagen","stock-clase","stock-texto"]; 
    }  
        
    attributeChangedCallback() {
        this.innerHTML = this.template;
    }
}
export const etiquetaProducto= window.customElements.define("app-producto", Producto);