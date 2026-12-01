
//Clase Disco (Producto de la tienda)
export class Disco {
    constructor(id, titulo, artista, precio, stock,imagen,genero ,fechaAgregado) {
        this.id = id;
        this.titulo = titulo;
        this.artista = artista;
        this.precio = precio;
        this.stock = stock; //importante para medir 
        this.imagen = imagen;
        this.genero = genero; //para filtrar  
        this.fechaAgregado = fechaAgregado;  //para filtrar                    
    }

    hayStock(cantidadMinima = 1) {
        return this.stock >= cantidadMinima;
    }
    
    modificarStock(cantidad){
        if(this.hayStock(cantidad)){
            this.stock -=cantidad;
            return true;
        }
        else{
            return false;
        }
    }

    obtenerEstadoStock() {
        if (this.stock == 0) {
            return { texto: "Agotado", clase: "mensaje-rojo" };
        } else if (this.stock <= 5) {
            return { texto: `¡Últimas unidades! (${this.stock} disponibles)`, clase: "mensaje-amarillo" };
        } else {
            return { texto: "Disponible", clase: "mensaje-verde" };
        }
    }
}

//Clase Usuario para establecer los atributos del objeto usuarios(Necesario para el Registro y Login sobretodo)
export class Usuario {
    constructor(id, nombre, email, password,rol="cliente") {
        this.id=id;
        this.nombre=nombre;
        this.email=email;
        this.password=password;
        this.rol=rol;
        this.carrito=[];

    }
    

    agregarAlCarrito(disco){
        let discoElegido= this.carrito.find(producto => producto.id==disco.id);
        //Comprobamos que el disco añadido existe dentro del carrito o no 
        if(discoElegido){
            discoElegido.cantidad=(itemExistente.cantidad || 1) + 1;
        }else{
            this.carrito.push({ ...disco, cantidad: 1 });
        }
    }

    calcularTotalCarrito(){}

    mostrarCarrito(){
        return this.carrito;
    }
}

export class Administrador extends Usuario{
    constructor(id, nombre, email, password,) {
        super(id, nombre, email, password, "admin");
        this.discosAgregados = [];
    }

    agregarDiscoInventario() {}

    eliminarDiscoInventario(idDisco) {}

    actualizarStockDisco(cantidad) {}
}