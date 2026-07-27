import { ProveedorRepository } from "../data/ProveedorRepository";
import { Proveedor } from "../models/Proveedor";

export class ProveedorService {
    private repository = new ProveedorRepository();

    async listar(): Promise<Proveedor[]> {
        return await this.repository.obtenerProveedores();
    }

    async agregar(proveedor: Proveedor): Promise<boolean> {
        try {
            const proveedores = await this.repository.obtenerProveedores();
            const existe = proveedores.some(p => p.id === proveedor.id || p.email === proveedor.email);

            if (existe) {
                console.log(" Ya existe un proveedor con ese ID o email.");
                return false;
            }

            proveedores.push(proveedor);
            await this.repository.guardarProveedores(proveedores);
            console.log(" Proveedor creado correctamente.");
            return true;
        } catch (error) {
            console.log(" Error al crear el proveedor.");
            return false;
        }
    }

    async actualizar(proveedor: Proveedor): Promise<boolean> {
        try {
            const proveedores = await this.repository.obtenerProveedores();
            const indice = proveedores.findIndex(p => p.id === proveedor.id);

            if (indice === -1) {
                console.log(" El proveedor no existe.");
                return false;
            }

            proveedores[indice] = proveedor;
            await this.repository.guardarProveedores(proveedores);
            console.log(" Proveedor actualizado.");
            return true;
        } catch (error) {
            console.log(" Error al actualizar el proveedor.");
            return false;
        }
    }

    async eliminar(id: number): Promise<boolean> {
        try {
            const proveedores = await this.repository.obtenerProveedores();
            const nuevos = proveedores.filter(p => p.id !== id);

            if (nuevos.length === proveedores.length) {
                console.log(" Proveedor no encontrado.");
                return false;
            }

            await this.repository.guardarProveedores(nuevos);
            console.log(" Proveedor eliminado.");
            return true;
        } catch (error) {
            console.log(" Error al eliminar.");
            return false;
        }
    }
}