import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import pool from "./database/db.js";
import "dotenv/config";

const app = express();
app.use(express.json());
app.use(cors());
app.use(cookieParser());
const port = process.env.PORT;


app.get("/api", async (req, res) => {
  try {
    res.json("Bienvenido!");
  } catch (error) {
    console.error("Error al ejecutar la consulta:", error);
    res.status(500).json({ error: "Error en la petición" });
  }
});


app.post("/api/medicamentos", async (req, res) => {
  // Extraer los datos del nuevo medicamento del cuerpo de la solicitud
  const { nombre, categoria, cantidad, fecha_expiracion } = req.body;
  // 1. Validar que se hayan proporcionado todos los campos obligatorios
  if (!nombre || !categoria || !cantidad || !fecha_expiracion) {
    return res.status(400).json({ error: "Faltan campos obligatorios: nombre, categoria, cantidad o fecha_expiracion." });
  }

  // 2. Definir la consulta SQL para insertar un nuevo registro
  const query = `
    INSERT INTO Medicamentos (nombre, categoria, cantidad, fecha_expiracion)
    VALUES (?, ?, ?, ?)
  `;
  // 3. Preparar los parámetros en el orden correcto
  const params = [nombre, categoria, cantidad, fecha_expiracion];

  try {
    // 4. Ejecutar la consulta
    const [resultado] = await pool.query(query, params);

    // 5. Responder con el registro creado, incluyendo el ID generado por la base de datos
    res.status(201).json({ 
      mensaje: "Medicamento creado exitosamente.",
      id: resultado.insertId, // Propiedad que contiene el ID autogenerado
      medicamento: { nombre, categoria, cantidad, fecha_expiracion }
    });

  } catch (error) {
    console.error("Error al crear el medicamento:", error);
    // Errores de SQL (como tipos de datos incorrectos) resultarán en un 500
    res.status(500).json({ error: "Error interno del servidor al crear el registro." });
  }
});

app.get("/api/medicamentos", async (req, res) => {
  try {
    // 1. Obtener todos los medicamentos
    const [medicamentos] = await pool.query("SELECT * FROM Medicamentos");

    res.json(medicamentos);
  } catch (error) {
    console.error("Error al ejecutar las consultas:", error);
    res.status(500).json({ error: "Error en el servidor" });
  }
});

app.put("/api/medicamentos/:id", async (req, res) => {
  // Extraer el ID del medicamento de los parámetros de la URL
  const { id } = req.params;

  // Extraer los nuevos datos del cuerpo de la solicitud
  const { nombre, categoria, cantidad, fecha_expiracion } = req.body;

  // 1. Validar que se hayan proporcionado datos
  if (!nombre || !categoria || !cantidad || !fecha_expiracion) {
    return res.status(400).json({ error: "Faltan campos obligatorios para la actualización." });
  }

  try {
    // 2. Consulta SQL para actualizar el registro
    const query = `
      UPDATE Medicamentos 
      SET 
        nombre = ?, 
        categoria = ?, 
        cantidad = ?, 
        fecha_expiracion = ? 
      WHERE id = ?
    `;

    // Parámetros para la consulta (el orden es crucial y debe coincidir con la query)
    const params = [nombre, categoria, cantidad, fecha_expiracion, id];

    const [resultado] = await pool.query(query, params);

    // 3. Verificar si se actualizó algún registro
    if (resultado.affectedRows === 0) {
      // Si affectedRows es 0, el ID no existía en la base de datos
      return res.status(404).json({ error: "Medicamento no encontrado con el ID proporcionado." });
    }

    // 4. Responder con éxito
    res.json({ 
      mensaje: `Medicamento con ID ${id} actualizado correctamente.`,
      id: id,
      datos_actualizados: { nombre, categoria, cantidad, fecha_expiracion }
    });

  } catch (error) {
    console.error("Error al actualizar el medicamento:", error);
    res.status(500).json({ error: "Error interno del servidor al procesar la actualización." });
  }
});


app.delete("/api/medicamentos/:id", async (req, res) => {
  // Extraer el ID del medicamento de los parámetros de la URL
  const { id } = req.params;

  try {
    // 1. Consulta SQL para eliminar el registro
    const query = `DELETE FROM Medicamentos WHERE id = ?`;

    // Parámetros para la consulta
    const params = [id];

    const [resultado] = await pool.query(query, params);

    // 2. Verificar si se eliminó algún registro
    if (resultado.affectedRows === 0) {
      // Si affectedRows es 0, el ID no existía para ser eliminado
      return res.status(404).json({ error: "Medicamento no encontrado con el ID proporcionado para eliminar." });
    }

    // 3. Responder con éxito
    // El código de estado 200 (OK) o 204 (No Content) son apropiados para DELETE
    res.json({ 
      mensaje: `Medicamento con ID ${id} eliminado exitosamente.`,
      id_eliminado: id
    });

  } catch (error) {
    console.error("Error al eliminar el medicamento:", error);
    res.status(500).json({ error: "Error interno del servidor al procesar la eliminación." });
  }
});



app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});

