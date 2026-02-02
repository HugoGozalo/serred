<?php
header("Content-Type: application/json");

// 📌 Configuración de la base de datos
$host = "localhost";
$user = "root";
$pass = ""; // En XAMPP por defecto está vacío
$db   = "serred_db";

// Conexión
$conn = new mysqli($host, $user, $pass, $db);

// Verificar conexión
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["mensaje" => "Error de conexión a la base de datos"]);
    exit;
}

// Leer datos JSON enviados desde JS
$data = json_decode(file_get_contents("php://input"), true);

$email = filter_var($data["email"] ?? "", FILTER_SANITIZE_EMAIL);
$edad  = intval($data["edad"] ?? 0);

if (!$email || !$edad) {
    http_response_code(400);
    echo json_encode(["mensaje" => "Datos inválidos"]);
    exit;
}

// Preparar consulta segura
$stmt = $conn->prepare("INSERT INTO usuarios (email, edad) VALUES (?, ?)");
$stmt->bind_param("si", $email, $edad);

if ($stmt->execute()) {
    echo json_encode(["mensaje" => "Datos guardados correctamente en la base de datos"]);
} else {
    http_response_code(500);
    echo json_encode(["mensaje" => "Error al guardar los datos"]);
}

$stmt->close();
$conn->close();
?>
