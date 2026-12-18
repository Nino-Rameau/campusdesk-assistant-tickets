import "dotenv/config"
import OpenAI from "openai"

const client = new OpenAI({ timeout: 120000, maxRetries: 0 })

export async function repondre(question, prompt, passages, onDelta) {

    const textePassages = passages
        .map(p => `[${p.id}] ${p.titre} : ${p.texte}`)
        .join("\n")

    const flux = await client.responses.create({
        model: process.env.OPENAI_MODEL,
        stream: true,
        input: `${prompt}\n\nPassages :\n${textePassages}\n\nQuestion : ${question}`
    })

    for await (const evenement of flux) {
        if (evenement.type === "response.reasoning_summary_text.delta") {
            onDelta("reflexion", evenement.delta)
        } else if (evenement.type === "response.output_text.delta") {
            onDelta("reponse", evenement.delta)
        }
    }
}
