import pool from "../../db/connection.js";

export const obtenerPropiedades = async () => {
  const [rows] = await pool.query(`
    SELECT 
      p.id,
      p.titulo,
      p.tipo,
      p.operacion,
      z.nombre AS zona,
      z.ciudad,
      p.precio,
      p.moneda,
      p.dormitorios,
      p.banios,
      p.superficie_m2,
      p.estado,
      p.descripcion
    FROM propiedades p
    INNER JOIN zonas z ON p.id_zona = z.id
    ORDER BY p.id DESC
  `);

  return rows;
};

export const buscarPropiedades = async ({
  zona,
  operacion,
  tipo,
  dormitorios,
  presupuestoMaximo,
}) => {
  let query = `
    SELECT 
      p.id,
      p.titulo,
      p.tipo,
      p.operacion,
      z.nombre AS zona,
      z.ciudad,
      p.precio,
      p.moneda,
      p.dormitorios,
      p.banios,
      p.superficie_m2,
      p.estado,
      p.descripcion
    FROM propiedades p
    INNER JOIN zonas z ON p.id_zona = z.id
    WHERE p.estado = 'Disponible'
  `;

  const params = [];

  if (zona) {
    query += ` AND z.nombre LIKE ?`;
    params.push(`%${zona}%`);
  }

  if (operacion) {
    query += ` AND p.operacion LIKE ?`;
    params.push(`%${operacion}%`);
  }

  if (tipo) {
    query += ` AND p.tipo LIKE ?`;
    params.push(`%${tipo}%`);
  }

  if (dormitorios) {
    query += ` AND p.dormitorios >= ?`;
    params.push(Number(dormitorios));
  }

  if (presupuestoMaximo) {
    query += ` AND p.precio <= ?`;
    params.push(Number(presupuestoMaximo));
  }

  query += ` ORDER BY p.precio ASC`;

  const [rows] = await pool.query(query, params);

  return rows;
};