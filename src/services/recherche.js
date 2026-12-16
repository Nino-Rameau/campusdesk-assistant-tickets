import "dotenv/config"
import OpenAI from "openai"
import { readFileSync } from "node:fs"

const client = new OpenAI({ timeout: 30000, maxRetries: 0 })

const index = JSON.parse(readFileSync(new URL("../../data/index.json", import.meta.url), "utf-8"))

function cosinus(a, b) {
    let produit = 0
    let normeA = 0
    let normeB = 0
    for (let i = 0; i < a.length; i++) {
        produit += a[i] * b[i]
        normeA += a[i] * a[i]
        normeB += b[i] * b[i]
    }
    return produit / (Math.sqrt(normeA) * Math.sqrt(normeB))
}

export async function rechercher(question) {
    const resultat = await client.embeddings.create({
        model: process.env.OPENAI_EMBEDDING_MODEL,
        input: question
    })
    const vecteurQuestion = resultat.data[0].embedding

    const scores = index.passages.map(p => ({
        ...p,
        score: cosinus(vecteurQuestion, p.vecteur)
    }))

    return scores
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
}