/**
 * Validaciones reutilizables por módulo - TEJOGEST PRO
 * Evidencia: GA8-220501096-AA1-EV01
 */

const ESTADOS_CANCHA_VALIDOS = ['Disponible', 'Ocupada', 'Mantenimiento'];

function validarCredenciales(usuario, password, usuarios) {
    if (!usuario || !password) {
        return { valido: false, codigo: 400, error: 'Debe enviar usuario y contraseña.' };
    }

    const userFound = usuarios.find(u => u.usuario === usuario && u.password === password);
    if (!userFound) {
        return { valido: false, codigo: 401, error: 'Error en la autenticación: credenciales inválidas.' };
    }

    return {
        valido: true,
        codigo: 200,
        usuario: { id: userFound.id, usuario: userFound.usuario, rol: userFound.rol }
    };
}

function validarEstadoCancha(estado) {
    return ESTADOS_CANCHA_VALIDOS.includes(estado);
}

function validarReserva(datos, canchas) {
    const { cliente, canchaId, fecha, hora } = datos || {};

    if (!cliente || canchaId === undefined || canchaId === null || canchaId === '' || !fecha || !hora) {
        return {
            valido: false,
            codigo: 400,
            error: 'Faltan campos obligatorios (cliente, canchaId, fecha, hora).'
        };
    }

    const idNumerico = Number(canchaId);
    if (!Number.isInteger(idNumerico) || idNumerico <= 0) {
        return { valido: false, codigo: 400, error: 'El campo canchaId debe ser un entero positivo.' };
    }

    const canchaExiste = canchas.find(c => c.id === idNumerico);
    if (!canchaExiste) {
        return { valido: false, codigo: 404, error: 'La cancha seleccionada no existe.' };
    }

    return { valido: true, codigo: 201, canchaId: idNumerico };
}

module.exports = {
    ESTADOS_CANCHA_VALIDOS,
    validarCredenciales,
    validarEstadoCancha,
    validarReserva
};

