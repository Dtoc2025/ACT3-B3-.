import { rl } from "../utils/Readline";
import { UsuarioService } from "../service/UsuarioService";
import { Usuario } from "../models/Usuario";
import { Rol } from "../models/Rol";
import { Estado } from "../models/Estado";

const usuarioService = new UsuarioService();

export async function register(): Promise<boolean> {
    console.log("\n REGISTER");
    console.log("============");
    
    const id = Number(await rl.question("ID: "));
    const nombre = await rl.question("Nombre: ");
    const apellido = await rl.question("Apellido: ");
    const edad = Number(await rl.question("Edad: "));
    const correo = await rl.question("Correo: ");
    const contrasena = await rl.question("Contraseña: ");
    
    const nuevoUsuario: Usuario = {
        id,
        nombre,
        apellido,
        edad,
        correo,
        contrasena,
        rol: Rol.USUARIO,  // Por defecto USUARIO
        estado: "ACTIVO"
    };

    return await usuarioService.agregar(nuevoUsuario);
}