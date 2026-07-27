import { ProveedorService } from "../service/ProveedorService";
import { rl } from "../utils/Readline";

const service = new ProveedorService();

export async function menuProveedor() {
    while (true) {
        console.log("\n GESTIÓN DE PROVEEDORES");
        console.log("========================");
        console.log("1. Listar proveedores");
        console.log("2. Agregar proveedor");
        console.log("3. Actualizar proveedor");
        console.log("4. Eliminar proveedor");
        console.log("5. Volver");

        const opcion = Number(await rl.question("\nSeleccione una opción: "));

        switch (opcion) {
            case 1:
                console.table(await service.listar());
                break;
            case 2:
                const id = Number(await rl.question("ID: "));
                const nombre = await rl.question("Nombre: ");
                const contacto = await rl.question("Contacto: ");
                const telefono = await rl.question("Teléfono: ");
                const email = await rl.question("Email: ");
                const direccion = await rl.question("Dirección: ");

                await service.agregar({
                    id,
                    nombre,
                    contacto,
                    telefono,
                    email,
                    direccion
                });
                break;
            case 3:
                const idActualizar = Number(await rl.question("ID del proveedor a actualizar: "));
                const nombreNuevo = await rl.question("Nuevo nombre: ");
                const contactoNuevo = await rl.question("Nuevo contacto: ");
                const telefonoNuevo = await rl.question("Nuevo teléfono: ");
                const emailNuevo = await rl.question("Nuevo email: ");
                const direccionNueva = await rl.question("Nueva dirección: ");

                await service.actualizar({
                    id: idActualizar,
                    nombre: nombreNuevo,
                    contacto: contactoNuevo,
                    telefono: telefonoNuevo,
                    email: emailNuevo,
                    direccion: direccionNueva
                });
                break;
            case 4:
                const idEliminar = Number(await rl.question("ID del proveedor a eliminar: "));
                await service.eliminar(idEliminar);
                break;
            case 5:
                return;
            default:
                console.log(" Opción inválida.");
        }
    }
}