const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public")); //archivos estaticos que leerá node

// Ruta GET /
app.get("/", (req, res) => {
  let mensajes = [];
  try {
    const data = fs.readFileSync("mensajes.json", "utf-8");
    mensajes = JSON.parse(data);
  } catch (error) {
    console.error(error);
  }

  let listaMensajes = "";
  if (mensajes.length === 0) {
    listaMensajes = `<p class="vacio">Aún no hay mensajes :c </p>`;
  } else {
    mensajes.forEach(msg => {
      listaMensajes += `
        <div class="mensaje">
          <div class="usuario">${msg.usuario}</div>
          <div>${msg.mensaje}</div>
        </div>
      `;
    });
  }

  // Leer HTML base
  let html = fs.readFileSync("./views/index.html", "utf-8");

  // Inyectar mensajes
  html = html.replace('<div id="mensajes">', `<div id="mensajes">${listaMensajes}`);

  res.send(html);
});

// POST /nuevo-mensaje
app.post("/nuevo-mensaje", (req, res) => {
  const nuevoMensaje = { usuario: req.body.usuario, mensaje: req.body.mensaje };

  let mensajes = [];
  try {
    const data = fs.readFileSync("mensajes.json", "utf-8");
    mensajes = JSON.parse(data);
  } catch (error) {}

  mensajes.push(nuevoMensaje);
  fs.writeFileSync("mensajes.json", JSON.stringify(mensajes, null, 2));

  res.redirect("/");
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));