import {
  obtenerPropiedades,
  buscarPropiedades,
} from "./propiedades.service.js";

export const getPropiedades = async (req, res) => {
  try {
    const propiedades = await obtenerPropiedades();

    res.json({
      success: true,
      total: propiedades.length,
      propiedades,
    });
  } catch (error) {
    console.error("Error al obtener propiedades:", error);

    res.status(500).json({
      success: false,
      message: "Error al obtener propiedades",
    });
  }
};

export const postBuscarPropiedades = async (req, res) => {
  try {
    console.log("Body recibido desde ElevenLabs:", req.body);
    
    const {
      zona,
      operacion,
      tipo,
      dormitorios,
      presupuestoMaximo,
    } = req.body;

    const propiedades = await buscarPropiedades({
      zona,
      operacion,
      tipo,
      dormitorios,
      presupuestoMaximo,
    });

    res.json({
        success: true,
        total: propiedades.length,
        message:
            propiedades.length > 0
            ? `Encontré ${propiedades.length} propiedad(es) disponible(s) que coinciden con la búsqueda.`
            : "No encontré propiedades disponibles con esos criterios. Podés ofrecer buscar en otra zona o con otro presupuesto.",
        propiedades,
    });
  } catch (error) {
    console.error("Error al buscar propiedades:", error);

    res.status(500).json({
      success: false,
      message: "Error al buscar propiedades",
    });
  }
};