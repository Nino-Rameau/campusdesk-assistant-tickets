# Jour 5

## Changement de modèle

- avant : qwen2.5:7b pour la génération
- maintenant : deepseek-r1:8b
- raison : c'est un modèle de raisonnement, il montre sa réflexion avant de répondre

## Affichage de la réflexion en instantané

- deepseek-r1 produit d'abord sa réflexion, puis la vraie réponse
- passage en streaming pour afficher au fur et à mesure au lieu d'attendre la fin
- côté serveur : on garde la connexion ouverte (SSE) et on pousse chaque morceau au navigateur
- côté interface : un bloc "Réflexion du modèle" repliable au-dessus de chaque réponse
- la réflexion se tape en direct, puis se replie toute seule quand la réponse commence
- Fait le prompt A puis le B l'un après l'autre

## Conclusion

- le modèle deepseek-r1 a l'air de donner des meilleures réponses et beaucoup plus rapidement que qwen2.5
- et on voit le raisonnement, ce qui aide à comprendre pourquoi comment il a répondu.