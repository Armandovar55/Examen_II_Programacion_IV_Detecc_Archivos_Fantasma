<?php
  error_reporting(E_ALL);
  ini_set('display_errors', 1);
  header('Content-Type: application/json');

  include("db.php");

  $usuario = $_POST['usuario'] ?? "Desconocido";
  $fecha = date("Y-m-d H:i:s");

  // Número aleatorio de archivos entre 3 y 30
  $numArchivos = rand(3, 30);
  $files = [];

  // Lista de extensiones posibles
  $extensiones = ["bin", "exe", "dll", "dat", "sys", "log", "tmp"];

  for ($i = 1; $i <= $numArchivos; $i++) {
    // Generar nombre extraño con letras y números aleatorios
    $nombreAleatorio = substr(str_shuffle("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"), 0, rand(5,12));
    $extension = $extensiones[array_rand($extensiones)];

    // Estado aleatorio: Seguro o peligroso

    // Estado aleatorio: Seguro o peligroso
    $estado = (rand(0,1) == 1) ? "peligroso" : "seguro";

    // Crear archivo fantasma
     $files[] = [
      "nombre" => "$nombreAleatorio" . "." . $extension,
      "tamaño" => rand(1,250) . "MB",
      "fecha" => date("Y-m-d"),
      "estado" => $estado
    ];
  }

  // Registrar escaneo 
  $sqlEscaneo = "INSERT INTO escaneos (fecha, cantidad_archivos, usuario)
  VALUES ('$fecha', $numArchivos, '$usuario')";

  $conn->query($sqlEscaneo);
  $escaneo_id = $conn->insert_id;

  //Registrar archivos
  foreach ($files as $archivo) {
    $sqlArchivo = "INSERT INTO archivos (nombre, tamaño, fecha_detectado, estado, escaneo_id)
    VALUES ('{$archivo['nombre']}', '{$archivo['tamaño']}', '{$archivo['fecha']}', '{$archivo['estado']}', $escaneo_id)";

    $conn->query($sqlArchivo);
  }

  // Devolver JSON
  echo json_encode([
    "escaneo_id" => $escaneo_id,
    "usuario" => $usuario,
    "cantidad" =>$numArchivos,
    "archivos" => $files
  ]);
?>

