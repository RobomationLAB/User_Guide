---
title: Aperçu
---

# Aperçu

L'**aperçu** est la zone qui accompagne la programmation des robots : tu y vois l'**état de la connexion des robots** et tu y as aussi le code, la caméra, la console et plus encore.  
L'aperçu est composé des onglets **Connexions · Simulation 3D · Aperçu Python · Caméra · Console**.  
Ci-dessous sont décrites les fonctions que tu peux utiliser dans chaque onglet.

## État de la connexion des robots {#robot-status}

<BlockImage module="program/Preview" id="robot-connected" /><br>

Dans l'onglet de l'état de la connexion des robots tu peux voir les informations des robots branchés en ce moment.   
Si tu cliques sur **Afficher la valeur du capteur en temps réel**, tu peux voir en temps réel les valeurs des capteurs du robot, sous forme de graphique ou de nombre.  

<BlockImage module="program/Preview" id="robot-sensor" /><br>

1. Tu peux choisir le capteur à consulter ; les types de capteur pris en charge diffèrent d'un robot à l'autre.  
Selon le capteur choisi, le graphique et la façon d'afficher les données changent automatiquement pour s'adapter aux valeurs de ce capteur. 

2. Tu peux choisir à quel intervalle, en secondes, les valeurs du capteur sont consultées ou enregistrées.  
Selon l'intervalle choisi, le temps maximal pendant lequel les données peuvent être enregistrées et affichées dans le graphique change. 
3. Si tu passes la souris au-dessus du graphique du capteur, tu peux voir en même temps, en temps réel, la valeur du capteur à cet instant. 
4. Démarrer/arrêter l'enregistrement : enregistre les données du capteur. 
5. Exporter : enregistre dans des fichiers les données de capteur enregistrées (.csv) et l'écran du graphique (.png).  
Cette fonction ne peut être utilisée qu'après que tu as enregistré des données. 
6. Capturer : enregistre en temps réel l'écran du graphique actuel (.png).  
Tu peux enregistrer la variation des valeurs du capteur et enregistrer dans des fichiers les données enregistrées et l'écran du graphique.    

<br>

## Simulation 3D {#3d-simulator}

<BlockImage module="program/Preview" id="simulator" /><br>

Dans l'onglet Simulation 3D, tu peux voir en 3D les robots que tu as ajoutés au programme et exécuter le code que tu as écrit sur un robot virtuel.  

Cette fonction n'est disponible **que si tu as ajouté au programme un robot qui prend en charge la simulation 3D**.  

Si tu n'as pas ajouté de robot pris en charge, l'onglet affiche l'avis ci-dessous.  

<BlockImage module="program/Preview" id="simulator-empty" /><br>

Tu y vois quels robots prennent en charge la simulation 3D et tu peux en ajouter un depuis le menu [**Robot**](Menu#robot).  
Les produits qui prennent en charge la simulation 3D s'ajouteront peu à peu.  

La simulation 3D fonctionne ainsi.  

- Quand tu cliques sur le bouton **Exécuter**, le robot de la vue 3D bouge en suivant ton code.  
Tu peux vérifier les mouvements dans la vue 3D même sans robot réel connecté, et si un robot réel est connecté, le robot réel et celui de la vue 3D bougent ensemble.
- Si tu as ajouté plusieurs unités du même robot, tu peux choisir dans la liste **Robot** celle qui s'affiche à l'écran. (par exemple RaccoonBot [0], RaccoonBot [1])
- Clique sur l'icône **ouvrir dans une nouvelle fenêtre** à droite de la liste des robots pour voir le simulateur en grand dans une fenêtre séparée.  
L'état de la simulation et l'angle de vue sont conservés lors du passage à la nouvelle fenêtre, et si tu cliques de nouveau sur la même icône ou que tu fermes la fenêtre, l'affichage revient dans l'onglet.  
Tu ne peux pas déplacer la fenêtre pendant l'exécution du code.
- Si tu élargis la zone d'aperçu en tirant son bord gauche, la vue 3D s'agrandit aussi.

※ La simulation 3D ne prend en charge que le coréen et l'anglais.  
Si tu l'ouvres avec **ouvrir dans une nouvelle fenêtre**, elle s'affiche en **coréen** lorsque la [**langue**](Menu#settings-language) du programme est le coréen, et en **anglais** pour toutes les autres langues.

※ L'onglet Simulation 3D est proposé aussi bien dans l'**éditeur de blocs** que dans l'**éditeur Python**.

<br>

## Aperçu Python {#python-preview}

<BlockImage module="program/Preview" id="python-preview" /><br>

Dans l'aperçu Python tu peux voir en temps réel comment les blocs sont convertis en code **Python** quand tu les ajoutes ou les retires.  
En voyant en même temps comment les blocs sont convertis en code, tu apprends plus facilement la syntaxe de la programmation. 

※ L'aperçu Python n'existe que dans l'**éditeur de programmation avec blocs**.  
Dans l'éditeur de Python c'est l'utilisateur lui-même qui écrit le code, il n'y a donc pas d'aperçu.

<br>

## Caméra {#camera}

<BlockImage module="program/Preview" id="camera" /><br>

Dans l'onglet de la caméra tu peux voir en temps réel l'image d'une caméra branchée au PC.  

Cette fonction n'est activée **que si tu as ajouté au programme un module d'extension qui utilise la caméra** ; dans ce cas un module de caméra est créé dans l'onglet de la caméra.  
Dans chaque module de caméra tu peux utiliser les fonctions suivantes.

- Tu peux choisir une des caméras disponibles sur le PC et afficher son image.
- Avec le bouton **Activé / Désactivé** tu peux afficher ou arrêter l'image de la caméra.
- Tu peux changer la **résolution de la caméra**.

<br>

## Console {#console}

Dans l'onglet de la console tu peux voir en temps réel les messages de journal (Log) qui sortent pendant l'exécution du programme et les graphiques de l'oscilloscope (Scope).  
Cet onglet sert à déboguer, surveiller les valeurs des capteurs, faire des analyses à partir de graphiques et plus encore.  

### Journal {#console-log}
Avec le bloc **étiquette de journal** tu peux afficher dans la zone de journal de la console un texte ou une valeur numérique, avec l'étiquette que tu indiques.   

<BlockImage module="program/Preview" id="console-log" /><br>


### Oscilloscope {#console-scope}

Avec le bloc **graphique** tu peux représenter des valeurs numériques, par étiquette, dans un **graphique en temps réel**.  
En réglant la valeur minimale, la valeur maximale et la couleur du graphique, tu vois visuellement la variation de la valeur qui t'intéresse. 

<BlockImage module="program/Preview" id="console-scope" /><br>
