# Fronius Card by Lutarym

[English](README.md) · [Deutsch](README.de.md) · **Français** · [日本語](README.ja.md)

![Carte Fronius Wattpilot](docs/b91c9479-f1f4-498b-8d70-f5df855d02ab.png)

Carte Lovelace pour le Fronius Wattpilot. Elle montre le boîtier avec un anneau de LED animé. Des informations supplémentaires comme l’état, les valeurs, la puce RFID et les réglages s’activent dans l’éditeur.

**Version : 1.5.0** (affichée dans l’éditeur sous le champ « Nom »)

L’interface est disponible en allemand, anglais, français et japonais et suit la langue réglée dans Home Assistant.

La carte a besoin de l’intégration **Fronius Wattpilot by Lutarym** (`fronius_wattpilot_lutarym`). L’intégration Fronius habituelle ne prend pas en charge le Wattpilot.

Le code a été testé avec un objet Home Assistant simulé. L’éditeur visuel et un essai sur un vrai Wattpilot restent à tester.

## Fonctions

- Boîtiers de trois modèles : Go / Home (blanc), Flex Home (clair), Flex Pro (anthracite)
- Anneau de LED animé, voir la section « Comportement des LED »
- Les symboles sur la carte sont des boutons pour le mode de charge. Le mode actif est allumé au-dessus du symbole.
- Éditeur visuel dans Home Assistant avec des listes de choix
- Trouve automatiquement les entités de l’intégration
- Les informations supplémentaires sont désactivées par défaut et s’activent une à une dans l’éditeur :
  - État avec la raison donnée par l’appareil, et erreurs
  - Valeurs : courant de charge, puissance, énergie depuis le branchement, énergie totale
  - Puce RFID active avec nom et énergie
  - Réglages du courant et du mode de charge (écrivent sur l’appareil)
  - Véhicules tirés automatiquement des puces RFID de l’intégration, avec photo ou symbole et état de charge

## Installation

### Avec HACS

1. Ouvrir HACS, les trois points en haut à droite, puis **Dépôts personnalisés**.
2. Saisir l’URL du dépôt, catégorie **Dashboard**.
3. Installer la carte dans HACS et recharger le navigateur.

### Manuelle

1. Copier le fichier `dist/Fronius-Card-by-Lutarym.js` vers `/config/www/fronius-card-by-lutarym/`.
2. Sous **Paramètres, Tableaux de bord, Ressources**, ajouter une ressource :
   - URL : `/local/fronius-card-by-lutarym/Fronius-Card-by-Lutarym.js`
   - Type : module JavaScript
3. Recharger le navigateur (Ctrl+F5).

## Mode démo

Avec « Mode démo (tout est simulé) » dans l’éditeur, la carte affiche des valeurs d’exemple sans liaison avec l’intégration. Tous les états changent toutes les 14 secondes. Boutons et réglages n’agissent que dans la simulation et n’écrivent sur aucun appareil. Le mode démo sert à essayer la mise en page.

## Configuration dans l’éditeur

1. Ouvrir le tableau de bord, **Modifier**, puis **Ajouter une carte**.
2. Chercher « Fronius » ou choisir la carte sous « Personnalisé ».
3. Choisir le **Modèle** dans l’éditeur.
4. Activer les options voulues sous **Afficher des informations supplémentaires**.
5. Ne remplir **Indiquer les entités manuellement** que si la détection automatique ne fonctionne pas.

## Configuration en YAML

Cet exemple minimal suffit. Seul le graphique est alors affiché :

```yaml
type: custom:fronius-card-by-lutarym
model: flex-home
max_current: 16
led_source: pv
```

Avec des informations supplémentaires :

```yaml
type: custom:fronius-card-by-lutarym
model: flex-pro
show_status: true
show_values: true
show_chip: true
show_controls: true
```

### Options

| Option | Obligatoire | Par défaut | Signification |
|---|---|---|---|
| `name` | non | Wattpilot | Nom dans la configuration |
| `model` | non | flex-home | `home` (Go / Home), `flex-home` ou `flex-pro` |
| `max_current` | non | 16 | Maximum du réglage du courant de charge, en ampères |
| `led_source` | non | pv | Couleur de l’anneau pendant la charge sans surplus PV : `pv` (jaune), `battery` (vert), `grid` (blanc) |
| `serial` | non | | Numéro de série si plusieurs Wattpilot sont configurés |
| `show_status` | non | false | Afficher l’état et les erreurs |
| `show_values` | non | false | Afficher les valeurs |
| `show_chip` | non | false | Afficher la puce RFID |
| `show_controls` | non | false | Afficher les réglages du courant et du mode de charge |
| `show_car` | non | false | Afficher la photo du véhicule avec un badge d’état |
| `vehicle` | non | none | Véhicule affiché sans puce active : `none`, `vw-e-up` ou `byd-dolphin-surf` |
| `car_style` | non | flow | Affichage de l’état de charge sur le véhicule : `flow` (des points vont vers la voiture), `badge` (symbole sur la photo), `diagram` (soleil, borne, voiture), `glow` (halo autour de la photo dans la couleur de l’état) |
| `layout` | non | landscape | Orientation de la carte : `landscape` (borne à gauche ; véhicule, état et valeurs à droite), `portrait` (tout l’un sous l’autre). Réglable dans l’éditeur sous « Orientation » |
| `show_log` | non | false | Afficher le journal de charge : énergie totale par carte RFID enregistrée dans l’intégration, la puce active est mise en évidence |
| `chip_1` à `chip_10` | non | auto | Image pour la puce de cet emplacement du Wattpilot : `auto` (photo selon le nom de la puce, sinon symbole), `vw-e-up`, `byd-dolphin-surf` ou `icon` (symbole) |
| `chip_1_image` à `chip_10_image` | non | vide | Photo personnelle pour cette puce, par ex. `/local/autos/zoe.png`. Prioritaire |
| `demo` | non | false | Mode démo avec valeurs simulées |

