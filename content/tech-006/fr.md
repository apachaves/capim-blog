---
title: "L'architecture pilotée par les événements comme le pouls des écosystèmes numériques"
excerpt: "Une commande, deux exemplaires et une voisine bien déçue. Que doit retenir la librairie quand un message se perd ?"
---
Il reste deux exemplaires d’un guide des oiseaux des marais sur l’étagère. Vous en commandez un. Une minute plus tard, la librairie annonce à votre voisine que le livre est épuisé.

J’ai bien peur que le deuxième exemplaire soit juste à côté du vôtre.

## Une commande, un même événement reçu deux fois

Imaginons une librairie dont le système fonctionne par événements. Un événement consigne un fait. Quand la librairie accepte votre commande, elle publie un message qui dit « Commande 42 passée ». L’entrepôt peut réserver un exemplaire et le service de messagerie envoyer un reçu, chacun à son rythme. La librairie n’a pas à les appeler un par un.

L’entrepôt reçoit le message et fait passer le stock disponible de deux à un. À cet instant, la connexion tombe. L’entrepôt a enregistré la modification, mais son accusé de réception ne parvient jamais au système qui livre le message.

Que feriez-vous ? Si la panne avait eu lieu une seconde plus tôt, le livre serait peut-être encore à la disposition d’un autre client. Renvoyer le message est une précaution raisonnable.

Le système le renvoie donc. L’entrepôt retire un exemplaire. Zéro.

Nous avons amélioré la fiabilité de la livraison des messages et dégradé la précision de l’inventaire. Voilà de quoi embarrasser utilement ceux qui, comme moi, vantent la résilience sans préciser ce qui résiste.

## Le petit détail de la mémoire

Reprenons la scène au moment où les deux livres sont encore disponibles. **42 désigne la commande. E7 désigne l’événement qui annonce cette commande.** Si le message est renvoyé, il porte toujours le numéro E7. Une éventuelle annulation de la commande 42 constituerait un autre événement, disons E8.

Cette fois, l’entrepôt tient un registre des événements traités. Il y inscrit E7 et réserve un exemplaire en **une seule transaction en base de données**. Les deux opérations prennent effet ensemble ou aucune ne le fait. Une contrainte d’unicité empêche le même entrepôt d’inscrire deux fois E7.

Après une réservation réussie, un nouvel envoi trouve la place d’E7 déjà prise. L’entrepôt laisse le stock tranquille et accuse réception. Si la transaction a échoué, le nouvel essai peut faire le travail. [Chris Richardson appelle cela un consommateur idempotent](https://microservices.io/patterns/communication-style/idempotent-consumer.html). Traiter plusieurs fois le même message laisse ici le même résultat.

Après les deux envois, le registre ne contient qu’une seule ligne pour E7. Un exemplaire est réservé, l’autre reste en vente. Heureusement qu’on n’a pas choisi le titre comme identifiant. Votre voisine pourrait très bien commander le même livre.

Notre réparation a ses limites. Supposons que l’annulation E8 parvienne à l’entrepôt avant E7. Les deux événements ont des identifiants distincts. Notre registre peut reconnaître les deux et tout de même bloquer un livre dont la commande a bel et bien été annulée. Il faut décider du sort d’une commande tardive quand son annulation figure déjà au registre.

## Retour au marais

Dans [l’histoire de la règle qui mesure la hauteur de la rivière](https://capim.blog/post/tech-004/), la conservation de la mesure initiale permettait une correction ultérieure. Ici, quelques octets d’histoire permettent à l’entrepôt de décider quand ne rien faire. C’est le détail de son autonomie qui m’avait échappé. Quelqu’un a dû choisir ce qu’il garderait en mémoire.

J’emporterais une question de la librairie au marais. Quand un oiseau entend deux fois le même cri d’alarme, quels indices pourraient l’aider à distinguer un écho d’un second avertissement ? J’ignore s’il fait la différence. J’aimerais faire varier le délai et la direction du son avant d’invoquer l’oiseau à l’appui d’une théorie du logiciel.

Dans la première version de notre librairie, les deux livres sont toujours sur l’étagère et l’écran affiche zéro. La nouvelle règle ne corrigera pas l’erreur d’hier. Il faut vérifier la commande 42 et annuler la réservation en double. Ensuite, je rappellerais votre voisine. « Excusez-nous, on vous a dit par erreur que le guide était épuisé. Vous le voulez toujours ? »

*28 décembre 2026 · Remplacement d’une généralisation sur la décentralisation et la résilience par un exemple de message reçu deux fois. La librairie est fictive et la comparaison écologique reste une question.*
