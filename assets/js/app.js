document.addEventListener("DOMContentLoaded", () => {
  const btnScan = document.getElementById("btnScan");
  const btnReports = document.getElementById("btnReports");
  const btnFilter = document.getElementById("btnFilter");
  const btnAutoScan = document.getElementById("btnAutoScan");
  const btnStopAutoScan = document.getElementById("btnStopAutoScan");
  const consoleOutput = document.getElementById("consolaOutput");
  const filesTable = document.getElementById("filesTable").querySelector("tbody");

  let autoScanInterval = null;
  let countdownInterval = null;
  let archivosEliminados = [];
  let reportesExternos = [];

  /*------------------------------------------------ */
  //Evento para eliminar archivos peligrosos
  const btnDeleteDanger = document.getElementById("btnDeleteDanger");

  btnDeleteDanger.addEventListener("click", () => {
    document.querySelectorAll("#filesTable tbody tr.danger"). forEach(row => {
      const nombre = row.querySelector("td:nth-child(1)").textContent;
      archivosEliminados.push(nombre); // Guarda en la lista de eliminados
      row.remove(); // eliminar de la tabla 
      logToConsole(`---------------------------------`, "danger");
      logToConsole(` * Archivo eliminado: ${nombre}`, "danger");
    });
  });

  /*------------------------------------------------ */

  // Función para imprimir en consola simulada
  function logToConsole(message, type="info") {
    let color = type === "danger" ? "red" : "lime";
    consoleOutput.innerHTML += `<div style="color:${color}">${message}</div>`;
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
  }
  
  // --------------------------------------
  function solicitarUsuario(callback) {
    logToConsole("Ingrese el usuario que relizará el escaneo:");
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Usuario...";
    input.style = "background:#000;color:#0f0;border:1px solid #0ff;width:90%;padding:5px;font-family:monospace;";
    consoleOutput.appendChild(input);
    input.focus();

    input.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        const usuario = input.value.trim();
        if(usuario !== ""){
          consoleOutput.removeChild(input); // quita el input de la consola
          logToConsole(`Usuario detectado: ${usuario}`);
          callback(usuario); // continuar con el escaneo
        }
      }
    });
  }
  // --------------------------------------
  // Evento Escanear
  function ejecutarEscaneo(usuario) {
    logToConsole("Iniciando escaneo de archivos...");

    //Simulación de archivos
    fetch("backend/scan.php", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded"},
      body: "usuario=" + encodeURIComponent(usuario)
      })
    .then(Response => Response.json())
    .then(data => {
      if (!data.archivos || !Array.isArray(data.archivos)){
        logToConsole("Respuesta inesperada del backend", "danger");
        console.log(data);
        return;
      }

    filesTable.innerHTML = ""; // limpiar tabla
    data.archivos.forEach(file => {
      let row = document.createElement("tr");
      row.className = file.estado === "peligroso" ? "danger" : "safe";
      row.innerHTML = `
        <td>${file.nombre}</td>
        <td>${file.tamaño}</td>
        <td>${file.fecha}</td>
        <td>${file.estado}</td>
        `;
        filesTable.appendChild(row);
        logToConsole(`Detectado: ${file.nombre} (${file.estado})`, file.estado === "peligroso" ? "danger" : "info");
    });
    logToConsole(`Escaneo #${data.escaneo_id} realizado por ${data.usuario} con ${data.cantidad} archivos`);
  })
  .catch(error => {
    logToConsole("Error en el escaneo: " + error, "danger");
  });
 }

// Evento  EScanear manual
btnScan.addEventListener("click", () => {
  solicitarUsuario((usuario) => {
    ejecutarEscaneo(usuario);
  });
});

// Evento Auto Escaneo cada 60s
btnAutoScan.addEventListener("click", () => {
  logToConsole("Advertencia: Se realizará un escaneo automático cada 60 segundos.");
  solicitarUsuario((usuario) => {
    logToConsole(`Usuario detectado: ${usuario}. Iniciando auto escaneo cada 60s...`);
    ejecutarEscaneo(usuario);

    let remaining = 60;  // Segundos para el escaneo 

    // Intervalo de escaneo cada 60s
    autoScanInterval = setInterval(() => {
      ejecutarEscaneo(usuario);
      remaining = 60; // reiniciar contador
    }, 60000);

    // Intervalo de contador cada 1s
    countdownInterval = setInterval(() => {
      remaining--;
      if (remaining > 0) {
        logToConsole(`Próximo escaneo en ${remaining}s`);
      }
    }, 1000)
  });
});

