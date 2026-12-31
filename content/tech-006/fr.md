---
title: "Une commande, deux réservations"
excerpt: "Une commande, deux exemplaires et une voisine bien déçue. Que doit retenir la librairie quand un message se perd ?"
---
Il reste deux exemplaires d’un guide des oiseaux des marais sur l’étagère. Vous en commandez un. Une minute plus tard, la librairie annonce à votre voisine que le livre est épuisé.

J’ai bien peur que le deuxième exemplaire soit juste à côté du vôtre.

## Une commande, un même événement reçu deux fois

La librairie envoie un message quand il se passe quelque chose. « Commande 42 passée » indique à l’entrepôt qu’il faut réserver un livre. Un autre service peut s’en servir pour vous envoyer un reçu.

L’entrepôt reçoit le message et fait passer le stock disponible de deux à un. À cet instant, la connexion tombe. L’entrepôt a enregistré la modification, mais son accusé de réception ne parvient jamais au système qui livre le message.

Le système le renvoie donc. L’entrepôt retire un exemplaire. Zéro.

Nous avons amélioré la fiabilité de la livraison des messages et dégradé la précision de l’inventaire. Voilà de quoi embarrasser utilement ceux qui, comme moi, vantent la résilience sans préciser ce qui résiste.

## Le petit détail de la mémoire

Reprenons la scène au moment où les deux livres sont encore disponibles. **42 désigne la commande. E7 désigne l’événement qui annonce cette commande.** Si le message est renvoyé, il porte toujours le numéro E7. Une éventuelle annulation de la commande 42 constituerait un autre événement, disons E8.

Cette fois, l’entrepôt tient un registre des événements traités. Il y inscrit E7 et réserve un exemplaire en **une seule transaction en base de données**. Les deux opérations prennent effet ensemble ou aucune ne le fait. Une contrainte d’unicité empêche le même entrepôt d’inscrire deux fois E7.

Après une réservation réussie, un nouvel envoi trouve la place d’E7 déjà prise. L’entrepôt laisse le stock tranquille et accuse réception. Si la transaction a échoué, le nouvel essai peut faire le travail. [Chris Richardson appelle cela un consommateur idempotent](https://microservices.io/patterns/communication-style/idempotent-consumer.html). Traiter plusieurs fois le même message laisse ici le même résultat.

Notre réparation a ses limites. Supposons que l’annulation E8 parvienne à l’entrepôt avant E7. Les deux événements ont des identifiants distincts. Notre registre peut reconnaître les deux et tout de même bloquer un livre dont la commande a bel et bien été annulée. Il faut décider du sort d’une commande tardive quand son annulation figure déjà au registre.

## Il reste un livre

[AWS décrit une convention utile](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel04-bp04.html). Donnez à la requête un identifiant qui l’accompagne à chaque nouvelle tentative. Commandez délibérément deux exemplaires, un pour chaque neveu. Même adresse, même titre, deux identifiants distincts. Mes neveux seraient très contrariés si je tentais de deviner une intention en comparant des paniers.

Dans la première version de notre librairie, les deux livres sont toujours sur l’étagère et l’écran affiche zéro. La nouvelle règle ne corrigera pas l’erreur d’hier. Il faut vérifier la commande 42 et annuler la réservation en double. Ensuite, je rappellerais votre voisine. « Excusez-nous, on vous a dit par erreur que le guide était épuisé. Vous le voulez toujours ? »

Si un oiseau donne deux fois l’alerte, comment distinguer un second avertissement d’un écho ?

*28 décembre 2026 · Remplacement d’une généralisation sur la décentralisation et la résilience par un exemple de message reçu deux fois. La librairie est fictive et la comparaison écologique reste une question.*
