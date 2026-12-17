<?php

require_once __DIR__ . "/../Model/User.php";
require_once __DIR__ . "/../vendor/autoload.php";
require_once __DIR__. "/../config.php";

use Firebase\JWT\JWT;

class AuthController{

    public function login(){

        $data = json_decode(file_get_contents("php://input"),true);          
        
        if(!isset($data['email']) || !isset($data['password']) || !isset($data['rol'])){
            http_response_code(400);
            echo json_encode(["error" => "Faltan parametros"]);
            return;
        }

        //Arreglo con roles de usuario permitidos
        $rolesPermitidos = ["admin", "user", "profesor", "estudiante"];

        //Sanitizacion de data recibida
        $data['email'] = filter_var($data['email'], FILTER_SANITIZE_EMAIL);                 
        htmlspecialchars($data['password'], ENT_QUOTES, 'UTF-8');
        $rolSeleccionado = trim($data["rol"]);

        //Comparar la data recibida con los roles validos
        if (!in_array($rolSeleccionado, $rolesPermitidos)) {
            http_response_code(400);
            echo json_encode(["error" => "El rol seleccionado no existe"]);
            return;
        }

        $user = new User();        
        $user = $user->getByEmail($data['email']); 
        
        //Verificar si el usuario existe, la contraseña es correcta y el rol es valido de acuerdo a lo seleccionado en el formulario de logueo
        if(!$user || !password_verify($data['password'], $user['password']) || $user['tipo'] !== $rolSeleccionado){
            http_response_code(401);
            echo json_encode(["message" => "Credenciales o perfil invalido", "success"=>false]);
            return;
        }else{
            //Recolectar la informacion del usuario despues de loguearse para insertarla en el token
            $payload = [
                "id" =>$user["id"],
                "nombre" =>$user["nombre"],
                "apellido" =>$user["apellido"],
                "email" =>$user["email"],
                "tipo" =>$user["tipo"],
                "exp" => time() + JWT_EXP
            ];
            /*Se genera un token unico para el usuario logueado y se envia a la peticion http
                1.Convierte el payload a JSON
                2.Lo firma con mi clave secreta                
            */
            $token = JWT::encode($payload,JWT_SECRET,"HS256");
            http_response_code(200);            
            echo json_encode(["message" => "Login exitoso", "token" => $token, "success"=>true]);
        }
    }
}