La carte lit le courant de charge maximal dans l’entité et le limite à `max_current`. Pour un Flex Home 11 C6, `max_current` reste donc à 16.

### Indiquer les entités manuellement (facultatif)

Ces options remplacent la détection automatique. Une entité indiquée manuellement est prioritaire.

| Option | Entité de l’intégration |
|---|---|
| `charging_current` | Courant de charge (nombre) |
| `power` | Puissance de charge (capteur) |
| `car` | État du véhicule (capteur) |
| `model_status` | Raison de la charge ou de l’absence de charge (capteur) |
| `session_energy` | Énergie depuis le branchement (capteur) |
| `total_energy` | Énergie totale (capteur) |
| `error` | État d’erreur (capteur) |
| `mode` | Mode de charge (sélection) |
| `active_card` | Transaction active (nombre) |
| `cards` | Cartes RFID enregistrées (capteur) |

Les identifiants d’entités de votre instance se trouvent sous **Paramètres, Appareils et services, Entités**.

### Détection automatique

La carte lit le registre des entités de Home Assistant. Elle reconnaît les entités de l’intégration à leur identifiant unique, composé du numéro de série et de la clé. La détection ne dépend pas de la langue.

Si le registre ne peut pas être lu, la carte affiche un avis. Vous indiquez alors les entités manuellement dans l’éditeur. Je n’ai pas vérifié si les utilisateurs sans droits d’administrateur peuvent lire le registre.

## Comportement des LED

**Repris du manuel Fronius :**
- Au démarrage, les LED s’allument aux couleurs de l’arc-en-ciel.
- Pendant la charge, les LED éteintes tournent en cercle.
- En cas d’erreur, les LED clignotent en rouge. Sur le modèle Flex, ce sont les LED du haut ; sur le modèle Home, toutes.

**Réalisation dans la carte :**
- Charge avec surplus PV : jaune. Sinon la couleur de `led_source`.
- Branché, en attente : bleu.
- Charge terminée : toutes les LED vertes.
- Le nombre de LED allumées dépend du courant de charge.

**Hypothèses, non précisées dans le manuel :**
- Durée de l’arc-en-ciel au démarrage : 3 secondes
- Rythme de clignotement en cas d’erreur : 0,5 seconde
- Rotation : 6 LED par seconde

Ces valeurs sont des constantes au début du fichier et peuvent y être modifiées.

## Affichage des puces

La carte lit les puces dans les entités de l’intégration Fronius Wattpilot by Lutarym :

- Noms et énergie des puces dans « <nom de la puce> énergie totale », une entité par puce.
- La puce présentée dans « Carte RFID active ».

Les anciennes versions de l’intégration n’ont pas ces entités. La carte lit alors « Cartes RFID enregistrées » et « Transaction active ». La valeur 0 y signifie aucune puce, 1 la première puce, 2 la deuxième.

Ce n’est qu’à partir de la version 2.9.0 que l’intégration crée aussi les entités de puces pour les appareils qui signalent leurs puces une par une (clés `c0n` et suivantes au lieu de la liste `cards`).

Je n’ai pas vérifié sur l’appareil si l’entité affiche aussi une valeur lorsqu’une puce est seulement présentée sans charge en cours.

## Véhicules à partir des puces RFID

La carte ne demande aucun réglage pour cela. Elle lit toutes les puces de l’intégration et traite chaque puce comme un véhicule. Le nom du véhicule est le nom de la puce dans l’application Wattpilot. Quand une puce est présentée, la carte la reconnaît automatiquement et affiche ce véhicule.

L’image du véhicule est choisie ainsi :

1. Si une photo personnelle est indiquée pour la puce dans l’éditeur, la carte l’affiche. Placez les photos par exemple dans `/config/www/autos/` et indiquez-les sous la forme `/local/autos/zoe.png`.
2. Sinon elle affiche la photo choisie dans l’éditeur, VW e-up ou BYD Dolphin Surf Comfort.
3. Si « Automatique » y est réglé (par défaut), la carte choisit la photo d’après le nom de la puce :
   - « e-up », « eup », « VW » ou « Volkswagen » dans le nom : photo VW e-up
   - « Dolphin » ou « BYD » dans le nom : photo BYD Dolphin Surf Comfort
