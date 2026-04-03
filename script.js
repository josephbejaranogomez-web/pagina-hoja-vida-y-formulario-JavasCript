document.getElementById("miFormulario").addEventListener("submit", function(e){

    e.preventDefault();

    let inputs = document.querySelectorAll("input, select");
    let correo = document.querySelector('input[type="email"]').value;
    let password = document.querySelector('input[type="password"]').value;
    let checkbox = document.getElementById("terminos");

    
    for(let input of inputs){
        if(input.type !== "checkbox" && input.value.trim() === ""){
            alert("⚠️ Todos los campos deben estar llenos");
            return;
        }
    }

    
    if(!correo.includes("@") || !correo.includes(".")){
        alert("⚠️ Correo inválido");
        return;
    }

    if(password.length < 6){
        alert("⚠️ La contraseña debe tener al menos 6 caracteres");
        return;
    }

    if(!checkbox.checked){
        alert("⚠️ Debes aceptar los términos y condiciones");
        return;
    }

    alert("✅ Registro exitoso");

    document.getElementById("miFormulario").reset();
});