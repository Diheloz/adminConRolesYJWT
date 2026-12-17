/*
    * Cuando se trabaja con "modulos", import o export deben ir antes que cualquier codigo, y TODOS los scripts deben ser type="module" en el archivo .html.
    * Primero va el import, despues el export.
    * Lo variables importadas son referencias vivas, no copias
*/
import {token, directory, usersTable, usersEdit, tableTitle, containerBtnCrear, containerBtnMostrarReporte, alertBox, containerBtnCrearUser, formCreate, formUser, reportTable, reportTableButton, formProfesor} from "./commons.js";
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
        formUser.classList.add("hidden");
        usersEdit.classList.add("hidden");
      }
    }    
  }); 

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
});