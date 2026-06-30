import pool from "../../db/connection.js";

export const crearInteresado = async ({
  nombre,
  telefono,
  email,
  zonaInteres,
  operacion,
  tipoPropiedad,
  presupuesto,
  propiedadId,
  mensaje,
}) => {
  const [result] = await pool.query(
    `
    INSERT INTO interesados
    (nombre, telefono, email, zona_interes, operacion, tipo_propiedad, presupuesto, propiedad_id, mensaje)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      nombre,
      telefono,
      email || null,
      zonaInteres || null,
      operacion || null,
      tipoPropiedad || null,
      presupuesto || null,
      propiedadId || null,
      mensaje || null,
    ]
  );

  return {
    id: result.insertId,
    nombre,
    telefono,
    email,
  };
};

export const obtenerInteresados = async () => {
  const [rows] = await pool.query(`
    SELECT
      i.id,
      i.nombre,
      i.telefono,
      i.email,
      i.zona_interes,
      i.operacion,
      i.tipo_propiedad,
      i.presupuesto,
      i.propiedad_id,
      p.titulo AS propiedad_titulo,
      i.mensaje,
      i.created_at
    FROM interesados i
    LEFT JOIN propiedades p ON i.propiedad_id = p.id
    ORDER BY i.created_at DESC
  `);

  return rows;
};