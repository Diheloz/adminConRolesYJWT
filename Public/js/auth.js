document.addEventListener("DOMContentLoaded",()=>{
  const loginForm = document.querySelector("#loginForm");
  const alertBox = document.querySelector(".alert");

  if (!loginForm) return;

  loginForm.addEventListener("submit", async(e)=>{
    e.preventDefault();

    // Limpia cualquier estado previo al enviar
    alertBox.textContent = "";
    alertBox.classList.remove("alert-danger", "alert-success");

    try {
      const formData = {
        email: loginForm.email.value,
        password: loginForm.password.value,
        rol: loginForm.rol.value
      };

      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(formData),
      });

      
      const data = await res.json();

      //Primero verifica si la sesión expiró o el token no es válido (error 401)
      if (data.status === 401) {
        alertBox.classList.add("alert-danger");
        alertBox.textContent = data.message;
        // Oculta después de 3 segundos SIN destruir el elemento
        setTimeout(() => {
          alertBox.textContent = "";
          alertBox.classList.remove("alert-danger");
        }, 3000);       
        return;
      }

      if (data.success) {
        alertBox.classList.add("alert-success");
        alertBox.textContent = data.message;
        //localStorage stores user data to be used in .js files
        localStorage.setItem("token", data.token);

        setTimeout(() => {
          window.location.href = "/dashboard.html";
        }, 1000);
      } else {
        alertBox.classList.add("alert-danger");
        alertBox.textContent = data.message;

        setTimeout(() => {
          alertBox.textContent = "";
          alertBox.classList.remove("alert-danger");
        }, 3000);
      }
    } catch (error) {
      console.log('Error: ' + error.message);
    }
  });
});