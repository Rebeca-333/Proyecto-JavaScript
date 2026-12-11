class Perfil extends HTMLElement {

    constructor(){
        super();
    }

    connectedCallback(){
        this.innerHTML=this.template;
    }

    get template(){
        let usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

        if(usuarioActivo.rol === 'admin') {
            return `<div class="perfil">
                        <h2>Panel de Administrador</h2>
                        <p>Bienvenido, ${usuarioActivo.nombre} (${usuarioActivo.email})</p>
                        
                        <div class="funciones">
                            <div class="addDisco">
                                <form id="agregarDiscoForm">
                                    <h3>Agregar Nuevo Disco</h3>
                                    <label for="nombre">Nombre del disco:</label><input type="text" id="nombre" name="nombre" placeholder="Nombre del disco">
                                    <label for="artista">Artista:</label> <input type="text" id="artista" name="artista" placeholder="Nombre del artista">
                                    <label for="precio">Precio:</label><input type="number" id="precio" name="precio" placeholder="Precio en Euros">
                                    <label for="genero">Género:</label>
                                    <select name="genero" id="genero">
                                        <option value="Pop">Pop</option>
                                        <option value="Rock">Rock</option>
                                        <option value="Hip-hop">Hip-hop</option>
                                        <option value="Electronica">Electronica</option>
                                        <option value="Metal">Metal</option>
                                        <option value="Kpop">Kpop</option>
                                        <option value="Vocaloid">Vocaloid</option>
                                        <option value="Soundtrack">Soundtrack</option>
                                    </select>
                                    <label for="stock">Stock:</label><input type="number" id="stock" name="stock" placeholder="Cantidad en stock">
                                    <label for="imagen">URL de la imagen:</label><input type="text" id="imagen" name="imagen" placeholder="Nombre de la imagen (ej.: imagen.jpg)">
                                    <button type="submit" id="agregarDisco">Agregar Disco</button>
                                </form>
                            </div>
                            <div class="eliminarDisco">
                                <form id="eliminarDiscoForm"></form>
                                    <h3>Eliminar Disco</h3>
                                    <label for="idDiscoEliminar">ID del disco a eliminar:</label><input type="number" id="idDiscoEliminar" name="idDiscoEliminar" placeholder="ID del disco">
                                    <button type="submit" id="eliminarDisco">Eliminar Disco</button>
                                </form>
                            </div>
                            <div class="modificarStockDisco">
                                <form id="modificarStockDiscoForm"></form>
                                    <h3>Modificar Stock de Disco</h3>
                                    <label for="idDiscoMod">ID del disco a modificar:</label><input type="number" id="idDiscoMod" name="idDiscoMod" placeholder="ID del disco">
                                    <label for="stockMod">Añadir stock:</label><input type="number" id="stockMod" name="stockMod" placeholder="stock a añadir">
                                    <button type="submit" id="modificarStockDisco">Modificar Stock</button>
                                </form>
                            </div>
                        </div>
                        <div class="seccion-tabla discos-anadidos-admin">
                            <h3>Discos añadidos por el administrador</h3>
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Portada</th>
                                        <th>Título</th>
                                        <th>Artista</th>
                                        <th>Precio</th>
                                        <th>Genero</th>
                                        <th>Stock</th>
                                    </tr>
                                </thead>
                                <tbody id="cuerpoTablaDiscosAdminCreados"></tbody>
                            </table>
                        </div>
                        <div class="catalogoDiscos">
                            <h3>Catálogo actual en la web</h3>
                            <table class="tabla-discos-admin">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Nombre</th>
                                        <th>Artista</th>
                                        <th>Precio</th>
                                        <th>Genero</th>
                                        <th>Stock</th>
                                        <th>Imagen</th>
                                    </tr>
                                </thead>
                                <tbody id="cuerpotablaDiscos"></tbody>
                            </table>
                        
                        </div>
                    </div>`;
        } else {
            return `<div class="perfil">
                        <h2>Perfil de Usuario</h2>
                        <p>Bienvenido, ${usuarioActivo.nombre} (${usuarioActivo.email})</p>
                        <div class="funciones">
                            <p>Accede a tus funciones de usuario desde el panel correspondiente.</p>
                        </div>
                    </div>`;
            
        }
    }

}
export const etiquetaPerfil= window.customElements.define("app-perfil", Perfil);