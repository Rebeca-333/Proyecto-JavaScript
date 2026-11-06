
//Clase Disco (Producto de la tienda)
export class Disco {
    constructor(id, titulo, artista, precio, stock,imagen,genero ,fechaAgregado) {
        this.id = id;
        this.titulo = titulo;
        this.artista = artista;
        this.precio = precio;
        this.stock = stock; 
        this.imagen = imagen;
        this.genero = genero; //para filtrar  
        this.fechaAgregado = fechaAgregado;  //para filtrar                    
    }

    aplicarDescuento(porcentaje){}

    modificarStock(cantidad){}

    obtenerDetalles(){}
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
    
    iniciarSesion(emailInput, passwordInput){}

    agregarAlCarrito(disco){}

    calcularTotalCarrito(){}

    mostrarCarrito(){}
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