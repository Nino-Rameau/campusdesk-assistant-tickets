import "dotenv/config"
import OpenAI from "openai"

const client = new OpenAI({ timeout: 30000, maxRetries: 0 })

export async function repondre(question, prompt, passages) {

    const textePassages = passages
        .map(p => `[${p.id}] ${p.titre} : ${p.texte}`)
        .join("\n")

    const resultat = await client.responses.create({
        model: process.env.OPENAI_MODEL,
        input: `${prompt}\n\nPassages :\n${textePassages}\n\nQuestion : ${question}`
    })

    return resultat.output_text
}