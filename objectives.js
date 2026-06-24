window.CODEX_OBJECTIVES = [
    {
        "id":  "q01",
        "title":  "Nettoyer ta première Chambre des Épreuves",
        "family":  "Donjon \u0026 exploration",
        "category":  "Donjon \u0026 exploration",
        "difficulty":  "Moyen",
        "version":  "1.21 Tricky Trials",
        "bedrockNote":  "Disponible sur Bedrock/PS5 depuis 1.21.0. Mécaniques identiques à Java (générateurs, coffres-forts, clés) ; les spawners scalent avec le nombre de joueurs proches.",
        "novelty":  "Donjon de combat entièrement neuf (juin 2024) au loot introuvable ailleurs — porte d\u0027entrée idéale pour relancer la machine.",
        "steps":  [
                      "Descends miner dans l\u0027Overworld : la salle de départ génère entre Y -40 et Y -20, mais le gros des salles se trouve entre Y -20 et Y 0 (tranche la plus productive). Si ton monde est ancien, explore des chunks JAMAIS visités.",
                      "Repère la signature visuelle : murs en cuivre taillé et briques de tuf.",
                      "Approche un générateur d\u0027épreuve (trial spawner) : il invoque des vagues de mobs et scale en solo pour une personne. Tue tout ; une fois nettoyé il éjecte une clé d\u0027épreuve.",
                      "Trouve les coffres-forts (vaults) répartis dans la structure et insère tes clés pour le butin.",
                      "Pose un lit et garde blocs + nourriture près de l\u0027entrée comme point de réapparition."
                  ],
        "tip":  "Les Breeze tirent des charges de vent qui te repoussent : combats dos à un mur pour ne pas être éjecté dans le vide ou la lave, et ramasse leurs Wind Charges au sol — elles serviront pour la Masse.",
        "reward":  "Du butin exclusif (disques, modèles d\u0027ornement, pommes dorées) et la matière première pour la Masse plus tard.",
        "reward3d":  "portal",
        "prerequisites":  [

                          ],
        "next":  [
                     "q03"
                 ]
    },
    {
        "id":  "q02",
        "title":  "Forger la Masse, l\u0027arme la plus dévastatrice du jeu",
        "family":  "Combat \u0026 arme",
        "category":  "Combat \u0026 arme",
        "difficulty":  "Avancé",
        "version":  "1.21 Tricky Trials",
        "bedrockNote":  "Disponible sur Bedrock/PS5. Le Cœur lourd ne se trouve QUE dans les coffres-forts néfastes. Avantage Bedrock : pas de cooldown d\u0027attaque, tu peux enchaîner les coups.",
        "novelty":  "Première nouvelle arme de mêlée depuis des années, avec une mécanique inédite : convertir tes dégâts de chute en dégâts d\u0027arme.",
        "steps":  [
                      "Récupère une tige de Breeze en tuant des Breeze via les générateurs d\u0027épreuve (drop à 100 %).",
                      "Bois une Fiole néfaste (Ominous Bottle) dans/près de la chambre : tu gagnes le Présage d\u0027Épreuve et les générateurs deviennent néfastes.",
                      "Vide les générateurs néfastes pour des clés néfastes, puis ouvre les coffres-forts néfastes : le Cœur lourd (Heavy Core) tombe à ~7,5 % par coffre — sois patient.",
                      "Place le Cœur lourd AU-DESSUS de la tige de Breeze (même colonne) dans la grille de craft (même l\u0027inventaire 2×2 suffit) : la Masse est prête.",
                      "Entraîne-toi : grimpe sur un bloc, saute et frappe en retombant (chute d\u0027au moins 1,5 bloc) — les dégâts montent avec la hauteur, et la chute est annulée si tu touches la cible."
                  ],
        "tip":  "Densité et Brèche sont incompatibles entre eux (choisis-en un), mais les deux se combinent avec Souffle de Vent (Wind Burst) qui te relance en l\u0027air après chaque écrasement. Un set solide : Densité V + Souffle de Vent + Solidité + Raccommodage.",
        "reward":  "L\u0027arme de mêlée la plus puissante du jeu (one-shot possible avec assez de hauteur) et une façon de combattre totalement neuve.",
        "reward3d":  null,
        "prerequisites":  [
                              "q03"
                          ],
        "next":  [
                     "q19"
                 ]
    },
    {
        "id":  "q03",
        "title":  "Déclencher une Épreuve néfaste (mode difficile)",
        "family":  "Donjon \u0026 exploration",
        "category":  "Donjon \u0026 exploration",
        "difficulty":  "Avancé",
        "version":  "1.21 Tricky Trials",
        "bedrockNote":  "Disponible sur Bedrock/PS5. Depuis 1.21 le Mauvais Présage s\u0027obtient en BUVANT une Fiole néfaste (capitaine hors raid ou coffre-fort), pas via le système Java.",
        "novelty":  "La vraie raison d\u0027aller dans une chambre : la version « maudite » bien plus dure, que la plupart des joueurs n\u0027ont jamais touchée.",
        "steps":  [
                      "Procure-toi une Fiole néfaste (Ominous Bottle) : dans un coffre-fort normal d\u0027une chambre, ou en tuant un capitaine de pillards (illageois avec bannière) hors raid.",
                      "Équipe-toi à fond (potions + Masse/arme enchantée + armure) AVANT de déclencher : le présage a une durée limitée.",
                      "Dans la chambre, bois la Fiole néfaste pour l\u0027effet Présage d\u0027Épreuve, puis active un générateur : il devient néfaste (mobs équipés, potions qui pleuvent).",
                      "Survis aux vagues renforcées pour obtenir une clé néfaste.",
                      "Ouvre les coffres-forts néfastes (bleutés, plus rares) avec la clé néfaste pour le gros lot."
                  ],
        "tip":  "Mange une pomme dorée AVANT de boire la Fiole et prépare des potions de Régénération : les vagues néfastes peuvent t\u0027enchaîner. Combats près d\u0027un mur à cause des Breeze qui repoussent.",
        "reward":  "Accès aux coffres-forts néfastes : enchantements de Masse (Densité, Brèche, Souffle de Vent) et Cœur lourd, introuvables ailleurs en survie.",
        "reward3d":  null,
        "prerequisites":  [
                              "q01"
                          ],
        "next":  [
                     "q02"
                 ]
    },
    {
        "id":  "q04",
        "title":  "Apprivoiser un Happy Ghast et voler à 4 joueurs",
        "family":  "Monture \u0026 ciel",
        "category":  "Monture \u0026 ciel",
        "difficulty":  "Moyen",
        "version":  "1.21.90 Chase the Skies (juin 2025)",
        "bedrockNote":  "Disponible sur Bedrock/PS5 depuis 1.21.90. Avantage Bedrock : 10 boules de neige font grandir le Ghastling d\u0027un coup.",
        "novelty":  "La première vraie monture volante du jeu en survie, qui porte 4 joueurs ; le cycle d\u0027élevage bloc séché → bébé → adulte est totalement neuf.",
        "steps":  [
                      "Va dans le Nether, dans une vallée de sable des âmes (Soul Sand Valley), et cherche un Ghast Desséché (Dried Ghast) près des fossiles. Sinon crafte-le : 1 sable des âmes entouré de 8 larmes de ghast (3×3).",
                      "Ramène le bloc dans l\u0027Overworld et place-le dans l\u0027eau : il s\u0027hydrate progressivement en Ghastling (bébé).",
                      "Nourris le Ghastling de boules de neige pour le faire grandir (sur Bedrock, 10 boules le font grandir d\u0027un coup) jusqu\u0027au Happy Ghast adulte.",
                      "Crafte un Harnais : 3 cuirs (ligne du haut), puis verre + laine + verre (ligne du milieu). La couleur de la laine = couleur du harnais.",
                      "Équipe le harnais sur le Happy Ghast adulte, monte dessus et pilote-le. Jusqu\u0027à 4 joueurs au total peuvent embarquer."
                  ],
        "tip":  "Le Happy Ghast ne prend pas feu et ne t\u0027attaque jamais : c\u0027est un échafaudage volant idéal pour construire en hauteur et terraformer sans tomber.",
        "reward":  "Une monture volante stable pour 4 joueurs, du repérage aérien et un compagnon adorable — une toute nouvelle façon de vivre ton monde.",
        "reward3d":  "happyghast",
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q05",
        "title":  "Activer Vibrant Visuals pour redécouvrir ton monde",
        "family":  "Visuel \u0026 déco",
        "category":  "Visuel \u0026 déco",
        "difficulty":  "Facile",
        "version":  "1.21.90 Chase the Skies (juin 2025)",
        "bedrockNote":  "Fonctionnalité EXCLUSIVE à Bedrock (donc PS5), pas à Java. Ajoutée avec Chase the Skies (1.21.90).",
        "novelty":  "Un mode graphique officiel (ombres nettes, reflets de l\u0027eau, textures émissives) qui change tout sans le moindre mod — LA raison de relancer un vieux monde.",
        "steps":  [
                      "Mets ton Minecraft Bedrock complètement à jour sur PS5 (1.21.90 ou plus).",
                      "Ouvre les Paramètres → onglet Vidéo / Graphismes.",
                      "Active l\u0027option Vibrant Visuals.",
                      "Recharge ton monde de survie et fais le tour de tes bâtiments à différentes heures (lever et coucher de soleil).",
                      "Descends dans une grotte ou place des blocs lumineux pour voir l\u0027éclairage directionnel et les textures émissives, puis ajuste tes sources de lumière."
                  ],
        "tip":  "Combine Vibrant Visuals avec de l\u0027eau et des blocs émissifs (lanternes, cuivre, améthyste) : reflets et jeux de lumière donnent un rendu proche d\u0027un shader, gratuitement.",
        "reward":  "Un monde visuellement transformé qui donne instantanément envie de rejouer et de reconstruire.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q06",
        "title":  "Construire un Copper Golem qui trie tes coffres",
        "family":  "Redstone \u0026 cuivre",
        "category":  "Redstone \u0026 cuivre",
        "difficulty":  "Facile",
        "version":  "The Copper Age (Bedrock 1.21.111, sept. 2025)",
        "bedrockNote":  "Disponible sur Bedrock/PS5 depuis 1.21.111. Il vide les coffres de CUIVRE vers les coffres en bois/piégés alentour (ignore tonneaux, entonnoirs, coffres de l\u0027Ender) ; zone 65×17×65.",
        "novelty":  "LA nouveauté fin 2025 : un mob qui trie tes coffres tout seul, sans une ligne de redstone. Impossible avant pour un vieux monde.",
        "steps":  [
                      "Pose un bloc de cuivre (n\u0027importe quel stade d\u0027oxydation), puis place une citrouille sculptée DESSUS en dernier : le golem apparaît et le bloc de cuivre devient un coffre de cuivre.",
                      "Place tout autour, au même niveau (ou 1 bloc au-dessus / jusqu\u0027à 2 en dessous), des coffres en bois ou coffres piégés accessibles.",
                      "Amorce le tri : mets UN exemplaire de chaque type d\u0027objet dans le coffre cible voulu (le golem ne dépose que dans un coffre contenant déjà ce type).",
                      "Balance ton butin en vrac dans le coffre de cuivre et regarde-le trier (jusqu\u0027à 16 objets du même type à la fois).",
                      "Cire le golem au rayon de miel pour bloquer l\u0027oxydation, sinon il s\u0027oxyde et finit en statue (une hache le réactive)."
                  ],
        "tip":  "Relie plusieurs coffres de cuivre : le golem pioche dans n\u0027importe lequel à portée. Place-le en hauteur centrale, entouré de coffres sur 1-2 niveaux, pour maximiser ce qu\u0027il atteint sans aucune redstone.",
        "reward":  "Stockage trié automatiquement, zéro câblage, et un compagnon décoratif vivant dans ta base.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q07",
        "title":  "Construire une ferme automatique avec le Crafteur",
        "family":  "Redstone \u0026 cuivre",
        "category":  "Redstone \u0026 cuivre",
        "difficulty":  "Avancé",
        "version":  "1.21 Tricky Trials",
        "bedrockNote":  "Disponible sur Bedrock/PS5 depuis 1.21. Grille 3×3 avec slots activables/désactivables ; éjecte 1 objet par impulsion de redstone.",
        "novelty":  "Le premier bloc d\u0027auto-craft de l\u0027histoire de Bedrock : pour la première fois tu automatises le CRAFT lui-même, sans mod.",
        "steps":  [
                      "Crafte un Crafteur : 3 fers en haut, fer + table de craft + fer au milieu, redstone + distributeur (dropper) + redstone en bas.",
                      "Choisis une recette simple : bûches → planches, canne à sucre → papier, ou bambou → bâtons.",
                      "Configure la grille en désactivant (clic pour griser) les slots inutiles afin de figer le motif de craft.",
                      "Relie une source d\u0027objets (entonnoirs depuis un coffre ou une ferme) à l\u0027entrée du Crafteur.",
                      "Envoie une impulsion de redstone (comparateur ou horloge) pour déclencher un craft, et récupère le résultat par un entonnoir vers un coffre."
                  ],
        "tip":  "Couple-le à une ferme de bambou pour des bâtons infinis, ou de canne à sucre pour du papier en continu. Un comparateur lisant un coffre ne déclenche le craft que quand tu as assez de matière.",
        "reward":  "Des fermes 100 % automatiques (papier, bâtons, blocs compactés, fusées) qui tournent toutes seules : un pan « ingénierie » tout neuf.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q08",
        "title":  "Affronter le Creaking dans le Jardin Blême",
        "family":  "Élevage \u0026 nature",
        "category":  "Élevage \u0026 nature",
        "difficulty":  "Moyen",
        "version":  "1.21.50 The Garden Awakens (déc. 2024)",
        "bedrockNote":  "Disponible sur Bedrock/PS5 depuis 1.21.50. Le biome ne génère que dans les chunks neufs : explore du terrain non découvert.",
        "novelty":  "Un biome flippant récent et un mob qui ne bouge QUE quand tu ne le regardes pas (façon Ange Pleureur) — une mécanique de peur totalement neuve.",
        "steps":  [
                      "Explore des chunks neufs jusqu\u0027à un Jardin Blême (variante de forêt sombre) : chênes pâles gris, mousse pâle, fleurs Œilfleur qui s\u0027ouvrent la nuit.",
                      "La nuit, repère un Cœur du Creaking (Creaking Heart) dans un tronc de chêne pâle : c\u0027est lui qui fait apparaître le Creaking.",
                      "Approche : le Creaking est figé tant que tu le regardes, et avance dès que tu détournes les yeux.",
                      "Pour le neutraliser définitivement, casse son Cœur du Creaking (de jour, c\u0027est plus sûr) — le mob est invincible tant que le cœur bat.",
                      "Frappe le Creaking pour faire suinter la résine, récolte-la (briques de résine) et le bois de chêne pâle pour décorer."
                  ],
        "tip":  "Garde le Creaking dans ton champ de vision et recule lentement : tant que tu le fixes, il est figé. Ne perds pas de temps à le taper — traque directement son Cœur.",
        "reward":  "Bois de chêne pâle (palette grise unique), résine pour blocs/briques décoratifs, et l\u0027un des affrontements les plus originaux et tendus du jeu.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q09",
        "title":  "Ressusciter un Sniffer, le mob disparu",
        "family":  "Élevage \u0026 nature",
        "category":  "Élevage \u0026 nature",
        "difficulty":  "Moyen",
        "version":  "1.20 Trails \u0026 Tales",
        "bedrockNote":  "Disponible sur Bedrock/PS5. CORRECTION fréquente : l\u0027œuf ne se trouve QUE dans le sable suspect des ruines d\u0027océan chaud, pas dans le gravier des Ruines de Sentier.",
        "novelty":  "Faire renaître une espèce « éteinte » élue par les joueurs : tout le cycle œuf fossile → bébé → graines rares est une boucle inédite et attachante.",
        "steps":  [
                      "Plonge sur des ruines d\u0027océan CHAUD (warm ocean ruins) avec une potion de respiration aquatique et un pinceau.",
                      "Brosse le SABLE SUSPECT de ces ruines : c\u0027est l\u0027unique source d\u0027Œuf de Sniffer (~6,7 % par bloc, fouille plusieurs ruines).",
                      "Pose l\u0027œuf sur un bloc de mousse pour qu\u0027il éclose plus vite (~10 min au lieu de ~20).",
                      "Laisse le Sniffer adulte renifler le sol naturel (herbe/terre) : il déterre des graines de Torchère et de Plante-cruche.",
                      "Plante ces graines pour des fleurs décoratives uniques, et nourris deux Sniffers en bonne santé de graines de torchère pour les reproduire."
                  ],
        "tip":  "Garde tes Sniffers dans un grand enclos d\u0027herbe/terre : ils ne reniflent que sur des surfaces naturelles, et plus c\u0027est grand, plus ils déterrent de graines.",
        "reward":  "Un mob de compagnie unique, des fleurs exclusives (Torchère, Plante-cruche) pour la déco, et la fierté de réintroduire une espèce éteinte.",
        "reward3d":  "cherry",
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q10",
        "title":  "Lancer l\u0027archéologie et exposer une poterie décorée",
        "family":  "Construction \u0026 ambiance",
        "category":  "Construction \u0026 ambiance",
        "difficulty":  "Facile",
        "version":  "1.20 Trails \u0026 Tales",
        "bedrockNote":  "Disponible sur Bedrock/PS5. Le pinceau a 65 points de durabilité ; le brossage prend ~4,8 s par bloc.",
        "novelty":  "Tout un système de fouille (pinceau, blocs suspects) que la plupart des vieux mondes n\u0027ont jamais exploité — une chasse au trésor douce.",
        "steps":  [
                      "Crafte un Pinceau : 1 plume, 1 lingot de cuivre, 1 bâton (en colonne).",
                      "Cherche du sable suspect (temples du désert, puits du désert, ruines d\u0027océan chaud) ou du gravier suspect (ruines d\u0027océan froid, Ruines de Sentier).",
                      "Brosse délicatement chaque bloc suspect (~4,8 s sur Bedrock) sans le casser : il révèle un objet.",
                      "Collecte 4 fragments de poterie (ou 1 fragment + 3 briques).",
                      "Assemble-les en losange dans la grille de craft : chaque face affiche le motif du fragment utilisé. Expose ta poterie (elle sert aussi de petit conteneur)."
                  ],
        "tip":  "Les Ruines de Sentier (taïga/forêts froides) sont une mine : fragments rares, modèles d\u0027ornement (Wayfinder, Host) et le disque « Relic », quasi introuvable ailleurs. Casser un bloc suspect d\u0027un coup détruit son contenu — uniquement au pinceau.",
        "reward":  "Des objets uniques (fragments, disque rare, ornements), une déco narrative pour ta base et une activité relaxante qui change du minage.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q11",
        "title":  "Personnaliser ton armure avec des Ornements",
        "family":  "Commerce \u0026 enchantements",
        "category":  "Commerce \u0026 enchantements",
        "difficulty":  "Moyen",
        "version":  "1.20 Trails \u0026 Tales",
        "bedrockNote":  "Disponible sur Bedrock/PS5. Certains trims se dupliquent avec plus de blocs qu\u0027en Java (ex. Tide avec prismarine, Dune avec grès).",
        "novelty":  "Des milliers de combinaisons motif × matériau que beaucoup de mondes n\u0027ont jamais touchées : un but esthétique à l\u0027exploration.",
        "steps":  [
                      "Récupère un modèle d\u0027ornement (smithing template) dans sa structure : Côte (épaves), Sentinelle (avant-postes), Vex (manoirs), Vrille (cités de l\u0027End), Museau (bastions), Wayfinder/Host (Ruines de Sentier)…",
                      "Ouvre une Table de Forge (smithing table).",
                      "Place : modèle d\u0027ornement + pièce d\u0027armure + matériau de couleur (cuivre, or, lapis, améthyste, redstone, émeraude, diamant, netherite).",
                      "Récupère ta pièce ornée et répète sur tout le set pour un look cohérent.",
                      "Duplique un modèle rare : modèle + 7 diamants + 1 bloc du matériau d\u0027origine — le modèle d\u0027origine n\u0027est jamais consommé en appliquant un ornement."
                  ],
        "tip":  "Le trim Côte (épaves) en cuivre + redstone donne des contrastes magnifiques sous Vibrant Visuals. Garde une copie de chaque modèle avant application.",
        "reward":  "Une armure entièrement personnalisée et unique, et une raison concrète de visiter presque toutes les structures du jeu.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q12",
        "title":  "Allumer ton premier Beacon et sa pyramide",
        "family":  "Structure \u0026 boss",
        "category":  "Structure \u0026 boss",
        "difficulty":  "Avancé",
        "version":  "Classique",
        "bedrockNote":  "Disponible sur Bedrock/PS5. Différence Bedrock : la lave AU-DESSUS du beacon bloque le faisceau (pas sur Java). Le Wither y a plus de PV (jusqu\u0027à 600 en Difficile).",
        "novelty":  "Beaucoup minent des centaines d\u0027heures sans jamais poser de beacon : c\u0027est le « cap » de fin de jeu qui redonne un but au minage.",
        "steps":  [
                      "Bats le Wither pour une Nether Star : 4 blocs de sable des âmes en T + 3 têtes de Wither Skeleton (farmées en forteresse du Nether), dans un espace clos.",
                      "Crafte le beacon : 3 verres en haut, la Nether Star au centre, 5 obsidiennes en bas.",
                      "Construis la pyramide sous le beacon : Tier 1 = 3×3, puis 5×5, 7×7, 9×9 dessous pour le Tier 4 (164 blocs au total). Le métal (fer/or/émeraude/diamant/netherite) est purement cosmétique.",
                      "Pose le beacon au centre du sommet, vue dégagée vers le ciel (aucun bloc opaque au-dessus).",
                      "Ouvre l\u0027interface, choisis l\u0027effet primaire (Hâte pour miner, Vitesse) et nourris-le d\u00271 lingot ; en Tier 4 débloque l\u0027effet secondaire (Régénération) ou le niveau II."
                  ],
        "tip":  "Tu peux teindre le faisceau : place un verre teinté juste au-dessus du beacon dans la colonne du rayon, empile plusieurs couleurs pour un dégradé visible de très loin.",
        "reward":  "Effets permanents dans toute ta base (vitesse, hâte, force, régénération), un repère lumineux à des centaines de blocs, et un vrai trophée de fin de jeu.",
        "reward3d":  "beacon",
        "prerequisites":  [
                              "q13"
                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q13",
        "title":  "Invoquer et terrasser le Wither",
        "family":  "Structure \u0026 boss",
        "category":  "Structure \u0026 boss",
        "difficulty":  "Avancé",
        "version":  "Classique",
        "bedrockNote":  "Sur Bedrock/PS5 le Wither a plus de PV qu\u0027en Java : 300 (Facile) / 450 (Normal) / 600 (Difficile). On peut le coincer dans le plafond de bedrock du Nether.",
        "novelty":  "Souvent jamais fait proprement en solo ; sur Bedrock il est nettement plus costaud, donc même un vétéran y trouve un vrai défi.",
        "steps":  [
                      "Farme 3 têtes de Wither Skeleton en forteresse du Nether (Butin/Looting aide beaucoup sur Bedrock, jusqu\u0027à ~8,5 % avec Looting III).",
                      "Récupère 4 blocs de sable des âmes ou terre des âmes.",
                      "Construis le T : 4 blocs en T (barre verticale + barre du haut), puis pose les 3 têtes sur la ligne du haut pour l\u0027invoquer.",
                      "Combats-le dans un espace préparé (mur d\u0027obsidienne, potions de soin, pommes dorées), ou exploite le plafond de bedrock du Nether pour le coincer.",
                      "Sous 50 % de PV il s\u0027arme (immunisé aux projectiles) : passe en mêlée à ce moment."
                  ],
        "tip":  "Mange une pomme dorée enchantée ou bois Résistance avant le combat : le Wither inflige l\u0027effet Wither qui bloque la régénération, et sa charge initiale est explosive.",
        "reward":  "La Nether Star pour crafter le beacon, plus la satisfaction d\u0027avoir battu l\u0027un des boss les plus durs du jeu.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [
                     "q12"
                 ]
    },
    {
        "id":  "q14",
        "title":  "Survivre à la Cité Antique sans réveiller le Warden",
        "family":  "Donjon \u0026 exploration",
        "category":  "Donjon \u0026 exploration",
        "difficulty":  "Expert",
        "version":  "1.19 The Wild Update",
        "bedrockNote":  "Disponible sur Bedrock/PS5. Foulée Rapide est non-renouvelable (coffres de Cité Antique) et s\u0027applique aux jambières — aucun conflit avec les enchantements de bottes.",
        "novelty":  "Le défi de tension le plus intense du jeu : un boss qui te traque au son. Beaucoup ne l\u0027ont jamais vraiment pillée par peur.",
        "steps":  [
                      "Descends vers Y -51 environ et cherche le biome Deep Dark (sculk) : la cité antique génère son sol à ce niveau.",
                      "Avance accroupi en permanence et apporte de la laine pour étouffer le son (couvre capteurs sculk et hurleurs/shriekers).",
                      "Évite ABSOLUMENT de déclencher 3 hurleurs : ça invoque le Warden, quasi imbattable — fuis ou détourne-le.",
                      "Fouille les coffres (surtout le coffre central caché) pour le livre Foulée Rapide (Swift Sneak), introuvable ailleurs.",
                      "Récupère des Échardes d\u0027écho pour fabriquer une boussole de récupération."
                  ],
        "tip":  "Lance un projectile au LOIN : le Warden se dirige vers le dernier bruit, ce qui te crée une fenêtre pour piller et déguerpir. Invisibilité + accroupi te rend quasi indétectable.",
        "reward":  "Foulée Rapide III (déplacement quasi-normal en accroupi, sur les jambières), boussole de récupération (pointe vers ta dernière mort) et le disque rare « Otherside ».",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q15",
        "title":  "Piller un Manoir et décrocher le Totem de l\u0027immortalité",
        "family":  "Structure \u0026 boss",
        "category":  "Structure \u0026 boss",
        "difficulty":  "Avancé",
        "version":  "Classique",
        "bedrockNote":  "Disponible sur Bedrock/PS5. Depuis 1.21.50 les manoirs peuvent aussi générer dans les Jardins Blêmes, pas seulement les forêts sombres.",
        "novelty":  "Si rare et si loin du spawn que beaucoup ne l\u0027ont jamais visité : la SEULE source du Totem, plus des Allays à libérer.",
        "steps":  [
                      "Achète une carte d\u0027explorateur des bois à un villageois cartographe de haut niveau (ou voyage loin vers une forêt sombre / un Jardin Blême).",
                      "Suis la carte : l\u0027icône blanche te représente, le marqueur indique la structure — avance jusqu\u0027à ce que les deux se rejoignent. Arrive de jour, le toit est un bon point d\u0027entrée.",
                      "Affronte les Évocateurs (ils invoquent des Vex) : ce sont eux qui lâchent le Totem de l\u0027immortalité.",
                      "Fouille pièce par pièce : certaines salles cachées renferment les meilleurs coffres (murs ou planchers anormaux).",
                      "Libère les Allays emprisonnés dans les cellules pour t\u0027aider à collecter et trier ensuite."
                  ],
        "tip":  "Bloque les couloirs derrière toi avec des blocs pour combattre les Évocateurs un par un. Garde un Totem en main secondaire : il te ramène à la vie une fois si tu meurs en le tenant.",
        "reward":  "Totem(s) de l\u0027immortalité (revie automatique), Allays (compagnons collecteurs), et la découverte d\u0027une des structures les plus marquantes.",
        "reward3d":  "mansion",
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q16",
        "title":  "Vaincre les Gardiens Anciens et assécher un Monument",
        "family":  "Donjon \u0026 exploration",
        "category":  "Donjon \u0026 exploration",
        "difficulty":  "Avancé",
        "version":  "Classique",
        "bedrockNote":  "Disponible sur Bedrock/PS5. La silhouette du monument se repère depuis la surface des océans profonds.",
        "novelty":  "Un méga-projet aquatique qu\u0027on repousse souvent : seule source d\u0027éponges et principale source de prismarine.",
        "steps":  [
                      "Repère la silhouette en prismarine depuis la surface d\u0027un océan profond ; prépare potions de respiration aquatique et de vision nocturne.",
                      "Équipe un casque avec Affinité aquatique + Respiration, et utilise des conduits ou de la pierre lumineuse pour y voir.",
                      "Élimine en premier les 3 Gardiens Anciens : ils infligent Fatigue de minage qui ralentit fortement.",
                      "Une fois les Gardiens morts, vide l\u0027eau (éponges + seaux) ou installe-toi par poches d\u0027air.",
                      "Récupère les éponges humides, sèche-les au four, et mine les 8 blocs d\u0027or de la salle au trésor."
                  ],
        "tip":  "Bois du lait pour retirer la Fatigue de minage juste avant de creuser. Une éponge sèche absorbe un grand volume d\u0027eau : c\u0027est l\u0027outil n°1 pour assécher le monument et en faire une base.",
        "reward":  "Éponges, prismarine et lanternes de mer (construction), blocs d\u0027or, et une future base sous-marine spectaculaire.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q17",
        "title":  "Équiper ton loup d\u0027une armure d\u0027Armadillo",
        "family":  "Élevage \u0026 nature",
        "category":  "Élevage \u0026 nature",
        "difficulty":  "Facile",
        "version":  "1.20.5 Armored Paws",
        "bedrockNote":  "Disponible sur Bedrock/PS5. L\u0027Armadillo se trouve dans les savanes et plateaux de badlands.",
        "novelty":  "Pouvoir blinder son chien est une nouveauté ignorée ; l\u0027Armadillo lui-même a un comportement original.",
        "steps":  [
                      "Pars dans une savane ou un plateau de badlands et repère un Armadillo (il se roule en boule à l\u0027approche).",
                      "Récupère des écailles d\u0027Armadillo : il en lâche naturellement toutes les quelques minutes, ou brosse-le au pinceau.",
                      "Reproduis-en plusieurs en les nourrissant d\u0027yeux d\u0027araignée pour une production régulière.",
                      "Crafte une armure de loup avec 6 écailles d\u0027Armadillo.",
                      "Équipe-la sur un loup apprivoisé et répare-la avec d\u0027autres écailles quand elle s\u0027use."
                  ],
        "tip":  "L\u0027armure de loup se teint avec des colorants et se retire aux cisailles sans la casser. Avant une chambre des épreuves, blinde ton loup : il devient un allié bien plus durable.",
        "reward":  "Une armure colorable et réparable pour tes loups (ils survivent enfin aux combats) et de nouveaux animaux d\u0027élevage.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q18",
        "title":  "Soigner un villageois-zombie pour des prix dérisoires",
        "family":  "Commerce \u0026 enchantements",
        "category":  "Commerce \u0026 enchantements",
        "difficulty":  "Moyen",
        "version":  "Classique",
        "bedrockNote":  "Fonctionne sur Bedrock/PS5. Le villageois soigné applique une grosse réduction sur SES trades, et les voisins dans un cube de 16 blocs reçoivent une petite réduction (avec un plafond).",
        "novelty":  "L\u0027astuce économique qui change tout et que peu osent tenter : les réductions les plus profondes du jeu.",
        "steps":  [
                      "Brasse une potion de Faiblesse jetable (Potion étrange + œil d\u0027araignée fermenté, puis poudre à canon) et garde une pomme d\u0027or normale (pas enchantée).",
                      "Trouve un villageois-zombie (la nuit, parfois en village) et enferme-le dans un trou sécurisé.",
                      "Jette la potion de Faiblesse sur lui, puis utilise la pomme d\u0027or : il tremble en rouge, la guérison prend quelques minutes.",
                      "Une fois redevenu villageois, donne-lui un métier (pupitre pour un bibliothécaire) et commerce.",
                      "Profite des prix cassés : Réparation, Fortune, Toucher de soie pour quasi rien."
                  ],
        "tip":  "Soigner plusieurs villageois différents est plus efficace que de re-zombifier le même : sur Bedrock les voisins proches reçoivent aussi une petite réduction. Empile avec Héros du Village pour des prix planchers.",
        "reward":  "Livres enchantés haut de gamme (Réparation, Fortune III, Infinité) à prix dérisoire — fini de farmer l\u0027XP à la table au hasard.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q19",
        "title":  "Maîtriser le combo Masse + Charge de Vent aérien",
        "family":  "Défi \u0026 maîtrise",
        "category":  "Défi \u0026 maîtrise",
        "difficulty":  "Expert",
        "version":  "1.21 Tricky Trials",
        "bedrockNote":  "Disponible sur Bedrock/PS5. Les Charges de Vent se ramassent sur les Breeze ou dans les coffres-forts ; combo encore plus fort avec une Masse Souffle de Vent.",
        "novelty":  "Du gameplay vertical pur, totalement absent de Minecraft avant 1.21 et que presque personne n\u0027exploite.",
        "steps":  [
                      "Stocke des Charges de Vent (drop des Breeze, loot des coffres-forts, ou 4 charges craftées par tige de Breeze).",
                      "Lance une Charge de Vent au sol sous tes pieds : l\u0027explosion de vent te propulse vers le haut.",
                      "Au sommet de ta trajectoire, vise un mob et frappe avec la Masse (après au moins 1,5 bloc de chute) pour déclencher l\u0027écrasement.",
                      "Avec une Masse Souffle de Vent, chaque écrasement réussi te relance : enchaîne les coups sans toucher le sol.",
                      "Entraîne-toi sur des mobs faibles avant un combat de boss."
                  ],
        "tip":  "Le combo marche mieux dans un espace dégagé en hauteur ; évite les plafonds bas qui coupent ta propulsion. Sur Bedrock, l\u0027armure netherite réduit l\u0027effet Souffle de Vent (résistance au recul) — calibre tes attentes.",
        "reward":  "Un style de combat aérien spectaculaire et des dégâts de burst énormes qui rendent chaque bagarre fun à exécuter.",
        "reward3d":  null,
        "prerequisites":  [
                              "q02"
                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q20",
        "title":  "Bâtir un Nether Hub, ta gare de téléportation",
        "family":  "Construction \u0026 ambiance",
        "category":  "Construction \u0026 ambiance",
        "difficulty":  "Moyen",
        "version":  "Classique",
        "bedrockNote":  "Identique sur Bedrock/PS5. Les coords s\u0027affichent via les réglages du monde (pas de F3). Les calculateurs de portails en ligne fonctionnent.",
        "novelty":  "Le projet qui relie tout ton monde d\u0027un coup et donne un sentiment d\u0027empire connecté ; sous-exploité par peur du calcul de coords.",
        "steps":  [
                      "Active l\u0027affichage des coordonnées dans les réglages du monde. Note les coords (X, Y, Z) de ton portail principal côté Overworld.",
                      "Divise X et Z par 8 (le Y ne change PAS). Exemple : Overworld X=800 Z=-400 → Nether X=100 Z=-50. Va à ces coordonnées dans le Nether.",
                      "Construis là une grande salle centrale en blocs résistants (blackstone, briques de pierre, deepslate) : c\u0027est ton hub.",
                      "Pour chaque autre base, refais le calcul /8, trace un tunnel depuis le hub, et allume un portail au bout.",
                      "Traverse pour vérifier le lien ; sinon casse le portail mal placé et reconstruis-le aux coords exactes. Signalise (panneaux, couleurs, lanternes)."
                  ],
        "tip":  "Garde tes portails Overworld à PLUS de 128 blocs d\u0027écart (ou \u003e256 pour être tranquille), sinon deux portails proches se lient au même portail Nether et tu sors au mauvais endroit — c\u0027est l\u0027erreur n°1 des hubs.",
        "reward":  "Voyage quasi instantané entre toutes tes bases, une carte mentale unifiée de ton monde, et une infrastructure souterraine façon métro.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q21",
        "title":  "Décorer ta base avec les blocs nature 2025",
        "family":  "Visuel \u0026 déco",
        "category":  "Visuel \u0026 déco",
        "difficulty":  "Facile",
        "version":  "1.21.70 Spring to Life (mars 2025)",
        "bedrockNote":  "Disponible sur Bedrock/PS5. Ces blocs apparaissent dans les chunks neufs des biomes concernés. Buisson de lucioles : particules jusqu\u0027à 5 blocs autour.",
        "novelty":  "Tout un kit déco récent (lucioles, fleurs de cactus, litière de feuilles) que beaucoup n\u0027ont jamais posé — un coup de jeune instantané, surtout sous Vibrant Visuals.",
        "steps":  [
                      "Récolte des Buissons de Lucioles dans les marais/près des rivières : ils émettent des particules de lucioles à lumière faible (niveau 13 ou moins).",
                      "Ramasse des Fleurs de Cactus (désert/badlands), de la Litière de Feuilles et des Fleurs Sauvages (forêts, badlands boisés).",
                      "Replante les buissons de lucioles autour de ta base et le long des chemins pour un éclairage d\u0027ambiance nocturne.",
                      "Dispose la litière de feuilles au sol (jusqu\u0027à 4 couches) pour casser l\u0027uniformité de l\u0027herbe et faire un effet sous-bois.",
                      "Crée un parterre de fleurs sauvages et de cactus pour un jardin coloré."
                  ],
        "tip":  "Combine buissons de lucioles + un point d\u0027eau + chênes pâles couverts de mousse pour un coin de marais féérique. Les lucioles donnent une ambiance magique la nuit sans consommer de torche.",
        "reward":  "Une base et un terrain bien plus immersifs et vivants, un éclairage d\u0027ambiance gratuit, et de quoi renouveler ton style déco.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q22",
        "title":  "Ferme à fer en pods de villageois",
        "family":  "Ferme \u0026 automatisation",
        "category":  "Ferme \u0026 automatisation",
        "difficulty":  "Moyen",
        "version":  "Classique (mécaniques de village Bedrock)",
        "bedrockNote":  "Sur Bedrock le spawn de golem repose sur la PANIQUE : il faut au moins 3 villageois qui paniquent ensemble. Construis haut (Y 150+) ou à 80+ blocs de tout autre village.",
        "novelty":  "La méthode actuelle « en pods » est plus simple à dépanner et bien plus fiable sur console que les vieux designs Java.",
        "steps":  [
                      "Capture au moins 3 villageois et amène-les sur une plateforme avec lits et stations de travail.",
                      "Assure-leur l\u0027accès aux lits la nuit et aux stations le jour (pour qu\u0027ils soient liés au village et réagissent).",
                      "Place un zombie en sécurité derrière une vitre, bien visible des villageois : les voir paniquer en groupe déclenche le spawn d\u0027un golem de fer.",
                      "Prévois une zone de spawn dégagée juste à côté/sous les villageois, puis fais tomber les golems dans une chute mortelle avec entonnoirs vers un coffre.",
                      "Pour scaler : duplique ce pod 80+ blocs plus loin plutôt que d\u0027agrandir un seul bloc."
                  ],
        "tip":  "Un seul zombie « effrayeur » derrière une vitre suffit pour tout le pod et ne meurt jamais à l\u0027ombre. Plusieurs petits pods espacés produisent plus qu\u0027une grosse ferme unique.",
        "reward":  "Fer (et coquelicots) quasi illimités sans miner : la base de toute industrialisation de ton monde.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    },
    {
        "id":  "q23",
        "title":  "Repeupler ta ferme avec les variantes d\u0027animaux régionales",
        "family":  "Élevage \u0026 nature",
        "category":  "Élevage \u0026 nature",
        "difficulty":  "Facile",
        "version":  "1.21.70 Spring to Life (mars 2025)",
        "bedrockNote":  "Disponible sur Bedrock/PS5. Les variantes apparaissent dans les chunks neufs selon le climat ; les animaux déjà nés restent en version d\u0027origine. 7 variantes sonores de loup au total.",
        "novelty":  "Depuis Spring to Life, cochons/vaches/poules ont des variantes chaude et froide selon le biome : ta vieille ferme full « tempérée » devient un objectif collection neuf.",
        "steps":  [
                      "Identifie les climats : froid (taïga, neige), tempéré (plaines, forêt), chaud (savane, désert, badlands).",
                      "Voyage vers un biome CHAUD non exploré et capture cochons, vaches et poules : ils seront de la variante chaude.",
                      "Fais de même dans un biome FROID pour les variantes froides.",
                      "Ramène-les à ta base et reproduis-les pour fixer chaque variante dans ton cheptel.",
                      "Adopte plusieurs loups : chacun reçoit une variante sonore aléatoire parmi les 7 ; organise des enclos par région."
                  ],
        "tip":  "Les variantes se transmettent à la reproduction selon les parents : croise deux variantes chaudes pour garantir des petits chauds. Profite du voyage pour ramasser les nouvelles plantes déco (buisson de lucioles, fleur de cactus).",
        "reward":  "Une ferme bien plus vivante et colorée, un objectif « collectionner les combinaisons » et des loups aux ambiances variées.",
        "reward3d":  null,
        "prerequisites":  [

                          ],
        "next":  [

                 ]
    }
];