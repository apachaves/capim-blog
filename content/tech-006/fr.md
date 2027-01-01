---
title: "Une commande, deux réservations"
excerpt: "Deux livres en vitrine, un seul de réservé et le libraire annonce une rupture de stock. Tout s’est joué pendant un bref silence."
---
« Vous voulez bien vérifier ? D’ici, je le vois très bien. »

Votre voisine, sur le trottoir, désigne un guide des oiseaux des marais. Il en reste deux exemplaires en vitrine. Vous en avez commandé un ce matin. Le libraire vient de consulter son écran. Les deux sont réservés.

Je crois savoir qui a retenu le second. Vous, pendant le bref silence qui a suivi la réservation du premier.

## Le prix du silence

Dans ma librairie imaginaire, un service annonce que la commande 42 vient d’être passée. Donnons à cette annonce le numéro E7. Le service qui vous envoie le reçu en prend connaissance. L’entrepôt aussi, qui met un livre de côté. En reste un.

L’entrepôt renvoie un accusé de réception. La liaison se coupe et l’accusé se perd.

Mettez-vous à la place du service chargé de transmettre E7. Un entrepôt qui n’a jamais reçu la commande et un entrepôt qui a fait le travail mais dont la réponse s’est perdue vous opposent exactement le même silence.

Vous renvoyez E7. L’entrepôt réserve un second livre. Si vous annulez ensuite la commande 42, l’avis d’annulation E8 ne libérera qu’un exemplaire. Il restera un livre réservé à personne.

## Donner de la mémoire à la librairie

Je confierais un registre à l’entrepôt. L’inscription de E7 et la réservation du livre se font au sein d’**une même transaction**. Les deux opérations sont validées ensemble ou aucune ne l’est. Une règle d’unicité interdit à cet entrepôt d’inscrire deux fois le même événement, même si deux exemplaires du message arrivent à la fois.

Si la première tentative a échoué, la seconde peut aboutir. Si elle a réussi, l’entrepôt accuse réception sans toucher au stock. C’est le principe du [consommateur idempotent que décrit Chris Richardson](https://microservices.io/patterns/communication-style/idempotent-consumer.html).

À quoi bon tous ces numéros ? On pourrait vérifier si vous avez déjà commandé ce livre ce matin.

Vous venez justement de vous rappeler l’anniversaire de votre deuxième neveu.

[AWS décrit une convention bien pratique](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel04-bp04.html). À chaque nouvelle demande, on attribue un identifiant qu’elle conserve à chaque nouvel essai. Même personne, même titre, même minute, deux intentions distinctes. Le deuxième neveu aura son cadeau.

Il reste de quoi s’occuper. Si E8 double E7 en chemin, le registre reconnaîtra fort bien les deux messages. Il faudra une règle supplémentaire pour empêcher l’annonce tardive de ressusciter une commande annulée.

Et pendant ce temps, votre voisine est toujours sur le trottoir. Il va falloir vérifier la commande initiale, lever la réservation en trop et pousser la porte.

« Excusez-moi de vous avoir fait attendre. Vous vouliez celui de la vitrine ? »

*28 décembre 2026 · Remplacement d’une généralisation sur la décentralisation et la résilience par un exemple de message reçu deux fois. La librairie est fictive et la comparaison écologique reste une question.*
