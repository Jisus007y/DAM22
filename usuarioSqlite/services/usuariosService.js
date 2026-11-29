import {
  insertarUsuario,obtenerTodos,actualizarPorId,eliminarPorId,} from '../repositories/usuariosRepository';

export const validarUsuario = (nombre, edad) => {
  if (!nombre || String(nombre).trim() === '') {
    return 'El nombre es obligatorio';
  }
  const edadNum = Number(edad);
  if (!edad || isNaN(edadNum) || edadNum < 1 || edadNum > 120) {
    return 'La edad debe ser un número entre 1 y 120';
  }
  return null;
};

export const obtenerUsuarios = async () => {
  return await obtenerTodos();
};

export const agregarUsuario = async (nombre, edad) => {
  const error = validarUsuario(nombre, edad);
  if (error) return { ok: false, error };

  await insertarUsuario(String(nombre).trim(), Number(edad));
  return { ok: true };
};

export const actualizarUsuario = async (id, nombre, edad) => {
  const error = validarUsuario(nombre, edad);
  if (error) return { ok: false, error };

  await actualizarPorId(Number(id), String(nombre).trim(), Number(edad));
  return { ok: true };
};

export const eliminarUsuario = async (id) => {
  await eliminarPorId(Number(id));
  return { ok: true };
};