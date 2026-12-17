<?php

require_once __DIR__ . "/../Config/database.php";

class Curso{

    public string $table = "cursos";   
    public string $nombre;
    

    public function create(){
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO {$this->table} (nombre) VALUES (:nombre)");
        $stmt->bindParam(":nombre", $this->nombre);       
        
        return $stmt->execute();
    }  
}