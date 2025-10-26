/*const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const sql = require('mssql/msnodesqlv8');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'views')));
app.use("/public", express.static(path.join(__dirname, 'public')));

// Configuración de la base de datos SQL Server
/*const dbconfig = {
     server: 'localhost',
     database: 'OdontoLogiaDB',
     driver: 'msnodesqlv8',
     user: 'sa',  // or your SQL Server username
     password: 'YourPassword123',
     port: 1433,
     options: { 
       trustedConnection: false,  // Change this!
       instanceName: 'SQLEXPRESS'
     },
   };

   const dbConfig = {
  server: 'DESKTOP-6CURENB',           // Your actual server name
  database: 'OdontoLogiaDB',           // Your database name
  driver: 'msnodesqlv8',
  options: { 
    trustedConnection: true,                             
    trustServerCertificate: true,      
  },
};

// Probar conexión al iniciar el servidor
sql.connect(dbConfig)
  .then(() => console.log('✅ Conectado a SQL Server correctamente'))
  .catch(err => console.error('❌ Error de conexión con SQL Server:', err));

// Ruta para recibir el formulario
app.post("/api/solicitar-visita", async (req, res) => {
  const { nombre, cedula, email, telefono, servicio, fecha_visita, hora_visita } = req.body;

  try {
    const pool = await sql.connect(dbConfig);

    await pool.request()
      .input('nombre', sql.NVarChar, nombre)
      .input('cedula', sql.NVarChar, cedula)
      .input('email', sql.NVarChar, email)
      .input('telefono', sql.NVarChar, telefono)
      .input('servicio', sql.NVarChar, servicio)
      .input('fecha_visita', sql.Date, fecha_visita)
      .input('hora_visita', sql.Time, hora_visita)
      .query(`INSERT INTO SolicitudesVisita 
              (nombre, cedula, email, telefono, servicio, fecha_visita, hora_visita)
              VALUES (@nombre, @cedula, @email, @telefono, @servicio, @fecha_visita, @hora_visita)`);

    console.log(`✅ Solicitud guardada: ${nombre} (${servicio})`);
    res.status(200).json({ message: "Solicitud de visita registrada exitosamente 😃" });

  } catch (error) {
    console.error("❌ Error al registrar la solicitud de visita:", error);
    res.status(500).json({ message: "Error al registrar la solicitud de visita." });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
*/
/*
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const sql = require('mssql');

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

// 🧠 Conectar a SQL Server al iniciar
async function conectarBD() {
  try {
    const pool = await sql.connect(dbConfig);
    console.log('✅ Conectado a SQL Server');

    // 📊 Consulta de prueba
    const result = await pool.request().query('SELECT 1 AS resultado');
    console.log('📋 Prueba de conexión:', result.recordset);

    return pool;
  } catch (err) {
    console.error('❌ Error de conexión con SQL Server:', err);
    process.exit(1); // Cerrar el servidor si falla la conexión
  }
}

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'views')));
app.use("/public", express.static(path.join(__dirname, 'public')));

// 📩 Ruta POST para registrar una nueva solicitud
app.post("/api/solicitar-visita", async (req, res) => {
  const { nombre, cedula, email, telefono, servicio, fecha_visita, hora_visita } = req.body;
  console.log('📥 Datos recibidos:', req.body);

  try {
    const pool = await sql.connect(dbConfig);

    await pool.request()
      .input('nombre', sql.NVarChar, nombre)
      .input('cedula', sql.NVarChar, cedula)
      .input('email', sql.NVarChar, email)
      .input('telefono', sql.NVarChar, telefono)
      .input('servicio', sql.NVarChar, servicio)
      .input('fecha_visita', sql.Date, fecha_visita)
      .input('hora_visita', sql.Time, hora_visita)
      .input('fecha_registro', sql.DateTime, new Date())
      .query(`
        INSERT INTO SolicitudesVisita 
        (nombre, cedula, email, telefono, servicio, fecha_visita, hora_visita)
        VALUES (@nombre, @cedula, @email, @telefono, @servicio, @fecha_visita, @hora_visita, @fecha_registro)
      `);

    console.log(`✅ Solicitud guardada correctamente: ${nombre} (${servicio})`);
    res.status(200).json({ message: "Solicitud de visita registrada exitosamente 😃" });

  } catch (error) {
    console.error("❌ Error al registrar la solicitud:", error);
    res.status(500).json({
      message: "Error al registrar la solicitud de visita.",
      error: error.message
    });
  }
});

// 📋 Nueva ruta GET para obtener todas las solicitudes
app.get("/api/solicitar-visita", async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request().query("SELECT * FROM SolicitudesVisita ORDER BY fecha_visita DESC");

    console.log(`📦 ${result.recordset.length} solicitudes encontradas`);
    res.status(200).json(result.recordset);

  } catch (error) {
    console.error("❌ Error al obtener las solicitudes:", error);
    res.status(500).json({
      message: "Error al obtener las solicitudes de visita.",
      error: error.message
    });
  }
});

// 🚀 Iniciar el servidor
app.listen(PORT, async () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  await conectarBD(); // Verifica la conexión al arrancar
});*/

