const formulaire = document.querySelector("form")
const champ = document.getElementById("question")
const bouton = document.getElementById("envoyer-question")
const zoneA = document.getElementById("reponse-A")
const zoneB = document.getElementById("reponse-B")
const statut = document.getElementById("statut")
const resultats = document.getElementById("resultats")
const sources = document.getElementById("sources")
const suggestions = document.getElementById("suggestions")

for (const pastille of document.querySelectorAll(".suggestion")) {
    pastille.addEventListener("click", () => {
        champ.value = pastille.textContent
        champ.focus()
    })
}

document.getElementById("nouvelle-conv").addEventListener("click", () => location.reload())

formulaire.addEventListener("submit", async (event) => {

    event.preventDefault()

    bouton.disabled = true
    resultats.classList.add("hidden")
    suggestions.classList.add("hidden")
    statut.textContent = "Génération en cours..."
    statut.classList.remove("hidden")

    try {
        const reponse = await fetch("/api/question", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question: champ.value }),
            signal: AbortSignal.timeout(30000)
        })

        const donnees = await reponse.json()

        if (reponse.ok) {
            zoneA.textContent = donnees.reponseA
            zoneB.textContent = donnees.reponseB

            sources.innerHTML = ""
            for (const p of donnees.passages) {
                const li = document.createElement("li")
                li.textContent = `- ${p.titre} - (${p.id}) - score : ${(p.score * 100).toFixed(2)}%`
                sources.appendChild(li)
            }

            statut.classList.add("hidden")
            resultats.classList.remove("hidden")
        } else {
            statut.textContent = donnees.erreur
        }

    } catch (erreur) {
        statut.textContent = "Erreur de communication avec le serveur ou traitement trop long. Veuillez réessayer."

    } finally {
        bouton.disabled = false
    }
})