const formulaire = document.querySelector("form")
const champ = document.getElementById("question")
const bouton = document.getElementById("envoyer-question")
const zoneA = document.getElementById("reponse-A")
const zoneB = document.getElementById("reponse-B")
const reflexionA = document.getElementById("reflexion-A")
const reflexionB = document.getElementById("reflexion-B")
const reflexionABloc = document.getElementById("reflexion-A-bloc")
const reflexionBBloc = document.getElementById("reflexion-B-bloc")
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

function traiter(donnee) {
    if (donnee.type === "passages") {
        for (const p of donnee.passages) {
            const li = document.createElement("li")
            li.textContent = `- ${p.titre} - (${p.id}) - score : ${(p.score * 100).toFixed(2)}%`
            sources.appendChild(li)
        }
        return
    }

    if (donnee.type === "delta") {
        const estA = donnee.slot === "A"
        const bloc = estA ? reflexionABloc : reflexionBBloc

        if (donnee.champ === "reflexion") {
            bloc.classList.remove("hidden")
            bloc.open = true
            const zone = estA ? reflexionA : reflexionB
            zone.textContent += donnee.texte
        } else {
            bloc.open = false
            const zone = estA ? zoneA : zoneB
            zone.textContent += donnee.texte
        }
        return
    }

    if (donnee.type === "erreur") {
        statut.textContent = donnee.message
        statut.classList.remove("hidden")
    }
}

formulaire.addEventListener("submit", async (event) => {

    event.preventDefault()

    bouton.disabled = true
    resultats.classList.add("hidden")
    suggestions.classList.add("hidden")
    statut.textContent = "Génération en cours..."
    statut.classList.remove("hidden")

    zoneA.textContent = ""
    zoneB.textContent = ""
    reflexionA.textContent = ""
    reflexionB.textContent = ""
    reflexionABloc.classList.add("hidden")
    reflexionBBloc.classList.add("hidden")
    sources.innerHTML = ""

    try {
        const reponse = await fetch("/api/question", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question: champ.value })
        })

        if (!reponse.ok) {
            const donnees = await reponse.json()
            statut.textContent = donnees.erreur
            return
        }

        statut.classList.add("hidden")
        resultats.classList.remove("hidden")

        const lecteur = reponse.body.getReader()
        const decodeur = new TextDecoder()
        let tampon = ""

        while (true) {
            const { value, done } = await lecteur.read()
            if (done) break

            tampon += decodeur.decode(value, { stream: true })
            const morceaux = tampon.split("\n\n")
            tampon = morceaux.pop()

            for (const morceau of morceaux) {
                if (morceau.startsWith("data: ")) {
                    traiter(JSON.parse(morceau.slice(6)))
                }
            }
        }

    } catch (erreur) {
        statut.textContent = "Erreur de communication avec le serveur ou traitement trop long. Veuillez réessayer."
        statut.classList.remove("hidden")

    } finally {
        bouton.disabled = false
    }
})