/*
v2
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const sql = require('mssql');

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

// 🧠 Conexión a SQL Server al iniciar
async function conectarBD() {
  try {
    const pool = await sql.connect(dbConfig);
    console.log('✅ Conectado a SQL Server');
    const result = await pool.request().query('SELECT 1 AS resultado');
    console.log('📋 Prueba de conexión:', result.recordset);
    return pool;
  } catch (err) {
    console.error('❌ Error de conexión con SQL Server:', err);
    process.exit(1); // Detiene el servidor si no hay conexión
  }
}

// 🧩 Middlewares
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'views')));
app.use("/public", express.static(path.join(__dirname, 'public')));

// 📩 Ruta POST para registrar una nueva solicitud
app.post("solicitar-visita", async (req, res) => {
  const { nombre, cedula, email, telefono, servicio, fecha_visita, hora_visita } = req.body;
  console.log('📥 Datos recibidos:', req.body);

  try {
    const pool = await sql.connect(dbConfig);

    await pool.request()
      .input('nombre', sql.NVarChar, nombre)
      .input('cedula', sql.NVarChar, cedula)
      .input('email', sql.NVarChar, email)
      .input('telefono', sql.NVarChar, telefono)
      .input('servicio', sql.NVarChar, servicio)
      .input('fecha_visita', sql.Date, fecha_visita)
      .input('hora_visita', sql.Time, hora_visita)
      .input('fecha_registro', sql.DateTime, new Date()) // fecha actual
      .query(`
        INSERT INTO SolicitudesVisita 
        (nombre, cedula, email, telefono, servicio, fecha_visita, hora_visita, fecha_registro)
        VALUES (@nombre, @cedula, @email, @telefono, @servicio, @fecha_visita, @hora_visita, @fecha_registro)
      `);

    console.log(`✅ Solicitud guardada correctamente: ${nombre} (${servicio})`);
    res.status(200).json({ message: "Solicitud de visita registrada exitosamente 😃" });

  } catch (error) {
    console.error("❌ Error al registrar la solicitud:", error);
    res.status(500).json({
      message: "Error al registrar la solicitud de visita.",
      error: error.message
    });
  }
});

// 📋 Ruta GET para obtener todas las solicitudes
app.get("/api/solicitar-visita", async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request().query("SELECT * FROM SolicitudesVisita ORDER BY fecha_visita DESC");
    console.log(`📦 ${result.recordset.length} solicitudes encontradas`);
    res.status(200).json(result.recordset);
  } catch (error) {
    console.error("❌ Error al obtener las solicitudes:", error);
    res.status(500).json({
      message: "Error al obtener las solicitudes de visita.",
      error: error.message
    });
  }
});

// 🚀 Iniciar servidor
app.listen(PORT, async () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  await conectarBD();
});
*/

const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const sql = require('mssql');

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

// 🧩 Middlewares - DEBEN IR ANTES DE LAS RUTAS
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'views')));
app.use("/public", express.static(path.join(__dirname, 'public')));

// 📩 Ruta POST para registrar solicitud
app.post("/api/solicitar-visita", async (req, res) => {
  console.log('📥 POST /api/solicitar-visitarecibido');
  console.log('📦 Body:', req.body);
  
  const { nombre, cedula, email, telefono, servicio, fecha_visita, hora_visita } = req.body;

  // Validación básica
  if (!nombre || !cedula || !email || !telefono || !servicio || !fecha_visita || !hora_visita) {
    return res.status(400).json({ message: "Todos los campos son requeridos" });
  }

  try {

    // 1️⃣ Extraer datos del body
        const { nombre, cedula, email, telefono, servicio, fecha_visita, hora_visita } = req.body;

        // 2️⃣ Formatear la hora para que no incluya segundos
        // Si ya viene como "HH:mm", puedes usar directamente
        let horaVisitaFormateada = hora_visita.split(':').slice(0,2).join(':'); // "13:57"
        
    const pool = await sql.connect(dbConfig);

    await pool.request()
      .input('nombre', sql.NVarChar, nombre)
      .input('cedula', sql.NVarChar, cedula)
      .input('email', sql.NVarChar, email)
      .input('telefono', sql.NVarChar, telefono)
      .input('servicio', sql.NVarChar, servicio)
      .input('fecha_visita', sql.Date, fecha_visita)
      .input('hora_visita', sql.Time, hora_visita)
      .input('fecha_registro', sql.DateTime, new Date())
      .query(`
        INSERT INTO SolicitudesVisita 
        (nombre, cedula, email, telefono, servicio, fecha_visita, hora_visita, fecha_registro)
        VALUES (@nombre, @cedula, @email, @telefono, @servicio, @fecha_visita, @hora_visita, @fecha_registro)
      `);

    console.log(`✅ Solicitud guardada: ${nombre}`);
    res.status(200).json({ message: "Solicitud de visita registrada exitosamente 😃" });

  } catch (error) {
    console.error("❌ Error al registrar:", error);
    res.status(500).json({
      message: "Error al registrar la solicitud de visita.",
      error: error.message
    });
  }
});

// 📋 Ruta GET para obtener solicitudes
app.get("/api/solicitudes", async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request().query("SELECT * FROM SolicitudesVisita ORDER BY fecha_visita DESC");
    console.log(`📦 ${result.recordset.length} solicitudes encontradas`);
    res.status(200).json(result.recordset);
  } catch (error) {
    console.error("❌ Error al obtener solicitudes:", error);
    res.status(500).json({
      message: "Error al obtener las solicitudes.",
      error: error.message
    });
  }
});

// 🚀 Iniciar servidor
app.listen(PORT, async () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📄 Páginas disponibles:`);
  console.log(`   http://localhost:${PORT}/index.html`);
  console.log(`   http://localhost:${PORT}/solicitar-visita.html`);
  await conectarBD();
});
