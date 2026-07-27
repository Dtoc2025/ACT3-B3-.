import { ProductoRepository } from "../data/ProductoRepository";
import { Producto } from "../models/Producto";

export class ProductoService {
    private repository = new ProductoRepository();

    async listar(): Promise<Producto[]> {
        return await this.repository.obtenerProductos();
    }

    async agregar(producto: Producto): Promise<boolean> {
        try {
            if (producto.precio <= 0 || producto.stock < 0) {
                console.log(" Precio o stock inválido.");
                return false;
            }

            const productos = await this.repository.obtenerProductos();
            const existe = productos.some(p => p.id === producto.id);

            if (existe) {
                console.log(" Ya existe un producto con ese ID.");
                return false;
            }

            productos.push(producto);
            await this.repository.guardarProductos(productos);
            console.log(" Producto creado correctamente.");
            return true;
        } catch (error) {
            console.log(" Error al crear el producto.");
            return false;
        }
    }

    async actualizar(producto: Producto): Promise<boolean> {
        try {
            const productos = await this.repository.obtenerProductos();
            const indice = productos.findIndex(p => p.id === producto.id);

            if (indice === -1) {
                console.log(" El producto no existe.");
                return false;
            }

            productos[indice] = producto;
            await this.repository.guardarProductos(productos);
            console.log(" Producto actualizado.");
            return true;
        } catch (error) {
            console.log(" Error al actualizar el producto.");
            return false;
        }
    }

    async eliminar(id: number): Promise<boolean> {
        try {
            const productos = await this.repository.obtenerProductos();
            const nuevos = productos.filter(p => p.id !== id);

            if (nuevos.length === productos.length) {
                console.log(" Producto no encontrado.");
                return false;
            }

            await this.repository.guardarProductos(nuevos);
            console.log(" Producto eliminado.");
            return true;
        } catch (error) {
            console.log(" Error al eliminar.");
            return false;
        }
    }
}