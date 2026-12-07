class Producto extends HTMLElement{
    constructor(){
        super()
    }

    connectedCallback(){
        this.innerHTML=this.template;
    }


    get template(){
        let idDisco =this.getAttribute("iddisco");//lo necesitare para cuando programar el boton y asi añardir el disco por la id al carrito
        let titulo = this.getAttribute("titulo");
        let artista = this.getAttribute("artista");
        let precio = this.getAttribute("precio");
        let imagen = this.getAttribute("imagen");
        let stock_valor = this.getAttribute("stock_valor");
        let stock_texto = this.getAttribute("stock_texto");//Este texto de sotck indica e informa al cliente la disponibilidad del disco 
        let stock_clase = this.getAttribute("stock_clase");//para indicar la clase del texto y cambiar el estilo 

        

        return `<div class="producto">
                    <a href="./detalle.html" class="enlace-producto" onclick="guardarIdDisco(${idDisco})">
                        <div class="producto-imagen">
                            <img src="./imagenes/${imagen}" alt="discos" class="imagenDisco">
                        </div>
                        <div class="descripcion">
                            <p class="titulo">${titulo}</p>
                            <p class="artista">${artista}</p>
                        </div>
                    </a>
                    <div class="descripcion">
                        <span class="mensaje ${stock_clase}">${stock_texto}</span>
                        <p class="precio">${precio} €</p>

                        <button type="button" class="addCarrito" onclick="addACarrito(${idDisco})" ${stock_valor == 0 ? "disabled" : ""}>
                            ${stock_valor == 0 ? "No disponible" : "Añadir al Carrito"}
                        </button>
                    </div>
                </div>`; 
                /*Para el boton he puesto dentro de la linea que en el caso de que no haya 
                stock el boton se desabilite y por tanto no se pueda pulsar y que ponga el mensaje de no disponible*/
    } 
    static get observedAttributes() { 
        return ["iddisco","titulo","artista","precio","imagen","stock-clase","stock-texto"]; 
    }  
        
    attributeChangedCallback() {
        this.innerHTML = this.template;
    }
}
export const etiquetaProducto= window.customElements.define("app-producto", Producto);