const formulaire = document.querySelector("#contact-form");

const boutton = formulaire.querySelector('button[type="submit"]');

const nom = document.querySelector("#nom");
const prenom = document.querySelector("#prenom");
const telephone = document.querySelector("#telephone");
const email = document.querySelector("#email");
const message = document.querySelector("#message");

formulaire.addEventListener("submit", function(event) {
    event.preventDefault();
    boutton.disabled = true ;
    boutton.innerHTML = " ⌛ Envoi en cours... ";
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
 
        formulaire.reset();
       Toastify({
    text: "Message envoyé avec succès !",
    duration: 5000,
    gravity: "top",
    position: "right",
}).showToast();
})
    .catch(function(error) {
        console.log("Erreur lors de l'envoi :", error);
    })

    .finally(function(){
        boutton.disabled = false ;
        boutton.innerHTML = "Envoyer" ; 
    });

});

