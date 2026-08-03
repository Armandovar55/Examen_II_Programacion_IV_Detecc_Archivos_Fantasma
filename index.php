<?php

?>

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Panel Archivos Fantasma</title>
  <link rel="stylesheet" href="assets/CSS/style.css">
</head>
<body>
  <header>
    <img src="assets/img/Ghost_logo.jpg" alt="Logo Archivos Fantasma" class="logo">
    <h1>Agencia de Archivos Fantasma</h1>
  </header>

  <nav>
    <button id="btnScan">Escanear</button>
    <button id="btnAutoScan">Auto Escaneo</button>
    <button id="btnStopAutoScan">Detener Auto Escaneo</button>
    <button id="btnReports">Ver Reportes</button>
    <button id="btnDownloadReport">Descargar Informe</button>
    <button id="btnFilter">Solo Peligrosos</button>
    <button id="btnDeleteDanger">Eliminar peligrosos</button>
  </nav>

  <main>
    <div class="main-container">
    <section id="tableSection">
      <h2>Archivos Detectados</h2>
      <div class="table-container">
      <table id="filesTable">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Tamaño</th>
            <th>Fecha</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          
        </tbody>
      </table>
      </div>
    </section>
    
    <section id="consolaSection">
      <h2>Consola de Proceso</h2>
      <div id="consolaOutput" class="console"></div>
    </section>
    </div>

    
  </main>
  <script src="assets/js/app.js"></script>
  
  <footer>
      © 2026 Proyecto Archivos Fantasmas - Todos los derechos reservados
  </footer>
</body>
</html>