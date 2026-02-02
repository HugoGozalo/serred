// ===== EFECTO GIRAR TARJETAS =====
document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("click", () => {
        card.classList.toggle("flip");
    });

    card.addEventListener("mouseenter", () => {
        const audio = document.getElementById("audioHover");
        audio.src = card.dataset.audio;
        audio.play().catch(() => {}); // evita errores si el navegador bloquea autoplay
    });
});

// ===== POPUP FORMULARIO =====
const popup = document.getElementById("popup");
const form = document.getElementById("formulario");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const edad = document.getElementById("edad").value.trim();

    // Validación básica
    if (!email || !edad) {
        alert("Por favor completa todos los campos");
        return;
    }

    try {
        const respuesta = await fetch("guardar.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email: email, edad: edad })
        });

        if (!respuesta.ok) throw new Error("Error en la respuesta del servidor");

        const resultado = await respuesta.json();

        alert(resultado.mensaje || "Datos enviados correctamente");

        // Cerrar popup SIEMPRE que el servidor responda
        popup.style.display = "none";
        form.reset();

    } catch (error) {
        console.error("Error:", error);
        alert("No se pudieron guardar los datos. Revisa que Apache y MySQL estén encendidos.");
    }
});
// Botón cerrar manual
const cerrarBtn = document.getElementById("cerrarPopup");

cerrarBtn.addEventListener("click", () => {
    popup.style.display = "none";
});