// Evento para Detener Auto Escaneo 
btnStopAutoScan.addEventListener("click", () => {
  if(autoScanInterval || countdownInterval){
    clearInterval(countdownInterval);
    clearInterval(autoScanInterval);
    autoScanInterval = null;
    countdownInterval = null;
    logToConsole("Escaneo automático detenido.");
  } else {
    logToConsole("No hay escaneo automático en ejecución.", "danger");
  }
});

  // Evento Ver Reportes
  btnReports.addEventListener("click", () => {
    logToConsole("Consultando reportes externos...");
    // Aquí se hará fetch a la API
  });

  // Evento Filtro
  btnFilter.addEventListener("click", () => {
    logToConsole("Aplicando filtro: solo archivos peligrosos");
    document.querySelectorAll("#filesTable tbody tr.safe").forEach(row => {
      row.style.display = "none";
    });

    // Mostrar en consola los peligrosos 
    document.querySelectorAll("#filesTable tbody tr.danger").forEach(row => {
      const nombre = row.querySelector("td:nth-child(1)").textContent;
      const estado = row.querySelector("td:nth-child(4)").textContent;
      logToConsole(`Peligroso: ${nombre} (${estado})`, "danger");
    });

    // Mostrar el boton de eliminar solo después del filtro
    document.getElementById("btnDeleteDanger").style.display = "inline-block"
  });

  /*-------------------------------------------------------- */
  /* Generar Reporte Reporte  */
  btnReports.addEventListener("click", () => {
    logToConsole("==================================");
    logToConsole("       INFORME DE ESCANEO         ");
    logToConsole("==================================");

   // resumen general con datos 
   const totalAnalizados = document.querySelectorAll("#filesTable tbody tr").length;
   const totalPeligrosos = document.querySelectorAll("#filesTable tbody tr.danger").length;

   logToConsole("==== Resumen ====");
   logToConsole("Fecha: " + new Date().toLocaleString());
   logToConsole("Archivos analizados: " + totalAnalizados);
   logToConsole("Archivos peligrosos detectados: " + totalPeligrosos);
   logToConsole("------------------------------------------------");

   // Archivos eliminados
   logToConsole("==== Archivos eliminados ====");
   if (archivosEliminados.length > 0) {
    archivosEliminados.forEach(nombre => {
      logToConsole(`${nombre}`, "danger");
    });
   } else {
    logToConsole("No se han eliminado archivos peligrosos.");
   }
   logToConsole("------------------------------------------------");

   // Reporte externos (API REST)
   logToConsole("==== Reporte Externos (API REST) ====");

   fetch("https://jsonplaceholder.typicode.com/posts?_limit=6")
   .then(Response => Response.json())
   .then(data => {
    reportesExternos = data;
    data.forEach((reporte, index) => {
      logToConsole(`---- REPORTE ${index+1} ----`);
      logToConsole(`Título: ${reporte.title}`);
      logToConsole(`Descripción: ${reporte.body}`);
      logToConsole("------------------------------------------------");

    });
   });
  });

  // Funcion para generar el texto
  function generarInformeTXT() {
    const totalAnalizados = document.querySelectorAll("#filesTable tbody tr").length;
    const totalPeligrosos = document.querySelectorAll("#filesTable tbody tr.danger").length;

    let contenido = "==== INFORME DE ESCANEO ====\n";
    contenido += "Fecha: " + new Date().toLocaleDateString() + "\n\n";
    contenido += "==== Resumen ====\n";
    contenido += "Archivos analizados: " + totalAnalizados + "\n";
    contenido += "Archivos peligrosos detectados: " + totalPeligrosos + "\n\n";

    contenido += "==== Archivos eliminados ====\n";
    if (archivosEliminados.length > 0) {
      archivosEliminados.forEach(nombre => {
        contenido += "" + nombre + "\n";
      });
    } else {
      contenido += "No se ha eliminado archivos peligrosos.\n";
    }
    contenido += "\n==== Reportes externos ====\n";
    if (reportesExternos.length > 0) {
      reportesExternos.forEach((r, i) => {
        contenido += "--- REPORTE " + (i+1) + "---\n";
        contenido += "Título: " + r.title + "\n";
        contenido += "Descripción: " + r.body + "\n\n";
      });
    }else {
      contenido += "No se han consultado reportes externos.\n";
    }
    return contenido;
  }

  // Evento para descargar el Archivo
  document.getElementById("btnDownloadReport").addEventListener("click", () => {
    const contenido = generarInformeTXT();
    const blob = new Blob([contenido], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "informe.txt";
    a.click();

    URL.revokeObjectURL(url);
  });
 }); 