import { rl } from "../utils/Readline";
import { UsuarioService } from "../service/UsuarioService";
import { Usuario } from "../models/Usuario";

const usuarioService = new UsuarioService();

export async function login(): Promise<Usuario | null> {
    console.log("\n LOGIN");
    console.log("===========");
    
    const correo = await rl.question("Correo: ");
    const contrasena = await rl.question("Contraseña: ");

    const usuario = await usuarioService.login(correo, contrasena);

    if (usuario) {
        console.log(` Bienvenido ${usuario.nombre} ${usuario.apellido} (${usuario.rol})`);
        return usuario;
    } else {
        console.log(" Credenciales incorrectas o usuario inactivo.");
        return null;
    }
}