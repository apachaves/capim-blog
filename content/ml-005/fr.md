---
title: "Une mangue hors de portée"
excerpt: "Une machine peut expliquer comment saisir une mangue. Que pourrait-elle apprendre en essayant d’attraper celle-ci ?"
---
## Une mangue juste hors de portée

Sur un étal au Brésil, imaginez une mangue mûre au fond d’une pile. Vous demandez à un robot de la prendre. Il répond fort raisonnablement « Passez le bras derrière les autres et soulevez-la délicatement. »

Son vocabulaire est splendide. Il manque trois centimètres à son bras.

## Ce que le corps apporte

La [cognition incarnée](https://plato.stanford.edu/entries/embodied-cognition/) rassemble des idées sur la contribution du corps et de ses interactions avec le monde à la pensée. Essayez de juger si vous pouvez atteindre la mangue. Penchez-vous un peu. Vous avez changé à la fois votre point de vue et la distance à parcourir. Bouger peut faire partie de la recherche de la réponse.

Un texte pourrait donner la distance exacte. La difficulté consiste à savoir quelle distance compte pour ce bras, sous cet angle, avec un client juste à côté.

## De la phrase au geste

L’équipe de [SayCan](https://arxiv.org/abs/2204.01691) décrit un problème voisin avec un liquide renversé qu’il faut éponger. Un modèle de langage aide à repérer les suites plausibles. Une estimation distincte de la probabilité de réussite du robot pour chacun des gestes disponibles aide à choisir entre eux.

J’ai inventé l’exemple de la mangue. Dans cette situation, « se rapprocher » pourrait être un meilleur premier geste que « saisir le fruit ». L’utilité du plan dépend des capacités réelles de la machine.

## Une autre façon d’apprendre

[RT-2](https://arxiv.org/abs/2307.15818) suit une autre voie. L’équipe a entraîné des modèles à la fois sur des exemples de robots en action et sur des tâches associant images et langage tirées du Web. Les gestes sont représentés par des unités, les *tokens*, que le modèle peut produire un peu comme des mots.

Voilà au moins deux façons de relier langage et mouvement. L’une ou l’autre donne-t-elle à la machine l’expérience de tendre le bras vers quelque chose ? Une prise réussie laisse la question ouverte.

## Que testerions-nous ?

Je changerais la longueur du bras en gardant la consigne. La machine s’ajuste-t-elle après une tentative manquée ? Se déplace-t-elle la fois suivante devant une pile semblable ? Je vérifierais aussi si elle fait tomber les autres mangues. Un score limité au fruit livré pourrait récompenser une réussite très coûteuse.

[Gemini Robotics](https://arxiv.org/abs/2503.20020) rapproche l’épreuve. Ses concepteurs décrivent un modèle qui reçoit des images et des mots et peut commander directement un robot. La mangue glissante est mon examen à moi. Voici la version qui m’intéresse. Une cliente qui a du mal à atteindre le fruit demande de l’aide puis tend la main à mi-chemin. La machine sait-elle reconnaître l’instant où la cliente veut reprendre la main ?

## Retour au marché

Si la machine demande au marchand de lui passer la mangue, est-ce un échec ? J’aimerais savoir si nous testions la portée du bras ou l’intelligence de la personne qui fait les courses.

*26 décembre 2026 · Deux travaux de robotique documentés remplacent des mentions d’articles et de conférences non vérifiées. La scène du marché et le test sont imaginaires.*
