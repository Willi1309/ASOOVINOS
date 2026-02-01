"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");
const dbName = "asoovinos.db";
const userDataPath = app.getPath("userData");
const dbPath = path.join(userDataPath, dbName);
const initialDbPath = app.isPackaged ? path.join(process.resourcesPath, "db", dbName) : path.join(__dirname, "..", "db", dbName);
if (!fs.existsSync(dbPath)) {
  try {
    console.log("Copiando base de datos inicial a:", dbPath);
    if (!fs.existsSync(userDataPath)) {
      fs.mkdirSync(userDataPath, { recursive: true });
    }
    fs.copyFileSync(initialDbPath, dbPath);
  } catch (err) {
    console.error("Error crítico al copiar la base de datos:", err);
  }
}
let db;
try {
  console.log("Conectando a:", dbPath);
  db = new Database(dbPath, { verbose: console.log });
  db.pragma("journal_mode = WAL");
  console.log("Base de datos lista para lectura/escritura");
} catch (err) {
  console.error("Error al conectar:", err.message);
}
process.env.APP_ROOT = path.join(__dirname, "..");
const VITE_DEV_SERVER_URL = process.env["VITE_DEV_SERVER_URL"];
const MAIN_DIST = path.join(process.env.APP_ROOT, "dist-electron");
const RENDERER_DIST = app.isPackaged ? path.join(app.getAppPath(), "dist") : path.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, "public") : RENDERER_DIST;
let win;
function createWindow() {
  win = new BrowserWindow({
    minWidth: 1600,
    minHeight: 900,
    icon: path.join(process.env.VITE_PUBLIC, "favicon-256x256.png"),
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  win.webContents.on("did-finish-load", () => {
    win == null ? void 0 : win.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  });
  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL);
  } else {
    const indexHtml = path.join(app.getAppPath(), "dist", "index.html");
    win.loadFile(indexHtml);
  }
}
const styles = `
	<style>
		:root{ 
			--color-003b14: #003b14; 
			--color-e8f7e8: #e8f7e8 
		}
		body{ 
			font-family: "Montserrat", Arial, Helvetica, sans-serif; 
			color: #111;
		}
		.title-box{ 
			width: 100%; 
			display: flex; 
			justify-content: center; 
			align-items: center; 
		}
		.list-title{ 
			font-size: 32px; 
			margin: 0 
		}
		.list-table{ 
			width: 95%; 
			margin: 32px 0 0 0; 
			font-size: 12px; 
			border-collapse: collapse 
		}
		.list-table th, .list-table td { 
			border: 1px solid var(--color-003b14); 
			padding: 6px 8px; 
			text-align: left 
		}
		.list-table thead th { 
			background: var(--color-e8f7e8); 
			font-weight: 700 
		}
		.list-table tbody tr:nth-of-type(even) { 
			background-color: var(--color-e8f7e8) 
		}
		.small { 
			font-size: 11px; 
			color: #555 
		}
		@media print { 
			-webkit-print-color-adjust: exact 
		}
	</style>
`;
function emitirPdfParticipantes(lista) {
  const listItems = lista.map((animal, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${animal.numero_inscripcion}</td>
            <td>${animal.expositor}</td>
            <td>${animal.criador}</td>
            <td>${animal.categoria}</td>
            <td>${animal.especie}</td>
            <td>${animal.sexo}</td>
            <td>${animal.raza}</td>
            <td>${animal.tatuaje}</td>
            <td>${animal.arete}</td>
            <td>${animal.fecha_nacimiento}</td>
        </tr>
  	`).join("");
  return `
		<!DOCTYPE html>
			<html>
				<head>
					${styles}
				</head>
				<body>
					<div class='title-box'>
						<h1 class='list-title'>Catalogo de Animales Participantes</h1>
					</div>
					<table class='list-table'>
						<thead class='list-head'>
							<tr>
								<th>Indice</th>
								<th>Numero de Inscripcion</th>
								<th>Expositor</th>
								<th>Criador</th>
								<th>Categoria</th>
								<th>Especie</th>
								<th>Sexo</th>
								<th>Raza</th>
								<th>Tatuaje</th>
								<th>Arete</th>
								<th>Fecha de Nacimiento</th>
							</tr>
						</thead>
						<tbody class='list-table-body'>
							${listItems}
						</tbody>
					</table>
				</body>
			</html>
	`;
}
function emitirPdfDescalificados(lista) {
  const listItems = lista.map((animal, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${animal.numero_inscripcion}</td>
            <td>${animal.expositor}</td>
            <td>${animal.criador}</td>
            <td>${animal.especie}</td>
            <td>${animal.sexo}</td>
            <td>${animal.raza}</td>
            <td>${animal.tatuaje}</td>
            <td>${animal.arete}</td>
			<td>${animal.motivo_descalificacion}</td>
        </tr>
  	`).join("");
  return `
		<!DOCTYPE html>
			<html>
				<head>
					${styles}
				</head>
				<body>
					<div class='title-box'>
						<h1 class='list-title'>Catalogo de Animales Descalificados</h1>
					</div>
					<table class='list-table'>
						<thead class='list-head'>
							<tr>
								<th>Indice</th>
								<th>Numero de Inscripcion</th>
								<th>Expositor</th>
								<th>Criador</th>
								<th>Especie</th>
								<th>Sexo</th>
								<th>Raza</th>
								<th>Tatuaje</th>
								<th>Arete</th>
								<th>Motivo de Descalificacion</th>
							</tr>
						</thead>
						<tbody class='list-table-body'>
							${listItems}
						</tbody>
					</table>
				</body>
			</html>
	`;
}
ipcMain.handle("generar-pdf", async (_, lista, descalificados) => {
  let pdfWindow = null;
  try {
    pdfWindow = new BrowserWindow({
      show: false,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true
      }
    });
    let pdfcontent = null;
    descalificados ? pdfcontent = emitirPdfDescalificados(lista) : pdfcontent = emitirPdfParticipantes(lista);
    await new Promise((resolve, reject) => {
      pdfWindow.webContents.once("did-finish-load", resolve);
      pdfWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(pdfcontent)}`).catch(reject);
    });
    const pdfBuffer = await pdfWindow.webContents.printToPDF({
      marginsType: 0,
      pageSize: "A4",
      printBackground: true,
      landscape: false
    });
    const { filePath } = await dialog.showSaveDialog(null, {
      title: `Catalogo de Animales ${descalificados ? "Descalificados" : "Participantes"}`,
      defaultPath: path.join(app.getPath("downloads"), `CatalogoAnimales${descalificados ? "Descalificados" : "Participantes"}.pdf`),
      filters: [{
        name: "PDF",
        extensions: ["pdf"]
      }]
    });
    if (filePath) {
      fs.writeFileSync(filePath, pdfBuffer);
      return {
        success: true,
        path: filePath
      };
    } else {
      return {
        success: false,
        message: "Guardado cancelado por el usuario."
      };
    }
  } catch (error) {
    console.error("generar-pdf ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  } finally {
    if (pdfWindow) {
      pdfWindow.close();
      pdfWindow = null;
    }
  }
});
ipcMain.handle("registrar-raza", async (__, data) => {
  if (!data) {
    return {
      success: false,
      error: "Datos invalidos"
    };
  }
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "insert into razas (nombre, id_especie) values (?, ?)";
    const statement = db.prepare(query);
    console.log(data.especie);
    const result = statement.run(data.nombre, data.especie);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("registrar-raza ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("registrar-juez", async (__, data) => {
  if (!data) {
    return {
      success: false,
      error: "Datos invalidos"
    };
  }
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "insert into jueces (nombre, pais, especie, cedula) values (?,?,?,?)";
    const statement = db.prepare(query);
    const result = statement.run(data.nombre, data.pais, data.especie === "Caprinos" ? 1 : 2, data.cedula);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("registrar-juez ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("registrar-miembro", async (_, data) => {
  if (!data) {
    return {
      success: false,
      error: "Datos invalidos"
    };
  }
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = `insert into ${data.miembro === 1 ? "expositores" : "criadores"} (cedula, nombre, ubicacion, telefono, correo) values (?,?,?,?,?)`;
    const statement = db.prepare(query);
    const result = statement.run(data.cedula, data.nombre, data.ubicacion, data.telefono, data.correo);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("registrar-expositor ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-criadores", async () => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "select nombre from criadores";
    const statement = db.prepare(query);
    const result = statement.all();
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-criadores ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-expositores", async () => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "select nombre from expositores";
    const statement = db.prepare(query);
    const result = statement.all();
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-expositores ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-categorias", async () => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "select nombre_categoria from categorias";
    const statement = db.prepare(query);
    const result = statement.all();
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-categorias ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-razas", async () => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "select nombre, id_especie from razas";
    const statement = db.prepare(query);
    const result = statement.all();
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-razas ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("registrar-animal", async (_, data) => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    if (data.categoria === "Es menor") {
      return {
        success: false,
        error: "Es menor"
      };
    }
    const query = "insert into animales (expositor, criador, categoria, numero_inscripcion, especie, sexo, tatuaje, fecha_nacimiento, arete, raza) values (?,?,?,?,?,?,?,?,?,?)";
    const statement = db.prepare(query);
    const result = statement.run(data.expositor, data.criador, data.categoria, data.numero_inscripcion, data.especie, data.sexo, data.tatuaje, data.fecha_nacimiento, data.arete, data.raza);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("registrar-animal ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("registrar-inscripcion-caprino", async (_, data) => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "insert into planilla_inscripcion (expositor, fecha_inscripcion, numero_inscripcion) values (?,?,?)";
    const statement = db.prepare(query);
    const result = statement.run(data.expositor, data.fecha_inscripcion, data.numero_inscripcion);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("registrar-inscripcion-caprino ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-caprinos", async () => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "select numero_inscripcion, expositor, criador, categoria, sexo, raza, arete, tatuaje from animales where especie = ?";
    const statement = db.prepare(query);
    const result = statement.all("Caprino");
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-caprinos ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-ovinos", async () => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "select numero_inscripcion, expositor, criador, categoria, sexo, raza, arete, tatuaje from animales where especie = ?";
    const statement = db.prepare(query);
    const result = statement.all("Ovino");
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-ovinos ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("delete-animal", async (_, numero_inscripcion) => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "delete from animales where numero_inscripcion = ?";
    const statement = db.prepare(query);
    const result = statement.run(numero_inscripcion);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("delete-animal ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("registrar-animal-descalificado", async (_, data) => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "insert into animales_descalificados (expositor, criador, numero_inscripcion, especie, sexo, tatuaje, arete, raza, motivo_descalificacion) values (?,?,?,?,?,?,?,?,?)";
    const statement = db.prepare(query);
    const result = statement.run(data.expositor, data.criador, data.numero_inscripcion, data.especie, data.sexo, data.tatuaje, data.arete, data.raza, data.motivo_descalificacion);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("registrar-animal-descalificado ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-animales", async () => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "select expositor, criador, categoria, numero_inscripcion, especie, sexo, tatuaje, fecha_nacimiento, arete, raza from animales";
    const statement = db.prepare(query);
    const result = statement.all();
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-animales ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-descalificados", async () => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "select expositor, criador, numero_inscripcion, especie, sexo, tatuaje, arete, raza, motivo_descalificacion from animales_descalificados";
    const statement = db.prepare(query);
    const result = statement.all();
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-animales ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-jueces", async () => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "select nombre, pais, especie, cedula from jueces";
    const statement = db.prepare(query);
    const result = statement.all();
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-jueces ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-animales-juzgamiento-categoria", async (_, categoria, especie) => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const query = "select expositor, criador, numero_inscripcion, sexo, tatuaje, arete, raza from animales where categoria = ? and especie = ?";
    const statement = db.prepare(query);
    const result = statement.all(categoria, especie);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-animales-juzgamiento-categoria ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-animales-campeonato", async (_, campeonato, numeros_inscripcion, especie) => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const getCategoria = (campeonato2) => {
      if (campeonato2 === "Campeonato Menor") {
        return ["6 a 9 meses", "9 a 12 meses"];
      } else if (campeonato2 === "Campeonato Joven") {
        return ["12 a  18 meses", "18 a 24 meses"];
      } else if (campeonato2 === "Campeonato Adulto") {
        return ["24 a 36 meses", "Mayor de 36 meses"];
      }
    };
    const categoria = getCategoria(campeonato);
    const placeholders1 = numeros_inscripcion.map(() => "?").join(",");
    const placeholders2 = categoria.map(() => "?").join(",");
    const query = `select expositor, criador, numero_inscripcion, sexo, tatuaje, arete, raza from animales where numero_inscripcion in (${placeholders1}) and categoria in (${placeholders2}) and especie = ?`;
    const statement = db.prepare(query);
    const result = statement.all(numeros_inscripcion, categoria, especie);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-animales-juzgamiento-categoria ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-animales-raza", async (_, numeros_inscripcion, especie) => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const placeholders1 = numeros_inscripcion.map(() => "?").join(",");
    const query = `select expositor, criador, numero_inscripcion, sexo, tatuaje, arete, raza from animales where numero_inscripcion in (${placeholders1}) and especie = ?`;
    const statement = db.prepare(query);
    const result = statement.all(numeros_inscripcion, especie);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-animales-raza ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-animales-supremos", async (_, numeros_inscripcion) => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const placeholders1 = numeros_inscripcion.map(() => "?").join(",");
    const query = `select expositor, criador, numero_inscripcion, especie, sexo, tatuaje, fecha_nacimiento, arete, raza from animales where numero_inscripcion in (${placeholders1})`;
    const statement = db.prepare(query);
    const result = statement.all(numeros_inscripcion);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-animales-supremos ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
ipcMain.handle("get-miembro-ganador", async (_, nombre, especie) => {
  try {
    if (!db) {
      return {
        success: false,
        error: "Database not connected"
      };
    }
    const tablasPermitidas = ["expositores", "criadores"];
    if (!tablasPermitidas.includes(especie)) {
      throw new Error("Nombre de tabla no permitido");
    }
    const query = `select cedula, nombre, ubicacion, telefono, correo from ${especie} where nombre = ?`;
    const statement = db.prepare(query);
    const result = statement.all(nombre);
    return {
      success: true,
      result
    };
  } catch (error) {
    console.error("get-miembro-ganador ERROR: ", error);
    return {
      success: false,
      error: error.message
    };
  }
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
    win = null;
  }
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
app.on("before-quit", () => {
  try {
    db == null ? void 0 : db.close();
  } catch (e) {
    console.error("Error cerrando DB:", e);
  }
});
app.whenReady().then(createWindow);
exports.MAIN_DIST = MAIN_DIST;
exports.RENDERER_DIST = RENDERER_DIST;
exports.VITE_DEV_SERVER_URL = VITE_DEV_SERVER_URL;
