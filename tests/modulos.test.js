/**
 * Pruebas unitarias por módulo - TEJOGEST PRO
 * Evidencia: GA8-220501096-AA1-EV01
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const {
    validarCredenciales,
    validarEstadoCancha,
    validarReserva
} = require('../utils/validaciones');

const usuariosPrueba = [
    { id: 1, usuario: 'admin', password: '123', rol: 'Administrador' }
];

const canchasPrueba = [
    { id: 1, nombre: 'Cancha 1 - Principal', tipo: 'Tejo Tradicional', estado: 'Disponible', tarifaHora: 25000 },
    { id: 2, nombre: 'Cancha 2 - Cubierta', tipo: 'Mini Tejo', estado: 'Disponible', tarifaHora: 20000 }
];

// --- Módulo Autenticación ---
test('Auth: acepta credenciales válidas (200 OK)', () => {
    const res = validarCredenciales('admin', '123', usuariosPrueba);
    assert.equal(res.valido, true);
    assert.equal(res.codigo, 200);
    assert.equal(res.usuario.rol, 'Administrador');
});

test('Auth: rechaza contraseña incorrecta (401 Unauthorized)', () => {
    const res = validarCredenciales('admin', '000', usuariosPrueba);
    assert.equal(res.valido, false);
    assert.equal(res.codigo, 401);
});

test('Auth: rechaza campos vacíos (400 Bad Request)', () => {
    const res = validarCredenciales('', '', usuariosPrueba);
    assert.equal(res.valido, false);
    assert.equal(res.codigo, 400);
});

// --- Módulo Canchas ---
test('Canchas: acepta estados válidos', () => {
    assert.equal(validarEstadoCancha('Disponible'), true);
    assert.equal(validarEstadoCancha('Ocupada'), true);
    assert.equal(validarEstadoCancha('Mantenimiento'), true);
});

test('Canchas: rechaza un estado no permitido', () => {
    assert.equal(validarEstadoCancha('Cerrada'), false);
});

// --- Módulo Reservas ---
test('Reservas: valida una reserva completa (201 Created)', () => {
    const res = validarReserva(
        {
            cliente: 'Juan Rodríguez',
            telefono: '3001234567',
            canchaId: 2,
            fecha: '2026-11-26',
            hora: '19:00'
        },
        canchasPrueba
    );
    assert.equal(res.valido, true);
    assert.equal(res.codigo, 201);
    assert.equal(res.canchaId, 2);
});

test('Reservas: rechaza cuando faltan campos obligatorios (400 Bad Request)', () => {
    const res = validarReserva({ cliente: 'Juan Rodríguez' }, canchasPrueba);
    assert.equal(res.valido, false);
    assert.equal(res.codigo, 400);
});

test('Reservas: rechaza un canchaId inválido (400 Bad Request)', () => {
    const res = validarReserva(
        { cliente: 'Juan Rodríguez', canchaId: 0, fecha: '2026-11-26', hora: '19:00' },
        canchasPrueba
    );
    assert.equal(res.valido, false);
    assert.equal(res.codigo, 400);
});

test('Reservas: rechaza una cancha inexistente (404 Not Found)', () => {
    const res = validarReserva(
        { cliente: 'Juan Rodríguez', canchaId: 99, fecha: '2026-11-26', hora: '19:00' },
        canchasPrueba
    );
    assert.equal(res.valido, false);
    assert.equal(res.codigo, 404);
});
