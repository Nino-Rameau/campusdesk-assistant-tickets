# CampusDesk : assistant de documentation

Assistant qui répond aux questions sur CampusDesk, une application fictive de gestion de tickets, développé dans le cadre d'un projet scolaire.

L'assistant cherche dans une banque de connaissances, répond à la question et affiche les sources utilisées. Si la documentation ne permet pas de répondre, il le dit. Il donne uniquement des informations et ne déclenche aucune action.

## Sommaire

1. [Aperçu](#aperçu)
2. [Technologies utilisées](#technologies-utilisées)
3. [Installation](#installation)
4. [Lancement](#lancement)
5. [Auteurs](#auteurs)
6. [Contexte](#contexte)

## Aperçu

Deux prompts (A et B) sont comparés côte à côte. Au-dessus de chaque réponse, un bloc repliable affiche le raisonnement du modèle, qui se tape en direct. Les sources utilisées sont listées avec leur score.

![Interface de l'assistant](img/interface.webp)

## Technologies utilisées

- **Node.js** : environnement d'exécution JavaScript côté serveur.
- **Express** : framework backend pour Node.js.
- **dotenv** : chargement de la configuration depuis le fichier .env.
- **openai** : client JavaScript utilisé pour appeler l'API compatible OpenAI d'Ollama (l'API payante d'OpenAI n'est pas utilisée).
- **Ollama** : exécution des modèles en local, avec deepseek-r1:8b pour générer les réponses (modèle de raisonnement, dont la réflexion est affichée) et bge-m3 pour les embeddings (recherche documentaire).

## Installation

Prérequis : Node.js, npm et [Ollama](https://ollama.com/download).

Télécharger les modèles :

```bash
ollama pull deepseek-r1:8b
ollama pull bge-m3
```

Installer les dépendances :

```bash
npm install
```

Créer le fichier .env à partir de .env.example :

```bash
cp .env.example .env
```

Puis renseigner les valeurs :

```
OPENAI_BASE_URL=http://localhost:11434/v1
OPENAI_API_KEY=ollama
OPENAI_MODEL=deepseek-r1:8b
OPENAI_EMBEDDING_MODEL=bge-m3
```

Vérifier l'accès au modèle :

```bash
node scripts/controle-api.js
```

## Lancement

Ollama doit être lancé. Depuis la racine du projet :

```bash
node src/server.js
```

Puis ouvrir http://localhost:3000.


## Auteurs

**[Nino Rameau](https://nino-rameau.fr)** - [LinkedIn](https://www.linkedin.com/in/nino-rameau-1a0636332/) - [GitHub](https://github.com/Nino-Rameau)

## Contexte

Projet réalisé dans le cadre scolaire en décembre 2026. Les données du corpus sont fictives.
