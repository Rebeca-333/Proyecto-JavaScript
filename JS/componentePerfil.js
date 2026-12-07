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
                        <p>Accede a las funciones de administración desde el panel correspondiente.</p>
                    </div>`;
        } else {
            return `<div class="perfil">
                        <h2>Perfil de Usuario</h2>
                        <p>Bienvenido, ${usuarioActivo.nombre} (${usuarioActivo.email})</p>
                        <p>Accede a tus funciones de usuario desde el panel correspondiente.</p>
                    </div>`;
            
        }
    }

}
export const etiquetaPerfil= window.customElements.define("app-perfil", Perfil);