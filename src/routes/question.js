import express from "express"

const router = express.Router()

router.post("/", (req, res) => {

    const question = req.body?.question

    if (typeof question !== "string") {
        return res.status(400).json({ erreur: "La question doit être une chaîne de caractères" })
    }

    const questionNettoyee = question.trim()

    if (questionNettoyee === "" || questionNettoyee.length > 1000) {
        return res.status(400).json({ erreur: "La question ne peut pas être vide ni dépasser 1000 caractères" })
    }

    res.json({ question: questionNettoyee })
})

export default router