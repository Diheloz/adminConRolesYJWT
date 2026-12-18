/*
    * Cuando se trabaja con "modulos", import o export deben ir antes que cualquier codigo, y TODOS los scripts deben ser type="module" en el archivo .html.
    * Primero va el import, despues el export.
    * Lo variables importadas son referencias vivas, no copias
*/
import {token, directory, usersTable, containerAbrirCurso, usersEdit, tableTitle, containerBtnCrear, formCurso, containerBtnMostrarReporte, alertBox, containerBtnCrearUser, formCreate, formUser, reportTable, reportTableButton, formProfesor} from "./commons.js";
import {initCommonsDOM, containerBtnGraphic, canva} from "./commons.js";

//Si el token no existe(usuario no logueado), se bloquea el ingreso al dashboard
if(!token){
    window.location.href = "/index.html";
}

document.addEventListener("DOMContentLoaded",()=>{

  const divSubmenu = document.querySelector(".submenu-master");

  /*Se llama la funcion importada cuando el DOM ya se ha inicializado(controla el momento en que esas variables importadas dentro de la funcion
    se inicializan), al ser llamada la funcion se inicializan las variables importadas*/     
    initCommonsDOM();  
  
  //Despliegue de formulario de crear profesor al dar click en modulo Admin/Crear profesor
  divSubmenu.addEventListener("click", (e)=>{

    const formProfesor = document.querySelector(".form-create-profesor");

    if(e.target.closest(".crear-profesor")){     
      if(formProfesor.classList.contains("hidden")){      
        formProfesor.classList.remove("hidden");
        directory.classList.add("hidden");
        tableTitle.classList.add("hidden");
        containerBtnMostrarReporte.classList.add("hidden");
        containerBtnCrearUser.classList.add("hidden");
        reportTable.classList.add("hidden");
        reportTableButton.classList.add("hidden");
        canva.classList.add("hidden");
        usersTable.classList.add("hidden");
        containerBtnCrear.classList.add("hidden");
        formCreate.classList.add("hidden");
        formCurso.classList.add("hidden");
        formUser.classList.add("hidden");
        usersEdit.classList.add("hidden");
      }
    }    
  }); 

  //Envia la data del formulario del profesor que se va a crear al backend 
  formProfesor.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      if (e.target.matches(".form-profesor")) {
        const formulario = document.querySelector(".form-profesor");
        const formData = new FormData(formulario);

        const response = await fetch("/api/create/profesor", {
          headers: { Authorization: `Bearer ${token}` },
          method: "POST",
          body: formData,
        });

        //Primero verifica si la sesión expiró o el token no es válido (error 401)
        if (response.status === 401) {
          localStorage.removeItem("token"); // Limpia el token vencido
          alert("Tu sesión ha expirado. Por favor, inicia sesión de nuevo.");
          window.location.href = "index.html"; // Redirige a la pantalla de login
          return; // Detiene la ejecución para no seguir leyendo el código
        }

        const result = await response.json();

        if (response.ok && result.success) {
          alertBox.classList.add("alert-success");
          alertBox.textContent = result.message;
          setTimeout(() => {
            window.location.href = "dashboard.html";
          }, 1000);
        } else {
          alertBox.classList.remove("alert-success");
          alertBox.classList.add("alert-danger");
          alertBox.textContent = result.message;
        }
      }
    } catch (error) {
      console.error("Error:", error);
      alertBox.classList.remove("alert-success");
      alertBox.classList.add("alert-danger");
      alertBox.textContent = "Error de conexión con el servidor.";
    }
  });

  //Despliegue de formulario de crear curso al dar click en modulo Admin/Crear curso
  divSubmenu.addEventListener("click", (e)=>{

    const formCurso = document.querySelector(".form-create-curso");

    if(e.target.closest(".crear-curso")){     
      if(formCurso.classList.contains("hidden")){      
        formCurso.classList.remove("hidden");
        directory.classList.add("hidden");
        tableTitle.classList.add("hidden");
        containerBtnMostrarReporte.classList.add("hidden");
        containerBtnCrearUser.classList.add("hidden");
        reportTable.classList.add("hidden");
        reportTableButton.classList.add("hidden");
        canva.classList.add("hidden");
        usersTable.classList.add("hidden");
        containerBtnCrear.classList.add("hidden");
        formCreate.classList.add("hidden");
        formUser.classList.add("hidden");
        formProfesor.classList.add("hidden");
        usersEdit.classList.add("hidden");
      }
    }    
  }); 

  //Envia la data del formulario del curso que se va a crear al backend 
  formCurso.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      if (e.target.matches(".form-curso")) {
        const formulario = document.querySelector(".form-curso");
        const formData = new FormData(formulario);

        const response = await fetch("/api/create/curso", {
          headers: { Authorization: `Bearer ${token}` },
          method: "POST",
          body: formData,
        });

        //Primero verifica si la sesión expiró o el token no es válido (error 401)
        if (response.status === 401) {
          localStorage.removeItem("token"); // Limpia el token vencido
          alert("Tu sesión ha expirado. Por favor, inicia sesión de nuevo.");
          window.location.href = "index.html"; // Redirige a la pantalla de login
          return; // Detiene la ejecución para no seguir leyendo el código
        }

        const result = await response.json();

        if (response.ok && result.success) {
          alertBox.classList.add("alert-success");
          alertBox.textContent = result.message;
          setTimeout(() => {
            window.location.href = "dashboard.html";
          }, 1000);
        } else {
          alertBox.classList.remove("alert-success");
          alertBox.classList.add("alert-danger");
          alertBox.textContent = result.message;
        }
      }
    } catch (error) {
      console.error("Error:", error);
      alertBox.classList.remove("alert-success");
      alertBox.classList.add("alert-danger");
      alertBox.textContent = "Error de conexión con el servidor.";
    }
  });

  //Despliegue de formulario de abrir curso al dar click en modulo Admin/Abrir curso
  divSubmenu.addEventListener("click", async(e)=>{
    try {      
      if(e.target.closest(".abrir-curso")){
        if(containerAbrirCurso.classList.contains("hidden")){
          containerAbrirCurso.classList.remove("hidden");
          directory.classList.add("hidden");
          tableTitle.classList.add("hidden");
          containerBtnMostrarReporte.classList.add("hidden");
          containerBtnCrearUser.classList.add("hidden");
          reportTable.classList.add("hidden");
          reportTableButton.classList.add("hidden");
          canva.classList.add("hidden");
          usersTable.classList.add("hidden");
          containerBtnCrear.classList.add("hidden");
          formCreate.classList.add("hidden");
          formUser.classList.add("hidden");
          formProfesor.classList.add("hidden");
          usersEdit.classList.add("hidden");
        }
  
        const selectProfesor = document.getElementById("select-profesor");
        const selectCurso = document.getElementById("select-curso");  
        const containerAlumnos = document.querySelector(".container-alumnos");  

        const [resProfesores, resCursos, resAlumnos] = await Promise.all([
          
          fetch("/api/report/profesores", {headers: {"Authorization": `Bearer ${token}`}}),
          fetch("/api/report/cursos", {headers: {"Authorization": `Bearer ${token}`}}),
          fetch("/api/users", {headers: {"Authorization": `Bearer ${token}`}})          
        ]);

        if(resProfesores.ok && resCursos.ok){

          const[profesores, cursos, alumnos] = await Promise.all([
            resProfesores.json(),
            resCursos.json(),
            resAlumnos.json()
          ]);
          
          if(profesores.success && cursos.success){

            profesores.users.forEach(profesor => {
                const option = document.createElement("option");
                option.value = profesor.id;
                option.textContent = `${profesor.nombre} ${profesor.apellido}`;
                selectProfesor.appendChild(option);
            });

            cursos.curso.forEach(curso => {
                const option = document.createElement("option");
                option.value = curso.id;
                option.textContent = `${curso.nombre}`;
                selectCurso.appendChild(option);
            });
            
            containerAlumnos.innerHTML = "";           
            alumnos.forEach(alumno => {
                const label = document.createElement("label");    
                const div = document.createElement("div");   
                div.classList.add("alumno-item");         
                label.innerHTML = `
                <input type="checkbox" name="alumnos" value="${alumno.id}">
                ${alumno.nombre}`;   
                div.appendChild(label);             
                containerAlumnos.appendChild(div);
            });
          }
        }
      }
    } catch (error) {
      console.error("Error:", error);
      alertBox.classList.remove("alert-success");
      alertBox.classList.add("alert-danger");
      alertBox.textContent = "Error de conexión con el servidor.";
    }
  });
});