import "dotenv/config"
import OpenAI from "openai"
import { readFileSync, writeFileSync } from "node:fs"

const client = new OpenAI({ timeout: 30000, maxRetries: 0 })

const corpus = JSON.parse(readFileSync(new URL("../data/corpus.json", import.meta.url), "utf-8"))

const index = []
for (const passage of corpus) {
    const resultat = await client.embeddings.create({
        model: process.env.OPENAI_EMBEDDING_MODEL,
        input: `${passage.titre} ${passage.texte}`
    })
    index.push({ id: passage.id, titre: passage.titre, texte: passage.texte, vecteur: resultat.data[0].embedding })
}

writeFileSync(
    new URL("../data/index.json", import.meta.url), 
    JSON.stringify({ model: process.env.OPENAI_EMBEDDING_MODEL, passages: index }, null, 2)
)