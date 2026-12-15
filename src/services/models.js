import "dotenv/config"
import OpenAI from "openai"
import { readFileSync } from "node:fs"
import { promptA, promptB } from "../prompts.js"

const client = new OpenAI({ timeout: 30000, maxRetries: 0 })

const contenu = readFileSync(new URL("../../data/corpus.json", import.meta.url), "utf-8")
const corpus = JSON.parse(contenu)

const passages = corpus.filter(p => p.id === "AUTH-01" || p.id === "AUTH-02")

export async function repondre(question) {

    const textePassages = passages
        .map(p => `[${p.id}] ${p.titre} : ${p.texte}`)
        .join("\n")

    const resultat = await client.responses.create({
        model: process.env.OPENAI_MODEL,
        input: `${promptB}\n\nPassages :\n${textePassages}\n\nQuestion : ${question}`
    })

    return resultat.output_text
}