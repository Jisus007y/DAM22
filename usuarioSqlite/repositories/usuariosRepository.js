import { getDb } from '../database/database';

export const insertarUsuario = async (nombre, edad) => {
  const db = await getDb();
  const resultado = await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
    nombre,
    edad
  );
  return resultado.lastInsertRowId;
};

export const obtenerTodos = async () => {
  const db = await getDb();
  return await db.getAllAsync('SELECT * FROM usuarios ORDER BY id DESC');
};

export const actualizarPorId = async (id, nombre, edad) => {
  const db = await getDb();
  await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
    nombre,
    edad,
    id
  );
};

export const eliminarPorId = async (id) => {
  const db = await getDb();
  await db.runAsync('DELETE FROM usuarios WHERE id = ?', id);
};