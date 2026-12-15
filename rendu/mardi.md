# Jour 2

## Modèle utilisé

Utilisation d'Ollama en local avec le modèle qwen2.5:7b, (modele léger avec 7 milliards de paramètres) pour ne pas payer l'API OpenAI. Ollama est compatible avec le paquet openai, donc j'ai juste changé dans le .env :

```
OPENAI_BASE_URL=http://localhost:11434/v1
OPENAI_API_KEY=ollama
OPENAI_MODEL=qwen2.5:7b
```

Vérification de l'accès au modèle :

```bash
node scripts/controle-api.js
```

Le modèle répond « Bonjour ».

## Tests de la route POST /api/question

Serveur lancé avec `node src/server.js`.

Question avec seulement trois espaces, réponse 400 :

```bash
curl -i -X POST http://localhost:3000/api/question -H "Content-Type: application/json" -d '{"question":"   "}'
```

```
{"erreur":"La question ne peut pas être vide ni dépasser 1000 caractères"}
```

Un nombre à la place du texte, réponse 400 :

```bash
curl -i -X POST http://localhost:3000/api/question -H "Content-Type: application/json" -d '{"question":42}'
```

```
{"erreur":"La question doit être une chaîne de caractères"}
```

Question valide avec des espaces autour, réponse 200, les espaces sont retirés :

```bash
curl -i -X POST http://localhost:3000/api/question -H "Content-Type: application/json" -d '{"question":"  Mon lien ne marche plus  "}'
```

```
{"question":"Mon lien ne marche plus"}
```