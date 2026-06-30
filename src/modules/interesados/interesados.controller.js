import { crearInteresado, obtenerInteresados } from "./interesados.service.js";

export const postCrearInteresado = async (req, res) => {
  try {
    console.log("Lead recibido desde ElevenLabs:", req.body);

    const {
      nombre,
      telefono,
      email,
      zonaInteres,
      operacion,
      tipoPropiedad,
      presupuesto,
      propiedadId,
      mensaje,
    } = req.body || {};

    if (!nombre || !telefono) {
      return res.status(400).json({
        success: false,
        message: "El nombre y el teléfono son obligatorios.",
      });
    }

    const interesado = await crearInteresado({
      nombre,
      telefono,
      email,
      zonaInteres,
      operacion,
      tipoPropiedad,
      presupuesto,
      propiedadId,
      mensaje,
    });

    res.status(201).json({
      success: true,
      message: "Interesado registrado correctamente. Un asesor podrá contactarlo.",
      interesado,
    });
  } catch (error) {
    console.error("Error al registrar interesado:", error);

    res.status(500).json({
      success: false,
      message: "Error al registrar el interesado.",
    });
  }
};

export const getInteresados = async (req, res) => {
  try {
    const interesados = await obtenerInteresados();

    res.json({
      success: true,
      total: interesados.length,
      interesados,
    });
  } catch (error) {
    console.error("Error al obtener interesados:", error);

    res.status(500).json({
      success: false,
      message: "Error al obtener interesados.",
    });
  }
};