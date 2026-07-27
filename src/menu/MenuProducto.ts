import { ProductoService } from "../service/ProductoService";
import { rl } from "../utils/Readline";

const service = new ProductoService();

export async function menuProducto() {
    while (true) {
        console.log("\n GESTIÓN DE PRODUCTOS");
        console.log("=======================");
        console.log("1. Listar productos");
        console.log("2. Agregar producto");
        console.log("3. Actualizar producto");
        console.log("4. Eliminar producto");
        console.log("5. Volver");

        const opcion = Number(await rl.question("\nSeleccione una opción: "));

        switch (opcion) {
            case 1:
                console.table(await service.listar());
                break;
            case 2:
                const id = Number(await rl.question("ID: "));
                const nombre = await rl.question("Nombre: ");
                const descripcion = await rl.question("Descripción: ");
                const precio = Number(await rl.question("Precio: "));
                const stock = Number(await rl.question("Stock: "));
                const categoria = await rl.question("Categoría: ");
                const proveedorId = Number(await rl.question("ID del proveedor: "));

                await service.agregar({
                    id,
                    nombre,
                    descripcion,
                    precio,
                    stock,
                    categoria,
                    proveedorId
                });
                break;
            case 3:
                const idActualizar = Number(await rl.question("ID del producto a actualizar: "));
                const nombreNuevo = await rl.question("Nuevo nombre: ");
                const descripcionNueva = await rl.question("Nueva descripción: ");
                const precioNuevo = Number(await rl.question("Nuevo precio: "));
                const stockNuevo = Number(await rl.question("Nuevo stock: "));
                const categoriaNueva = await rl.question("Nueva categoría: ");
                const proveedorIdNuevo = Number(await rl.question("Nuevo ID del proveedor: "));

                await service.actualizar({
                    id: idActualizar,
                    nombre: nombreNuevo,
                    descripcion: descripcionNueva,
                    precio: precioNuevo,
                    stock: stockNuevo,
                    categoria: categoriaNueva,
                    proveedorId: proveedorIdNuevo
                });
                break;
            case 4:
                const idEliminar = Number(await rl.question("ID del producto a eliminar: "));
                await service.eliminar(idEliminar);
                break;
            case 5:
                return;
            default:
                console.log(" Opción inválida.");
        }
    }
}