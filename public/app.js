const formulaire = document.querySelector("form")
const champ = document.getElementById("question")
const bouton = document.getElementById("envoyer-question")
const zoneReponse = document.getElementById("reponse")

formulaire.addEventListener("submit", async (event) => {

    event.preventDefault()

    bouton.disabled = true
    zoneReponse.textContent = "En cours de traitement..."

    try {
        const reponse = await fetch("/api/question", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question: champ.value }),
            signal: AbortSignal.timeout(30000)
        })

        const donnees = await reponse.json()

        if (reponse.ok) {
            zoneReponse.textContent = donnees.reponse
        } else {
            zoneReponse.textContent = donnees.erreur
        }

    } catch (erreur) {
        zoneReponse.textContent = "Erreur de communication avec le serveur ou traitement trop long. Veuillez réessayer."

    } finally {
        bouton.disabled = false
    }
})