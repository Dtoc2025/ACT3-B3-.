import { Estado } from "../models/Estado";
import { Rol } from "../models/Rol";
import { UsuarioService } from "../service/UsuarioService";
import { rl } from "../utils/Readline";
import { menuProducto } from "./MenuProducto";
import {menuProveedor } from "./MenuProveedor";
import { login } from "../auth/Login";
import { register } from "../auth/Register";
import { Usuario } from "../models/Usuario";

const service = new UsuarioService();
let usuarioActual: Usuario | null = null;

export async function menuPrincipal() {
    while (true) {
        console.log("\n MENU PRINCIPAL");
        console.log("=================");
        console.log("1. Login");
        console.log("2. Register");
        console.log("3. Gestionar Usuarios (Admin)");
        console.log("4. Gestionar Productos");
        console.log("5. Gestionar Proveedores");
        console.log("6. Salir");
        
        const opcion = Number(await rl.question("\nSeleccione una opción: "));

        switch (opcion) {
            case 1:
                usuarioActual = await login();
                break;
            case 2:
                await register();
                break;
            case 3:
                if (usuarioActual?.rol === "ADMIN") {
                    await menuUsuarios();
                } else {
                    console.log(" Acceso denegado. Solo administradores.");
                }
                break;
            case 4:
                if (usuarioActual) {
                    await menuProducto();
                } else {
                    console.log(" Debe iniciar sesión primero.");
                }
                break;
            case 5:
                if (usuarioActual) {
                    await menuProveedor();
                } else {
                    console.log(" Debe iniciar sesión primero.");
                }
                break;
            case 6:
                console.log(" ¡Hasta luego!");
                return;
            default:
                console.log(" Opción inválida.");
        }
    }
}

async function menuUsuarios() {
    while (true) {
        console.log("\n GESTIÓN DE USUARIOS");
        console.log("======================");
        console.log("1. Listar usuarios");
        console.log("2. Agregar usuario");
        console.log("3. Actualizar usuario");
        console.log("4. Eliminar usuario");
        console.log("5. Volver");

        const opcion = Number(await rl.question("\nSeleccione una opción: "));

        switch (opcion) {
            case 1:
                console.table(await service.listar());
                break;
            case 2:
                const id = Number(await rl.question("ID: "));
                const nombre = await rl.question("Nombre: ");
                const apellido = await rl.question("Apellido: ");
                const edad = Number(await rl.question("Edad: "));
                const correo = await rl.question("Correo: ");
                const contrasena = await rl.question("Contraseña: ");
                const rolTexto = await rl.question("Rol (ADMIN/USUARIO): ");
                const estadoTexto = await rl.question("Estado (ACTIVO/INACTIVO/SUSPENDIDO): ");

                await service.agregar({
                    id,
                    nombre,
                    apellido,
                    edad,
                    correo,
                    contrasena,
                    rol: rolTexto.toUpperCase() as Rol,
                    estado: estadoTexto.toUpperCase() as Estado
                });
                break;
            case 3:
                const idActualizar = Number(await rl.question("ID del usuario a actualizar: "));
                const nombreNuevo = await rl.question("Nuevo nombre: ");
                const apellidoNuevo = await rl.question("Nuevo apellido: ");
                const edadNueva = Number(await rl.question("Nueva edad: "));
                const correoNuevo = await rl.question("Nuevo correo: ");
                const contrasenaNueva = await rl.question("Nueva contraseña: ");
                const rolNuevo = await rl.question("Nuevo rol (ADMIN/USUARIO): ");
                const estadoNuevo = await rl.question("Nuevo estado (ACTIVO/INACTIVO/SUSPENDIDO): ");

                await service.actualizar({
                    id: idActualizar,
                    nombre: nombreNuevo,
                    apellido: apellidoNuevo,
                    edad: edadNueva,
                    correo: correoNuevo,
                    contrasena: contrasenaNueva,
                    rol: rolNuevo.toUpperCase() as Rol,
                    estado: estadoNuevo.toUpperCase() as Estado
                });
                break;
            case 4:
                const idEliminar = Number(await rl.question("ID del usuario a eliminar: "));
                await service.eliminar(idEliminar);
                break;
            case 5:
                return;
            default:
                console.log(" Opción inválida.");
        }
    }
}