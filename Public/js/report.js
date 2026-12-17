/*
    * Cuando se trabaja con "modulos", import o export deben ir antes que cualquier codigo, y TODOS los scripts deben ser type="module" en el archivo .html.
    * Primero va el import, despues el export.
    * Lo variables importadas son referencias vivas, no copias
*/
import {token, directory, usersTable, usersEdit, tableTitle, containerBtnCrear, containerBtnCrearUser, formCreate, formUser, formProfesor, formCurso, BtnMostrarProfesores, BtnMostrarUsuarios, containerBtnMostrarReporte} from "./commons.js";
import {initCommonsDOM, containerBtnGraphic, canva} from "./commons.js";

//Si el token no existe(usuario no logueado), se bloquea el ingreso al dashboard
if(!token){
    window.location.href = "/index.html";
}

document.addEventListener("DOMContentLoaded", ()=>{


    const report = document.querySelector(".report");
    const reportTable = document.querySelector(".report-table");  
    

    /*Se llama la funcion importada cuando el DOM ya se ha inicializado(controla el momento en que esas variables importadas dentro de la funcion
    se inicializan), al ser llamada la funcion se inicializan las variables importadas*/     
    initCommonsDOM();        

    //Lista la data al dar click en el modulo reportes
    report.addEventListener("click", ()=>{
        containerBtnMostrarReporte.classList.remove("hidden");
        tableTitle.classList.add("hidden");       
        containerBtnGraphic.classList.add("hidden");  
        BtnMostrarProfesores.classList.remove("hidden");        
        BtnMostrarUsuarios.classList.remove("hidden");      
        BtnMostrarUsuarios.textContent = "Ver listado de Usuarios";  
        BtnMostrarProfesores.textContent = "Ver listado de Profesores";  
        directory.classList.add("hidden");
        usersTable.classList.add("hidden");
        usersEdit.classList.add("hidden");       
        containerBtnCrearUser.classList.add("hidden");
        containerBtnCrear.classList.add("hidden");
        formCreate.classList.add("hidden");
        formUser.classList.add("hidden");
        formProfesor.classList.add("hidden");     
        formCurso.classList.add("hidden");     
        reportTable.classList.add("hidden");   
    //     if (e.target.closest(".report")) {
    //         if (reportTable.classList.contains("hidden")) {
    //             tableTitle.classList.remove("hidden");
    //             tableTitle.textContent="Reporte";  
    //             directory.classList.add("hidden");
    //             usersTable.classList.add("hidden");
    //             usersEdit.classList.add("hidden");     
    //             reportTable.classList.remove("hidden");
    //             containerBtnCrearUser.classList.add("hidden");                         
    //             containerBtnCrear.classList.add("hidden");
    //             formCreate.classList.add("hidden");
    //             formUser.classList.add("hidden");
    //             formProfesor.classList.add("hidden");
    //             containerBtnGraphic.classList.remove("hidden");
            
    //         }else{
    //             reportTable.classList.add("hidden");  
    //             tableTitle.classList.add("hidden"); 
    //             containerBtnGraphic.classList.add("hidden");                                             
    //             return;
    //         }
    //         const response = await fetch("/api/report",{
    //             headers: {"Authorization": `Bearer ${token}`}
    //         });

    //         if (response.ok) {
    //             const data = await response.json();
    //             if (data.success) {                    
    //             //     $("#report-table").DataTable({
    //             //        data: data.users,
    //             //        columns:[
    //             //            {data:"nombre"},
    //             //            {data:"apellido"},
    //             //            {data:"email"},
    //             //            {data:"tipo"}
    //             //        ]
    //             //    }); 
    //                 const table = document.querySelector(".report-info");
    //                 table.innerHTML = "";
    //                 const fragment = document.createDocumentFragment();
                    
    //                 data.users.forEach(user => {
    //                     const tr = document.createElement("tr");
    //                     tr.innerHTML =`
    //                         <td>${user.nombre}</td>
    //                         <td>${user.apellido}</td>
    //                         <td>${user.email}</td>
    //                         <td>${user.tipo}</td>
    //                     `;         
    //                     fragment.appendChild(tr);               
    //                 });   
    //                 table.appendChild(fragment);
    //             }                
    //         }
    //     }
    // });   

    // //Evento que detecta click de boton "ver grafico" y muestra el grafico de la data
    // containerBtnGraphic.addEventListener("click", async(e)=>{
    //     if (e.target.closest(".btn-graphic")) { 

    //         if (canva.classList.contains("hidden")) {
    //             canva.classList.remove("hidden");
    //         } else{
    //             canva.classList.add("hidden");                  
    //             return;
    //         } 

    //         const response = await fetch("/api/report",{
    //             headers: {"Authorization": `Bearer ${token}`}
    //         });

    //         if (response.ok) {
    //             const data = await response.json();                
    //             let labels = [];
    //             let conteo = {};
                
    //             for (let i = 0; i < data.users.length; i++) {
    //                 labels.push(data.users[i].tipo);              
    //             }    

    //             //Contar las veces que se repite un mismo valor 
    //             labels.forEach(el =>{
    //                 conteo[el] = (conteo[el] || 0) + 1;
    //             });     

    //             //Obtener los valores del objeto
    //             const claves = Object.values(conteo);
    //             const valores = Object.keys(conteo);
    //             const canvaBox = document.getElementById("usersChart");

    //             //Para mostrar graficos se utiliza la libreria chart js
    //             new Chart(canvaBox, {                      
    //                 type: 'pie',
    //                 data: {                        
    //                     labels: valores,
    //                     datasets: [
    //                         {
    //                             //label: "Grafico Directorio",
    //                             backgroundColor: ["#3e95cd", "#bfa", "#fda"],
    //                             borderColor: "#ddd",
    //                             //hoverBackgroundColor: "#dce",    
    //                             hoverOffset: 10,                                                                                                          
    //                             data: claves
    //                         }
    //                     ]
    //                 }
    //             });                                                                                
    //         }
    //     }
    // });
    });
    containerBtnMostrarReporte.addEventListener("click", async(e)=>{

        const thTipoUsuario = document.querySelector(".tipo");  
        if(e.target.closest(".btn-mostrar-usuarios")){     
            if (reportTable.classList.contains("hidden")) {
                tableTitle.classList.remove("hidden");
                tableTitle.textContent="Reporte"; 
                BtnMostrarUsuarios.textContent = "Ocultar listado de Usuarios"; 
                BtnMostrarProfesores.classList.add("hidden");   
                directory.classList.add("hidden");
                usersTable.classList.add("hidden");
                usersEdit.classList.add("hidden");     
                reportTable.classList.remove("hidden");
                containerBtnCrearUser.classList.add("hidden");                         
                containerBtnCrear.classList.add("hidden");
                formCreate.classList.add("hidden");
                formUser.classList.add("hidden");
                formProfesor.classList.add("hidden");
                formCurso.classList.add("hidden");
                //containerBtnGraphic.classList.remove("hidden");
            
            }else{
                reportTable.classList.add("hidden");  
                tableTitle.classList.add("hidden"); 
                containerBtnGraphic.classList.add("hidden");  
                BtnMostrarUsuarios.textContent = "Ver listado de Usuarios";     
                BtnMostrarProfesores.classList.remove("hidden");                                        
                return;
            }
            const response = await fetch("/api/report/users",{
                headers: {"Authorization": `Bearer ${token}`}
            });

            if (response.ok) {
                const data = await response.json();
                if (data.success) {                    
                //     $("#report-table").DataTable({
                //        data: data.users,
                //        columns:[
                //            {data:"nombre"},
                //            {data:"apellido"},
                //            {data:"email"},
                //            {data:"tipo"}
                //        ]
                //    }); 
                    thTipoUsuario.classList.remove("hidden");
                    const table = document.querySelector(".report-info");
                    table.innerHTML = "";
                    const fragment = document.createDocumentFragment();
                    
                    data.users.forEach(user => {
                        const tr = document.createElement("tr");
                        tr.innerHTML =`
                            <td>${user.nombre}</td>
                            <td>${user.apellido}</td>
                            <td>${user.email}</td>
                            <td>${user.tipo}</td>
                        `;         
                        fragment.appendChild(tr);               
                    });   
                    table.appendChild(fragment);
                }                
            }
        }        
        if(e.target.closest(".btn-mostrar-profesores")){   
            
            if (reportTable.classList.contains("hidden")) {
                tableTitle.classList.remove("hidden");
                tableTitle.textContent="Reporte"; 
                BtnMostrarProfesores.textContent = "Ocultar listado de Profesores"; 
                BtnMostrarUsuarios.classList.add("hidden");
                directory.classList.add("hidden");
                usersTable.classList.add("hidden");
                usersEdit.classList.add("hidden");     
                reportTable.classList.remove("hidden");
                containerBtnCrearUser.classList.add("hidden");                         
                containerBtnCrear.classList.add("hidden");
                formCreate.classList.add("hidden");
                formUser.classList.add("hidden");
                formProfesor.classList.add("hidden");
                formCurso.classList.add("hidden");
                //containerBtnGraphic.classList.remove("hidden");
            
            }else{
                reportTable.classList.add("hidden");  
                tableTitle.classList.add("hidden"); 
                containerBtnGraphic.classList.add("hidden");  
                BtnMostrarProfesores.textContent = "Ver listado de Profesores";    
                BtnMostrarUsuarios.classList.remove("hidden");                                        
                return;
            }
            const response = await fetch("/api/report/profesores",{
                headers: {"Authorization": `Bearer ${token}`}
            });

            if (response.ok) {
                const data = await response.json();
                if (data.success) {                    
                //     $("#report-table").DataTable({
                //        data: data.users,
                //        columns:[
                //            {data:"nombre"},
                //            {data:"apellido"},
                //            {data:"email"},
                //            {data:"tipo"}
                //        ]
                //    }); 

                thTipoUsuario.classList.add("hidden");
                    const table = document.querySelector(".report-info");
                    table.innerHTML = "";
                    const fragment = document.createDocumentFragment();
                    
                    data.users.forEach(user => {
                        const tr = document.createElement("tr");
                        tr.innerHTML =`
                            <td>${user.nombre}</td>
                            <td>${user.apellido}</td>
                            <td>${user.email}</td>                            
                        `;         
                        fragment.appendChild(tr);               
                    });   
                    table.appendChild(fragment);
                }                
            }
        }        
    });
});