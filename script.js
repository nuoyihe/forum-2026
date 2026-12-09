const formulaire = document.getElementById("contactForm");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (nom.trim() === "" || email.trim() === "" || message.trim() === "") {

        document.getElementById("confirmation").textContent =
            "Veuillez remplir tous les champs.";

    } else {

        document.getElementById("confirmation").textContent =
            "Merci " + nom + " ! Votre formulaire est valide (mode démo).";

        formulaire.reset();
    }
});
