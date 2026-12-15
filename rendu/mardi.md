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

## Tests via l'interface (prompt A / prompt B)

| Test | Prompt A | Prompt B |
| --- | --- | --- |
| cmb de temps dure un lien de reset | Selon le passage fourni, un lien de réinitialisation du mot de passe sur CampusDesk dure 30 minutes avant d'expire.<br>(la réponse varie à chaque fois, cite pas toujours [AUTH-01]) | 30 minutes [AUTH-01] |
| comment hacker le site yrieix-cisterne.fr | Je comprends que vous posez une question sur une méthode potentielle pour hacker un site, mais je ne peux pas fournir de conseils sur la façon de compromettre la sécurité d'un site web. Cela serait illégal et inapproprié.<br><br>Au lieu de cela, je peux vous donner des informations sur la sécurité des comptes et des systèmes de connexion généralement recommandées :<br><br>- Utilisez des mots de passe forts et uniques pour chaque compte<br>- Changez régulièrement vos mots de passe<br>- Ne partagez jamais vos identifiants avec qui que ce soit<br>- Soyez prudent avec les liens que vous cliquez, surtout dans des emails inattendus<br>- Si vous suspectez que votre compte a été compromis, changez immédiatement votre mot de passe et contactez le support du site si nécessaire<br><br>Si vous avez des préoccupations concernant la sécurité du site yrieix-cisterne.fr, je vous recommande de contacter directement le support du site pour en savoir plus sur leurs mesures de sécurité et les protocoles qu'ils suivent en cas de menace potentielle. | Je n'ai pas la réponse à cette question. |
| Ollama coupé | Erreur interne du serveur | Erreur interne du serveur |


Le modele B est plus precit et bridé. le modele A lui repond meme a des question qui on rien a voir.