---
title: "La fourmi qui n’arrivait pas à se rapprocher"
excerpt: "Une vue familière ne guide plus une fourmi vers son nid. Qu’est-ce qui nous permettrait de dire qu’elle l’a oubliée ?"
---
Posez une fourmi du genre *Myrmecia* sur une petite boule qui tourne sous ses pattes. Laissez-la marcher en direction d’un paysage familier, près de son nid.

Elle marche. La boule tourne. Le paysage ne se rapproche pas.

Au bout d’un moment, elle se dirige moins sûrement vers le nid. A-t-elle oublié le chemin ?

J’ai failli écrire que oui. Puis j’ai essayé de distinguer une fourmi qui ne reconnaît plus le paysage de celle pour qui ce paysage a cessé d’être un guide utile. Vues d’en haut, leurs trajectoires pourraient dessiner la même ligne hésitante.

## Ce que révèle la boule

En promenade, quelques pas suffisent pour avoir des nouvelles. L’écart entre deux troncs s’élargit. Une racine disparaît sous votre nez. Sur la boule, vous avez beau marcher, le paysage peut rester immobile.

En février, nous parlions de [*cognition incarnée* (en anglais)](https://capim.blog/post/ml-005/). Cette expression un peu savante désigne l’idée que la pensée peut dépendre des échanges entre un corps et son milieu. En voici un petit bout qui tient sur une boule. Faire un pas, c’est aussi poser une question au monde. *L’écart s’est-il élargi ?* L’appareil laisse la fourmi faire le pas et fige la réponse.

[Leo Clement, Cody Freas et Antoine Wystrach](https://link.springer.com/article/10.1007/s10071-026-02089-7) ont mesuré à quel point la vue du nid orientait les fourmis pendant leur marche. Son influence diminuait au fil du temps. L’effet était propre à la vue présentée et restait décelable vingt-quatre heures plus tard.

Ce détail compte. Si j’étais simplement fatigué, je le serais devant toutes sortes d’arbres.

Les auteurs appellent *extinction* cet affaiblissement progressif de la réponse apprise. Le mot paraît bien définitif au vu de la suite.

Les chercheurs ont brièvement montré un paysage inconnu aux fourmis. Quand la vue familière est revenue, **elle a retrouvé une partie de son pouvoir de les guider**.

Si toute trace du lien entre cette vue et le nid avait disparu, comment un aperçu d’un autre lieu aurait-il pu leur réapprendre ce chemin précis ? Le retour partiel de la réponse s’explique mieux si une partie de l’association a survécu. Que restait-il et qu’est-ce qui a permis d’y accéder à nouveau ? Il est bien plus facile de mesurer un virage que d’examiner un souvenir.

## Un petit embarras pour l’examinateur

En avril, nous parlions d’[*oubli catastrophique*](https://capim.blog/post/ml-006/). Quand on apprend une nouvelle tâche à un modèle, ses performances sur une ancienne tâche peuvent s’effondrer. La fourmi m’a donné envie d’examiner l’examinateur.

Imaginez un modèle qui triait le courrier en deux piles, urgent et ordinaire. Après un entraînement à une autre tâche, il classe mal les anciennes lettres. Entre-temps j’ai fait un peu de ménage dans le test. J’ai placé chaque exemple sur sa propre ligne et mis les titres en majuscules.

Je suis extrêmement fier de ces titres.

Me voici avec deux changements à expliquer. Je reprendrais le modèle avant et après l’entraînement. Je donnerais à chacun les mêmes lettres réservées au test, dans les deux mises en page. Cela fait quatre scores à comparer. Si les deux versions trébuchent sur ma belle présentation et réussissent avec l’ancienne, la perte supposée pourrait tenir à ma papeterie. Si la version récente s’en sort moins bien dans les deux cas, j’aurai davantage de raisons d’examiner l’entraînement.

[Melanie Sclar et ses collègues](https://proceedings.iclr.cc/paper_files/paper/2024/hash/6c0e99d736da621403018ca7b32b1a4d-Abstract-Conference.html) ont montré que de petites variations dans la présentation des exemples pouvaient modifier considérablement les scores de certains modèles de langage.

Rien ne m’autorise à prêter à ces modèles une mémoire de fourmi. J’emprunterais volontiers à l’expérience une habitude. Avant d’annoncer la disparition d’une capacité, essayons de la faire revenir sans rien réenseigner.
