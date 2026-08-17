const cardSucces = document.querySelector("#card-succes");
const fermerCard = document.querySelector("#fermer-card");
const formulaire = document.querySelector("#contact-form");
const nom = document.querySelector("#nom");
const prenom = document.querySelector("#prenom");
const telephone = document.querySelector("#telephone");
const email = document.querySelector("#email");
const message = document.querySelector("#message");

formulaire.addEventListener("submit", function(event) {
    event.preventDefault();
const templateParams = {
    nom: nom.value,
    prenom: prenom.value,
    telephone: telephone.value,
    email: email.value,
    message: message.value
};

emailjs.send("service_ups29wf", "template_n3y14gn", templateParams)
    .then(function(response) {
        console.log("Email envoyé avec succès !");
        console.log(response);
       cardSucces.classList.remove("hidden");

        formulaire.reset();
    })
    .catch(function(error) {
        console.log("Erreur lors de l'envoi :", error);
    });

});

fermerCard.addEventListener("click", function(){
    cardSucces.classList.add("hidden");
});