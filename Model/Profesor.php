<?php

require_once __DIR__ . "/../Config/database.php";

class Profesor{

    public string $table = "profesores";
    public int $id;
    public string $nombre;
    public string $apellido;
    public string $email;      
    public string $password;     

    public function create(){
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO {$this->table} (nombre, apellido, email, password) VALUES (:nombre, :apellido, :email, :password)");
        $stmt->bindParam(":nombre", $this->nombre);
        $stmt->bindParam(":apellido", $this->apellido);
        $stmt->bindParam(":email", $this->email);
        $stmt->bindParam(":password", $this->password);
        
        return $stmt->execute();
    }  
}