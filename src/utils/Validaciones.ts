export function validarEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

export function validarEdad(edad: number): boolean {
    return edad > 0 && edad < 120;
}

export function validarContrasena(contrasena: string): boolean {
    return contrasena.length >= 6;
}