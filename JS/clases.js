
export class Disco {
    constructor(id, titulo, artista, precio, stock, imagen) {
      this.id=id;
      this.titulo=titulo;
      this.artista=artista;
      this.precio=precio;
      this.stock=stock
      this.imagen=imagen;

    }
    
    aplicarDescuento(porcentaje){}

    actualizarStock(cantidad){}

    obtenerDetalles(){}
}

//Clase Usuario para establcer los atributos del objeto usuarios(Necesario para el Registro y Login sobretodo)
export class Usuario {
    constructor(id, nombre, email, password) {
        this.id=id;
        this.nombre=nombre;
        this.email=email;
        this.password=password;
        this.carrito=[];

    }
    
    iniciarSesion(emailInput, passwordInput){}

    agregarAlCarrito(disco){}

    calcularTotalCarrito(){}
}