/* ============================================================
   Mon Stage en carte — Palettes des 12 mois (fichier a part)
   ============================================================
   C'est ICI que vivent les couleurs de chaque mois.
   Le site lit ce fichier au chargement et met a jour tout seul
   le fond d'ecran, l'accent des boutons/widgets et les particules
   selon le mois en cours : le changement se fait automatiquement
   le 1er de chaque mois (et meme si la page reste ouverte au
   passage du mois). Decembre garde Noel.

   Pour changer une couleur : modifie le code hexadecimaI du mois
   concerne (ex. accent:"#2f7ea6"), enregistre, republie ce fichier
   avec le site. Rien d'autre a toucher.
   Champs : sky1/sky2/sky3 = degrade du ciel, sun = halo du soleil,
   far/near/ground = collines et sol, accent/accent2 = boutons et
   widgets, tree/tree2/flower = arbres, particle = snow (neige),
   rain (pluie), petal (petales), pollen, sparkle (etincelles),
   leaf (feuilles) ; density = nombre de particules ;
   trees = pine (sapins), bud (bourgeons), blossom (en fleurs),
   leafy (feuillus), autumn (automne), bare (branches nues).

   Secours : si ce fichier est absent (export en un seul HTML),
   le site garde une copie integree des memes palettes et le fond
   du mois continue de changer tout seul.
   ============================================================ */
window.MSC_PALETTES_MOIS = [
  {name:"Janvier",sky1:"#a9cfe8",sky2:"#dceef5",sky3:"#f4f9f7",sun:"#ffe9b8",far:"#9db8c9",near:"#6f97ad",ground:"#f2f8fa",accent:"#2f7ea6",accent2:"#7fd1c0",tree:"#3d6b7d",tree2:"#5b8ca3",flower:"#ffffff",particle:"snow",density:64,trees:"pine"},
  {name:"Février",sky1:"#b7dcf0",sky2:"#e6f3ec",sky3:"#fdf0d2",sun:"#ffd97a",far:"#a8cdb4",near:"#7fb08c",ground:"#eef6ee",accent:"#2e8b74",accent2:"#e8b84b",tree:"#5d7d68",tree2:"#86a98d",flower:"#e5a9b4",particle:"snow",density:24,trees:"bud"},
  {name:"Mars",sky1:"#a8ddc8",sky2:"#e2f4e4",sky3:"#fdf6d8",sun:"#ffe08a",far:"#8fc79a",near:"#5da873",ground:"#e9f5e4",accent:"#2f9e63",accent2:"#f2c94c",tree:"#4c7a52",tree2:"#77a86b",flower:"#ffd94d",particle:"rain",density:42,trees:"bud"},
  {name:"Avril",sky1:"#bcd9f2",sky2:"#f2ecf7",sky3:"#fdf0ec",sun:"#ffd9a0",far:"#a9c9a4",near:"#74ab7d",ground:"#eef6e9",accent:"#7a6fc0",accent2:"#efa8bf",tree:"#6b7f5e",tree2:"#f3c6d4",flower:"#f7c8d8",particle:"petal",density:38,trees:"blossom"},
  {name:"Mai",sky1:"#9fd8f0",sky2:"#dff3e2",sky3:"#fdf8dc",sun:"#ffdf7e",far:"#84c48e",near:"#4f9e63",ground:"#e6f4dc",accent:"#1f9d63",accent2:"#e4574d",tree:"#3f7a4a",tree2:"#6cab6a",flower:"#e4574d",particle:"pollen",density:40,trees:"leafy"},
  {name:"Juin",sky1:"#8fd4e8",sky2:"#dcf2e8",sky3:"#fdf3cf",sun:"#ffd94d",far:"#9cc98f",near:"#6cab5e",ground:"#f0f0d2",accent:"#0e9594",accent2:"#f4b942",tree:"#4a7d4f",tree2:"#7fb069",flower:"#f4b942",particle:"pollen",density:34,trees:"leafy"},
  {name:"Juillet",sky1:"#8ec9ee",sky2:"#e3ecfa",sky3:"#fdeeda",sun:"#ffc95e",far:"#b3a6d9",near:"#8b7cc4",ground:"#efe9f7",accent:"#6c5bb5",accent2:"#f2994a",tree:"#5e7a52",tree2:"#7fb069",flower:"#8b7cc4",particle:"petal",density:28,trees:"leafy"},
  {name:"Août",sky1:"#7fc4e8",sky2:"#d8f0f2",sky3:"#fdf0da",sun:"#ffb84d",far:"#6fb3c9",near:"#3f8fae",ground:"#f7ecd4",accent:"#147d9e",accent2:"#f28b6c",tree:"#4a7d6b",tree2:"#6cab8a",flower:"#f28b6c",particle:"sparkle",density:36,trees:"leafy"},
  {name:"Septembre",sky1:"#a5cfe0",sky2:"#e8f0dc",sky3:"#fbeed3",sun:"#f7c873",far:"#9db877",near:"#718f4e",ground:"#eef0da",accent:"#5c8a3a",accent2:"#d94f3d",tree:"#5a6e42",tree2:"#87995c",flower:"#d94f3d",particle:"leaf",density:24,trees:"leafy"},
  {name:"Octobre",sky1:"#c9d3e0",sky2:"#f2e4d4",sky3:"#fbe3c2",sun:"#f2a65a",far:"#c98d5e",near:"#a96a3f",ground:"#f3e2c8",accent:"#c25e2e",accent2:"#e8a13c",tree:"#7a5233",tree2:"#c97b3f",flower:"#e8a13c",particle:"leaf",density:48,trees:"autumn"},
  {name:"Novembre",sky1:"#aebfc9",sky2:"#dde4e6",sky3:"#ece7da",sun:"#e8d9b0",far:"#8fa3a8",near:"#64797d",ground:"#e3e6dd",accent:"#4a6b73",accent2:"#c19a4b",tree:"#4d5a5c",tree2:"#71858a",flower:"#c19a4b",particle:"rain",density:34,trees:"bare",mist:true},
  {name:"Décembre",sky1:"#9fc3e0",sky2:"#dcecf2",sky3:"#fdf0d5",sun:"#ffd97a",far:"#7fa8a0",near:"#4f7d6b",ground:"#eef5f2",accent:"#1f7a5c",accent2:"#e8b84b",tree:"#2e5d4b",tree2:"#3f7d63",flower:"#d94f3d",particle:"snow",density:52,trees:"pine"}
];
