const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const sql = require('mssql');
const cors = require('cors'); // Para permitir peticiones desde otro puerto si usas Live Server

const app = express();
const PORT = 3000;
// 🔧 Configuración de la base de datos
const dbConfig = {
  user: 'sa',
  password: 'admin123',
  server: 'localhost',
  database: 'citaBD',
  port: 1433,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

// 🧠 Conexión a SQL Server
async function conectarBD() {
  try {
    const pool = await sql.connect(dbConfig);
    console.log('✅ Conectado a SQL Server');
    return pool;
  } catch (err) {
    console.error('❌ Error de conexión con SQL Server:', err);
    process.exit(1);
  }
}

// 🧩 Middlewares
app.use(cors()); // Si tu front y back están en puertos distintos
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'views')));
app.use("/public", express.static(path.join(__dirname, 'public')));

// -------------------
// 📩 Ruta POST para login
// -------------------
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: "Usuario y contraseña requeridos" });
  }

  try {
    const pool = await sql.connect(dbConfig);

    const result = await pool.request()
      .input('username', sql.NVarChar, username)
      .input('password', sql.NVarChar, password)
      .query(`
        SELECT id, username, nombre
        FROM Usuarios
        WHERE username = @username AND password = @password
      `);

    if (result.recordset.length > 0) {
      const usuario = result.recordset[0];
      return res.status(200).json({
        success: true,
        message: "Login exitoso",
        usuario: { id: usuario.id, username: usuario.username, nombre: usuario.nombre }
      });
    } else {
      return res.status(401).json({ success: false, message: "Usuario o contraseña incorrectos" });
    }

  } catch (error) {
    console.error("❌ Error en login:", error);
    return res.status(500).json({ success: false, message: "Error en el servidor", error: error.message });
  }
});

// -------------------
// 📩 Ruta POST para registrar solicitud de visita
// -------------------
app.post("/api/solicitar-visita", async (req, res) => {
  const { nombre, cedula, email, telefono, servicio, fecha_visita, hora_visita } = req.body;

  if (!nombre || !cedula || !email || !telefono || !servicio || !fecha_visita || !hora_visita) {
    return res.status(400).json({ message: "Todos los campos son requeridos" });
  }

  try {
    const pool = await sql.connect(dbConfig);

    // Convertir hora_visita a formato SQL Time
    const [hora, minutos] = hora_visita.split(':');
    const horaSQL = new Date(1970, 0, 1, parseInt(hora), parseInt(minutos), 0);

    await pool.request()
      .input('nombre', sql.NVarChar, nombre)
      .input('cedula', sql.NVarChar, cedula)
      .input('email', sql.NVarChar, email)
      .input('telefono', sql.NVarChar, telefono)
      .input('servicio', sql.NVarChar, servicio)
      .input('fecha_visita', sql.Date, fecha_visita)
      .input('hora_visita', sql.Time, horaSQL)
      .input('fecha_registro', sql.DateTime, new Date())
      .query(`
        INSERT INTO SolicitudesVisita
        (nombre, cedula, email, telefono, servicio, fecha_visita, hora_visita, fecha_registro)
        VALUES (@nombre, @cedula, @email, @telefono, @servicio, @fecha_visita, @hora_visita, @fecha_registro)
      `);

    res.status(200).json({ message: "Solicitud de visita registrada exitosamente 😃" });
  } catch (error) {
    console.error("❌ Error al registrar solicitud:", error);
    res.status(500).json({ message: "Error al registrar la solicitud", error: error.message });
  }
});

// -------------------
// 📋 Ruta GET para obtener solicitudes
// -------------------
app.get("/api/solicitudes", async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);

    // Usamos schema dbo explícitamente y ordenamos evitando problemas con NULL
    const query = `
      SELECT *
      FROM dbo.SolicitudesVisita
      ORDER BY 
        CASE WHEN fecha_visita IS NULL THEN 1 ELSE 0 END, 
        fecha_visita DESC
    `;

    const result = await pool.request().query(query);

    console.log(`📦 ${result.recordset.length} solicitudes encontradas`);
    console.log(result.recordset); // Ver en consola qué registros trae

    res.status(200).json(result.recordset);

  } catch (error) {
    console.error("❌ Error al obtener solicitudes:", error);
    res.status(500).json({
      message: "Error al obtener las solicitudes",
      error: error.message
    });
  }
});


// -------------------
// ✏️ Editar solicitud
// -------------------
app.put("/api/solicitar-visita/:id", async (req, res) => {
  const { id } = req.params;
  const { fecha_visita, hora_visita } = req.body;

  if (!fecha_visita || !hora_visita) {
    return res.status(400).json({ message: "Fecha y hora son requeridas" });
  }

  try {
    const pool = await sql.connect(dbConfig);

    const [hora, minutos] = hora_visita.split(':');
    const horaSQL = new Date(1970, 0, 1, parseInt(hora), parseInt(minutos), 0);

    await pool.request()
      .input("id", sql.Int, id)
      .input("fecha_visita", sql.Date, fecha_visita)
      .input("hora_visita", sql.Time, horaSQL)
      .query("UPDATE dbo.SolicitudesVisita SET fecha_visita = @fecha_visita, hora_visita = @hora_visita WHERE id = @id");

    res.json({ message: "Solicitud actualizada correctamente" });
  } catch (error) {
    console.error("❌ Error al actualizar solicitud:", error);
    res.status(500).json({ message: "Error al actualizar la solicitud", error: error.message });
  }
});

// -------------------
// 🗑️ Eliminar solicitud
// -------------------
app.delete("/api/solicitar-visita/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const pool = await sql.connect(dbConfig);
    await pool.request().input("id", sql.Int, id).query("DELETE FROM dbo.SolicitudesVisita WHERE id = @id");
    res.json({ message: "Solicitud eliminada correctamente" });
  } catch (error) {
    console.error("❌ Error al eliminar solicitud:", error);
    res.status(500).json({ message: "Error al eliminar la solicitud", error: error.message });
  }
});

// -------------------
// 🚀 Iniciar servidor
// -------------------
app.listen(PORT, async () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  await conectarBD();
});
