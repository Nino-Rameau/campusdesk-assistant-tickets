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

        const [reponseA, reponseB] = await Promise.all([
            repondre(questionNettoyee, promptA, passages),
            repondre(questionNettoyee, promptB, passages)
        ])
        res.json({ reponseA, reponseB, passages: passages.map(p => ({ id: p.id, titre: p.titre, texte: p.texte, score: p.score })) })
    } catch (erreur) {
        console.error(erreur)
        res.status(500).json({ erreur: "Erreur interne du serveur" })
    }
})

export default router