4. Si aucune photo ne convient, la carte affiche un symbole de véhicule. Il prend la couleur de l’état de charge.

Si une photo personnelle ne peut pas être chargée, par exemple à cause d’un mauvais chemin, la carte affiche le symbole et écrit une remarque dans la console du navigateur.

Dans l’éditeur, « Véhicules (reconnus par les puces RFID) » liste chaque puce avec son nom, un choix d’image et un champ pour une photo personnelle. En dessous est indiqué ce qu’afficherait « Automatique ». La section apparaît dès que la carte a lu des puces.

Si aucune puce n’est active, la carte affiche le véhicule du champ « Véhicule sans puce active ». Avec « Aucun », la zone du véhicule reste masquée jusqu’à la prochaine puce.

Quand une puce est présentée :

- Au-dessus des valeurs figure « Valeurs pour <véhicule> ». Le courant de charge, la puissance et l’énergie depuis le branchement concernent alors ce véhicule.
- « Total avec cette puce » apparaît en plus.
- Le journal de charge montre chaque véhicule avec son énergie. Les puces ayant le même modèle de photo sont regroupées. Si un véhicule n’a qu’une puce, sa dernière charge, issue de « <nom de la puce> énergie dernière charge », y figure aussi.

Un emplacement de puce est considéré comme connu s’il a un nom ou de l’énergie chargée. L’énergie par puce est la somme enregistrée par le Wattpilot pour cette puce, pas un journal des charges.

## Limites connues

- **Photos de véhicules :** la carte ne contient actuellement aucune photo de véhicule. Le symbole est affiché. Des photos personnelles peuvent être ajoutées avec `chip_1_image` à `chip_10_image` ou pour le champ `vehicle` (provisoire, en attendant des images propres).
- **État du véhicule :** le badge « En attente de surplus PV » est déduit (véhicule branché et mode Eco). L’intégration ne fournit pas d’état propre pour cela.

- **Graphique :** les boîtiers sont redessinés d’après les photos de Fronius, sans mesures. Des détails peuvent différer.
- **Éditeur visuel :** l’éditeur n’a pas encore été testé dans une vraie instance de Home Assistant.
- **Textes d’erreur :** la carte affiche les textes de l’intégration dans la langue réglée dans Home Assistant.
- **Plusieurs Wattpilot :** sans `serial`, la carte prend le premier Wattpilot trouvé.
- **Couleur pour réseau ou batterie :** la carte ne reconnaît pas elle-même la source. La couleur vient de `led_source`.
- **Couleurs des LED :** les couleurs proviennent d’un résumé du manuel. Je n’ai pas trouvé de seconde source.
- **Unité de puissance :** la carte convertit les watts en kilowatts si l’entité indique l’unité W. Le README de l’intégration signale que l’échelle peut différer. Merci de comparer avec l’application Wattpilot.
- **Essai sur appareil :** la carte n’a pas été testée sur un vrai Wattpilot.

## Boutons sur la carte

- Éclair : Standard, feuille : Eco, horloge : Next Trip. Cette attribution est une hypothèse, car le manuel ne décrit pas les symboles.
- Sur le modèle Go / Home, la photo ne montre que la feuille et l’horloge. Le bouton à gauche du boîtier n’est pas attribué, sa fonction n’est pas connue.
- Le manuel indique : le voyant au-dessus du mode actif est blanc ; pour Eco et Next Trip, il clignote. Le rythme est une hypothèse.

## Remarque sur la commande

Le réglage du courant et le mode de charge écrivent directement sur l’appareil. Essayez-les d’abord pendant une charge sans importance.

## Entités de l’intégration

| Usage | Clé dans l’intégration | Type |
|---|---|---|
| Courant de charge | `amp` | Nombre |
| Puissance | `nrg_ptotal` | Capteur, W |
| État du véhicule | `car` | Capteur |
| Raison de la charge ou de l’absence de charge | `modelStatus` | Capteur |
| Énergie depuis le branchement | `wh` | Capteur, Wh |
| Énergie totale | `eto` | Capteur, Wh |
| Erreur | `err` | Capteur |
| Mode de charge | `lmo` | Sélection |
| Transaction active (numéro de puce) | `trx` | Nombre |
| Cartes RFID enregistrées (ancien firmware uniquement) | `cards` | Capteur |
| Carte RFID active | `active_card` | Capteur |
| « <nom de la puce> énergie totale » par puce | `cards_0_energy` à `cards_9_energy` | Capteur, Wh |
| « <nom de la puce> énergie dernière charge » par puce | `cards_0_session` à `cards_9_session` | Capteur, Wh |

Pour afficher « Charge avec surplus PV », la carte a besoin de la raison de charge (`modelStatus`). Cette entité est désactivée par défaut dans l’intégration. Sans elle, la carte affiche seulement « En charge ».

J’ai déduit l’association entre l’énergie depuis le branchement et `wh` des noms de l’intégration. Merci de le vérifier dans votre instance.

## Journal des modifications

Voir `CHANGELOG.md`.

## Licence

GNU General Public License v3.0 (GPL-3.0), voir LICENSE.
