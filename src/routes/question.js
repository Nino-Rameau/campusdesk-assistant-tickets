import express from "express"
import { repondre } from "../services/models.js"
import { promptA, promptB } from "../prompts.js"
import { rechercher } from "../services/recherche.js"

const router = express.Router()

router.post("/", async (req, res) => {

    const question = req.body?.question

    if (typeof question !== "string") {
        return res.status(400).json({ erreur: "La question doit être une chaîne de caractères" })
    }

    const questionNettoyee = question.trim()

    if (questionNettoyee === "" || questionNettoyee.length > 1000) {
        return res.status(400).json({ erreur: "La question ne peut pas être vide ni dépasser 1000 caractères" })
    }

    try {
        const passages = await rechercher(questionNettoyee)

        res.setHeader("Content-Type", "text/event-stream")
        res.setHeader("Cache-Control", "no-cache")
        res.setHeader("Connection", "keep-alive")
        res.flushHeaders()

        const envoyer = (objet) => res.write(`data: ${JSON.stringify(objet)}\n\n`)

        envoyer({
            type: "passages",
            passages: passages.map(p => ({ id: p.id, titre: p.titre, texte: p.texte, score: p.score }))
        })

        await repondre(questionNettoyee, promptA, passages,
            (champ, texte) => envoyer({ type: "delta", slot: "A", champ, texte }))

        await repondre(questionNettoyee, promptB, passages,
            (champ, texte) => envoyer({ type: "delta", slot: "B", champ, texte }))

        envoyer({ type: "fin" })
        res.end()
    } catch (erreur) {
        console.error(erreur)
        if (res.headersSent) {
            res.write(`data: ${JSON.stringify({ type: "erreur", message: "Erreur interne du serveur" })}\n\n`)
            res.end()
        } else {
            res.status(500).json({ erreur: "Erreur interne du serveur" })
        }
    }
})

export default router