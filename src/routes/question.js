import express from "express"
import { repondre } from "../services/models.js"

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
        const reponse = await repondre(questionNettoyee)
        res.json({ reponse })
    } catch (erreur) {
        console.error(erreur)
        res.status(500).json({ erreur: "Erreur interne du serveur" })
    }
})

export default router