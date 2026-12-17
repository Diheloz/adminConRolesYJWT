<?php
header("Content-Type: application/json");

$path = parse_url($_SERVER["REQUEST_URI"], PHP_URL_PATH);
$path = trim(str_replace("/api/", "", $path), "/");
$method = $_SERVER["REQUEST_METHOD"];

switch ($path) {
    case 'auth':
        require __DIR__ . "/auth.php";
        break;
    case 'users':
        require __DIR__ . "/users.php";
        break;    
    case 'directory':
        require __DIR__ . "/directory.php";
        break;
    case 'delete':
        require __DIR__ . "/delete.php";
        break;
    case 'update':
        require __DIR__ . "/update.php";
        break;
    case 'create':
        require __DIR__ . "/create.php";
        break;
    case 'delete/directory':
        require __DIR__ . "/deleteDirectory.php";
        break;
    case 'create/directory':
        require __DIR__ . "/createDirectory.php";
        break;   
    case 'report/users':
        require __DIR__ . "/reportUsers.php";
        break;   
    case 'report/profesores':
        require __DIR__ . "/reportProfesores.php";
        break;   
    case 'report/cursos':
        require __DIR__ . "/reportCursos.php";
        break;   
    case 'update/directory':
        require __DIR__ . "/updateDirectory.php";
        break;   
    case 'create/usuario':
        require __DIR__ . "/createUsuario.php";
        break;   
    case 'create/profesor':
        require __DIR__ . "/createProfesor.php";
        break;   
    case 'create/curso':
        require __DIR__ . "/createCurso.php";
        break;   
    case 'update/usuario':
        require __DIR__ . "/updateUsuario.php";
        break;   

    default:
        http_response_code(404);
        echo json_encode(["error" => "Endpoint no encontrado"]);
}
