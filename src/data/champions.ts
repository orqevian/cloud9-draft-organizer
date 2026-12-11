// Champion roster from Riot Games Data Dragon (public data), patch 16.24.1.
// Source: https://ddragon.leagueoflegends.com/cdn/16.24.1/data/en_US/champion.json
// Champion names/art are Riot Games content, used here for identification only.
export interface Champion { id: string; name: string; title: string; tags: string[]; img: string; }
export const PATCH = "16.24.1";
export const CHAMPIONS: Champion[] = [
  {
    "id": "Aatrox",
    "name": "Aatrox",
    "title": "the Darkin Blade",
    "tags": [
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Aatrox.png"
  },
  {
    "id": "Ahri",
    "name": "Ahri",
    "title": "the Nine-Tailed Fox",
    "tags": [
      "Mage",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ahri.png"
  },
  {
    "id": "Akali",
    "name": "Akali",
    "title": "the Rogue Assassin",
    "tags": [
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Akali.png"
  },
  {
    "id": "Akshan",
    "name": "Akshan",
    "title": "the Rogue Sentinel",
    "tags": [
      "Marksman",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Akshan.png"
  },
  {
    "id": "Alistar",
    "name": "Alistar",
    "title": "the Minotaur",
    "tags": [
      "Tank",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Alistar.png"
  },
  {
    "id": "Ambessa",
    "name": "Ambessa",
    "title": "Matriarch of War",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ambessa.png"
  },
  {
    "id": "Amumu",
    "name": "Amumu",
    "title": "the Sad Mummy",
    "tags": [
      "Tank",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Amumu.png"
  },
  {
    "id": "Anivia",
    "name": "Anivia",
    "title": "the Cryophoenix",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Anivia.png"
  },
  {
    "id": "Annie",
    "name": "Annie",
    "title": "the Dark Child",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Annie.png"
  },
  {
    "id": "Aphelios",
    "name": "Aphelios",
    "title": "the Weapon of the Faithful",
    "tags": [
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Aphelios.png"
  },
  {
    "id": "Ashe",
    "name": "Ashe",
    "title": "the Frost Archer",
    "tags": [
      "Marksman",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ashe.png"
  },
  {
    "id": "AurelionSol",
    "name": "Aurelion Sol",
    "title": "The Star Forger",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/AurelionSol.png"
  },
  {
    "id": "Aurora",
    "name": "Aurora",
    "title": "the Witch Between Worlds",
    "tags": [
      "Mage",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Aurora.png"
  },
  {
    "id": "Azir",
    "name": "Azir",
    "title": "the Emperor of the Sands",
    "tags": [
      "Mage",
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Azir.png"
  },
  {
    "id": "Bard",
    "name": "Bard",
    "title": "the Wandering Caretaker",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Bard.png"
  },
  {
    "id": "Belveth",
    "name": "Bel'Veth",
    "title": "the Empress of the Void",
    "tags": [
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Belveth.png"
  },
  {
    "id": "Blitzcrank",
    "name": "Blitzcrank",
    "title": "the Great Steam Golem",
    "tags": [
      "Tank",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Blitzcrank.png"
  },
  {
    "id": "Brand",
    "name": "Brand",
    "title": "the Burning Vengeance",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Brand.png"
  },
  {
    "id": "Braum",
    "name": "Braum",
    "title": "the Heart of the Freljord",
    "tags": [
      "Tank",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Braum.png"
  },
  {
    "id": "Briar",
    "name": "Briar",
    "title": "the Restrained Hunger",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Briar.png"
  },
  {
    "id": "Caitlyn",
    "name": "Caitlyn",
    "title": "the Sheriff of Piltover",
    "tags": [
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Caitlyn.png"
  },
  {
    "id": "Camille",
    "name": "Camille",
    "title": "the Steel Shadow",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Camille.png"
  },
  {
    "id": "Cassiopeia",
    "name": "Cassiopeia",
    "title": "the Serpent's Embrace",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Cassiopeia.png"
  },
  {
    "id": "Chogath",
    "name": "Cho'Gath",
    "title": "the Terror of the Void",
    "tags": [
      "Tank",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Chogath.png"
  },
  {
    "id": "Corki",
    "name": "Corki",
    "title": "the Daring Bombardier",
    "tags": [
      "Marksman",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Corki.png"
  },
  {
    "id": "Darius",
    "name": "Darius",
    "title": "the Hand of Noxus",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Darius.png"
  },
  {
    "id": "Diana",
    "name": "Diana",
    "title": "Scorn of the Moon",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Diana.png"
  },
  {
    "id": "DrMundo",
    "name": "Dr. Mundo",
    "title": "the Madman of Zaun",
    "tags": [
      "Tank",
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/DrMundo.png"
  },
  {
    "id": "Draven",
    "name": "Draven",
    "title": "the Glorious Executioner",
    "tags": [
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Draven.png"
  },
  {
    "id": "Ekko",
    "name": "Ekko",
    "title": "the Boy Who Shattered Time",
    "tags": [
      "Assassin",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ekko.png"
  },
  {
    "id": "Elise",
    "name": "Elise",
    "title": "the Spider Queen",
    "tags": [
      "Assassin",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Elise.png"
  },
  {
    "id": "Evelynn",
    "name": "Evelynn",
    "title": "Agony's Embrace",
    "tags": [
      "Assassin",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Evelynn.png"
  },
  {
    "id": "Ezreal",
    "name": "Ezreal",
    "title": "the Prodigal Explorer",
    "tags": [
      "Marksman",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ezreal.png"
  },
  {
    "id": "Fiddlesticks",
    "name": "Fiddlesticks",
    "title": "the Ancient Fear",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Fiddlesticks.png"
  },
  {
    "id": "Fiora",
    "name": "Fiora",
    "title": "the Grand Duelist",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Fiora.png"
  },
  {
    "id": "Fizz",
    "name": "Fizz",
    "title": "the Tidal Trickster",
    "tags": [
      "Assassin",
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Fizz.png"
  },
  {
    "id": "Galio",
    "name": "Galio",
    "title": "the Colossus",
    "tags": [
      "Tank",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Galio.png"
  },
  {
    "id": "Gangplank",
    "name": "Gangplank",
    "title": "the Saltwater Scourge",
    "tags": [
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Gangplank.png"
  },
  {
    "id": "Garen",
    "name": "Garen",
    "title": "The Might of Demacia",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Garen.png"
  },
  {
    "id": "Gnar",
    "name": "Gnar",
    "title": "the Missing Link",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Gnar.png"
  },
  {
    "id": "Gragas",
    "name": "Gragas",
    "title": "the Rabble Rouser",
    "tags": [
      "Fighter",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Gragas.png"
  },
  {
    "id": "Graves",
    "name": "Graves",
    "title": "the Outlaw",
    "tags": [
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Graves.png"
  },
  {
    "id": "Gwen",
    "name": "Gwen",
    "title": "The Hallowed Seamstress",
    "tags": [
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Gwen.png"
  },
  {
    "id": "Hecarim",
    "name": "Hecarim",
    "title": "the Shadow of War",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Hecarim.png"
  },
  {
    "id": "Heimerdinger",
    "name": "Heimerdinger",
    "title": "the Revered Inventor",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Heimerdinger.png"
  },
  {
    "id": "Hwei",
    "name": "Hwei",
    "title": "the Visionary",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Hwei.png"
  },
  {
    "id": "Illaoi",
    "name": "Illaoi",
    "title": "the Kraken Priestess",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Illaoi.png"
  },
  {
    "id": "Irelia",
    "name": "Irelia",
    "title": "the Blade Dancer",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Irelia.png"
  },
  {
    "id": "Ivern",
    "name": "Ivern",
    "title": "the Green Father",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ivern.png"
  },
  {
    "id": "Janna",
    "name": "Janna",
    "title": "the Storm's Fury",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Janna.png"
  },
  {
    "id": "JarvanIV",
    "name": "Jarvan IV",
    "title": "the Exemplar of Demacia",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/JarvanIV.png"
  },
  {
    "id": "Jax",
    "name": "Jax",
    "title": "Grandmaster at Arms",
    "tags": [
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Jax.png"
  },
  {
    "id": "Jayce",
    "name": "Jayce",
    "title": "the Defender of Tomorrow",
    "tags": [
      "Fighter",
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Jayce.png"
  },
  {
    "id": "Jhin",
    "name": "Jhin",
    "title": "the Virtuoso",
    "tags": [
      "Marksman",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Jhin.png"
  },
  {
    "id": "Jinx",
    "name": "Jinx",
    "title": "the Loose Cannon",
    "tags": [
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Jinx.png"
  },
  {
    "id": "KSante",
    "name": "K'Sante",
    "title": "the Pride of Nazumah",
    "tags": [
      "Tank",
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/KSante.png"
  },
  {
    "id": "Kaisa",
    "name": "Kai'Sa",
    "title": "Daughter of the Void",
    "tags": [
      "Marksman",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kaisa.png"
  },
  {
    "id": "Kalista",
    "name": "Kalista",
    "title": "the Spear of Vengeance",
    "tags": [
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kalista.png"
  },
  {
    "id": "Karma",
    "name": "Karma",
    "title": "the Enlightened One",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Karma.png"
  },
  {
    "id": "Karthus",
    "name": "Karthus",
    "title": "the Deathsinger",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Karthus.png"
  },
  {
    "id": "Kassadin",
    "name": "Kassadin",
    "title": "the Void Walker",
    "tags": [
      "Assassin",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kassadin.png"
  },
  {
    "id": "Katarina",
    "name": "Katarina",
    "title": "the Sinister Blade",
    "tags": [
      "Assassin",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Katarina.png"
  },
  {
    "id": "Kayle",
    "name": "Kayle",
    "title": "the Righteous",
    "tags": [
      "Marksman",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kayle.png"
  },
  {
    "id": "Kayn",
    "name": "Kayn",
    "title": "the Shadow Reaper",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kayn.png"
  },
  {
    "id": "Kennen",
    "name": "Kennen",
    "title": "the Heart of the Tempest",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kennen.png"
  },
  {
    "id": "Khazix",
    "name": "Kha'Zix",
    "title": "the Voidreaver",
    "tags": [
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Khazix.png"
  },
  {
    "id": "Kindred",
    "name": "Kindred",
    "title": "The Eternal Hunters",
    "tags": [
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kindred.png"
  },
  {
    "id": "Kled",
    "name": "Kled",
    "title": "the Cantankerous Cavalier",
    "tags": [
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Kled.png"
  },
  {
    "id": "KogMaw",
    "name": "Kog'Maw",
    "title": "the Mouth of the Abyss",
    "tags": [
      "Marksman",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/KogMaw.png"
  },
  {
    "id": "Leblanc",
    "name": "LeBlanc",
    "title": "the Deceiver",
    "tags": [
      "Assassin",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Leblanc.png"
  },
  {
    "id": "LeeSin",
    "name": "Lee Sin",
    "title": "the Blind Monk",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/LeeSin.png"
  },
  {
    "id": "Leona",
    "name": "Leona",
    "title": "the Radiant Dawn",
    "tags": [
      "Tank",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Leona.png"
  },
  {
    "id": "Lillia",
    "name": "Lillia",
    "title": "the Bashful Bloom",
    "tags": [
      "Fighter",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Lillia.png"
  },
  {
    "id": "Lissandra",
    "name": "Lissandra",
    "title": "the Ice Witch",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Lissandra.png"
  },
  {
    "id": "Locke",
    "name": "Locke",
    "title": "the Ashen Exorcist",
    "tags": [
      "Assassin",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Locke.png"
  },
  {
    "id": "Lucian",
    "name": "Lucian",
    "title": "the Purifier",
    "tags": [
      "Marksman",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Lucian.png"
  },
  {
    "id": "Lulu",
    "name": "Lulu",
    "title": "the Fae Sorceress",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Lulu.png"
  },
  {
    "id": "Lux",
    "name": "Lux",
    "title": "the Lady of Luminosity",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Lux.png"
  },
  {
    "id": "Malphite",
    "name": "Malphite",
    "title": "Shard of the Monolith",
    "tags": [
      "Tank",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Malphite.png"
  },
  {
    "id": "Malzahar",
    "name": "Malzahar",
    "title": "the Prophet of the Void",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Malzahar.png"
  },
  {
    "id": "Maokai",
    "name": "Maokai",
    "title": "the Twisted Treant",
    "tags": [
      "Tank",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Maokai.png"
  },
  {
    "id": "MasterYi",
    "name": "Master Yi",
    "title": "the Wuju Bladesman",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/MasterYi.png"
  },
  {
    "id": "Mel",
    "name": "Mel",
    "title": "the Soul's Reflection",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Mel.png"
  },
  {
    "id": "Milio",
    "name": "Milio",
    "title": "The Gentle Flame",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Milio.png"
  },
  {
    "id": "MissFortune",
    "name": "Miss Fortune",
    "title": "the Bounty Hunter",
    "tags": [
      "Marksman",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/MissFortune.png"
  },
  {
    "id": "Mordekaiser",
    "name": "Mordekaiser",
    "title": "the Iron Revenant",
    "tags": [
      "Fighter",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Mordekaiser.png"
  },
  {
    "id": "Morgana",
    "name": "Morgana",
    "title": "the Fallen",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Morgana.png"
  },
  {
    "id": "Naafiri",
    "name": "Naafiri",
    "title": "the Hound of a Hundred Bites",
    "tags": [
      "Assassin",
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Naafiri.png"
  },
  {
    "id": "Nami",
    "name": "Nami",
    "title": "the Tidecaller",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nami.png"
  },
  {
    "id": "Nasus",
    "name": "Nasus",
    "title": "the Curator of the Sands",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nasus.png"
  },
  {
    "id": "Nautilus",
    "name": "Nautilus",
    "title": "the Titan of the Depths",
    "tags": [
      "Tank",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nautilus.png"
  },
  {
    "id": "Neeko",
    "name": "Neeko",
    "title": "the Curious Chameleon",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Neeko.png"
  },
  {
    "id": "Nidalee",
    "name": "Nidalee",
    "title": "the Bestial Huntress",
    "tags": [
      "Assassin",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nidalee.png"
  },
  {
    "id": "Nilah",
    "name": "Nilah",
    "title": "the Joy Unbound",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nilah.png"
  },
  {
    "id": "Nocturne",
    "name": "Nocturne",
    "title": "the Eternal Nightmare",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nocturne.png"
  },
  {
    "id": "Nunu",
    "name": "Nunu & Willump",
    "title": "the Boy and His Yeti",
    "tags": [
      "Tank",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Nunu.png"
  },
  {
    "id": "Olaf",
    "name": "Olaf",
    "title": "the Berserker",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Olaf.png"
  },
  {
    "id": "Orianna",
    "name": "Orianna",
    "title": "the Lady of Clockwork",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Orianna.png"
  },
  {
    "id": "Ornn",
    "name": "Ornn",
    "title": "The Fire below the Mountain",
    "tags": [
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ornn.png"
  },
  {
    "id": "Pantheon",
    "name": "Pantheon",
    "title": "the Unbreakable Spear",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Pantheon.png"
  },
  {
    "id": "Poppy",
    "name": "Poppy",
    "title": "Keeper of the Hammer",
    "tags": [
      "Tank",
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Poppy.png"
  },
  {
    "id": "Pyke",
    "name": "Pyke",
    "title": "the Bloodharbor Ripper",
    "tags": [
      "Support",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Pyke.png"
  },
  {
    "id": "Qiyana",
    "name": "Qiyana",
    "title": "Empress of the Elements",
    "tags": [
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Qiyana.png"
  },
  {
    "id": "Quinn",
    "name": "Quinn",
    "title": "Demacia's Wings",
    "tags": [
      "Marksman",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Quinn.png"
  },
  {
    "id": "Rakan",
    "name": "Rakan",
    "title": "The Charmer",
    "tags": [
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Rakan.png"
  },
  {
    "id": "Rammus",
    "name": "Rammus",
    "title": "the Armordillo",
    "tags": [
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Rammus.png"
  },
  {
    "id": "RekSai",
    "name": "Rek'Sai",
    "title": "the Void Burrower",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/RekSai.png"
  },
  {
    "id": "Rell",
    "name": "Rell",
    "title": "the Iron Maiden",
    "tags": [
      "Tank",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Rell.png"
  },
  {
    "id": "Renata",
    "name": "Renata Glasc",
    "title": "the Chem-Baroness",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Renata.png"
  },
  {
    "id": "Renekton",
    "name": "Renekton",
    "title": "the Butcher of the Sands",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Renekton.png"
  },
  {
    "id": "Rengar",
    "name": "Rengar",
    "title": "the Pridestalker",
    "tags": [
      "Assassin",
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Rengar.png"
  },
  {
    "id": "Riven",
    "name": "Riven",
    "title": "the Exile",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Riven.png"
  },
  {
    "id": "Rumble",
    "name": "Rumble",
    "title": "the Mechanized Menace",
    "tags": [
      "Fighter",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Rumble.png"
  },
  {
    "id": "Ryze",
    "name": "Ryze",
    "title": "the Rune Mage",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ryze.png"
  },
  {
    "id": "Samira",
    "name": "Samira",
    "title": "the Desert Rose",
    "tags": [
      "Marksman",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Samira.png"
  },
  {
    "id": "Sejuani",
    "name": "Sejuani",
    "title": "Fury of the North",
    "tags": [
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sejuani.png"
  },
  {
    "id": "Senna",
    "name": "Senna",
    "title": "the Redeemer",
    "tags": [
      "Support",
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Senna.png"
  },
  {
    "id": "Seraphine",
    "name": "Seraphine",
    "title": "the Starry-Eyed Songstress",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Seraphine.png"
  },
  {
    "id": "Sett",
    "name": "Sett",
    "title": "the Boss",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sett.png"
  },
  {
    "id": "Shaco",
    "name": "Shaco",
    "title": "the Demon Jester",
    "tags": [
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Shaco.png"
  },
  {
    "id": "Shen",
    "name": "Shen",
    "title": "the Eye of Twilight",
    "tags": [
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Shen.png"
  },
  {
    "id": "Shyvana",
    "name": "Shyvana",
    "title": "the Half-Dragon",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Shyvana.png"
  },
  {
    "id": "Singed",
    "name": "Singed",
    "title": "the Mad Chemist",
    "tags": [
      "Tank",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Singed.png"
  },
  {
    "id": "Sion",
    "name": "Sion",
    "title": "The Undead Juggernaut",
    "tags": [
      "Tank",
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sion.png"
  },
  {
    "id": "Sivir",
    "name": "Sivir",
    "title": "the Battle Mistress",
    "tags": [
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sivir.png"
  },
  {
    "id": "Skarner",
    "name": "Skarner",
    "title": "the Primordial Sovereign",
    "tags": [
      "Tank",
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Skarner.png"
  },
  {
    "id": "Smolder",
    "name": "Smolder",
    "title": "the Fiery Fledgling",
    "tags": [
      "Marksman",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Smolder.png"
  },
  {
    "id": "Sona",
    "name": "Sona",
    "title": "Maven of the Strings",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sona.png"
  },
  {
    "id": "Soraka",
    "name": "Soraka",
    "title": "the Starchild",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Soraka.png"
  },
  {
    "id": "Swain",
    "name": "Swain",
    "title": "the Noxian Grand General",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Swain.png"
  },
  {
    "id": "Sylas",
    "name": "Sylas",
    "title": "the Unshackled",
    "tags": [
      "Mage",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Sylas.png"
  },
  {
    "id": "Syndra",
    "name": "Syndra",
    "title": "the Dark Sovereign",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Syndra.png"
  },
  {
    "id": "TahmKench",
    "name": "Tahm Kench",
    "title": "The River King",
    "tags": [
      "Tank",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/TahmKench.png"
  },
  {
    "id": "Taliyah",
    "name": "Taliyah",
    "title": "the Stoneweaver",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Taliyah.png"
  },
  {
    "id": "Talon",
    "name": "Talon",
    "title": "the Blade's Shadow",
    "tags": [
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Talon.png"
  },
  {
    "id": "Taric",
    "name": "Taric",
    "title": "the Shield of Valoran",
    "tags": [
      "Support",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Taric.png"
  },
  {
    "id": "Teemo",
    "name": "Teemo",
    "title": "the Swift Scout",
    "tags": [
      "Marksman",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Teemo.png"
  },
  {
    "id": "Thresh",
    "name": "Thresh",
    "title": "the Chain Warden",
    "tags": [
      "Support",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Thresh.png"
  },
  {
    "id": "Tristana",
    "name": "Tristana",
    "title": "the Yordle Gunner",
    "tags": [
      "Marksman",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Tristana.png"
  },
  {
    "id": "Trundle",
    "name": "Trundle",
    "title": "the Troll King",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Trundle.png"
  },
  {
    "id": "Tryndamere",
    "name": "Tryndamere",
    "title": "the Barbarian King",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Tryndamere.png"
  },
  {
    "id": "TwistedFate",
    "name": "Twisted Fate",
    "title": "the Card Master",
    "tags": [
      "Mage",
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/TwistedFate.png"
  },
  {
    "id": "Twitch",
    "name": "Twitch",
    "title": "the Plague Rat",
    "tags": [
      "Marksman",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Twitch.png"
  },
  {
    "id": "Udyr",
    "name": "Udyr",
    "title": "the Spirit Walker",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Udyr.png"
  },
  {
    "id": "Urgot",
    "name": "Urgot",
    "title": "the Dreadnought",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Urgot.png"
  },
  {
    "id": "Varus",
    "name": "Varus",
    "title": "the Arrow of Retribution",
    "tags": [
      "Marksman",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Varus.png"
  },
  {
    "id": "Vayne",
    "name": "Vayne",
    "title": "the Night Hunter",
    "tags": [
      "Marksman",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Vayne.png"
  },
  {
    "id": "Veigar",
    "name": "Veigar",
    "title": "the Tiny Master of Evil",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Veigar.png"
  },
  {
    "id": "Velkoz",
    "name": "Vel'Koz",
    "title": "the Eye of the Void",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Velkoz.png"
  },
  {
    "id": "Vex",
    "name": "Vex",
    "title": "the Gloomist",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Vex.png"
  },
  {
    "id": "Vi",
    "name": "Vi",
    "title": "the Piltover Enforcer",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Vi.png"
  },
  {
    "id": "Viego",
    "name": "Viego",
    "title": "The Ruined King",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Viego.png"
  },
  {
    "id": "Viktor",
    "name": "Viktor",
    "title": "the Herald of the Arcane",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Viktor.png"
  },
  {
    "id": "Vladimir",
    "name": "Vladimir",
    "title": "the Crimson Reaper",
    "tags": [
      "Mage",
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Vladimir.png"
  },
  {
    "id": "Volibear",
    "name": "Volibear",
    "title": "the Relentless Storm",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Volibear.png"
  },
  {
    "id": "Warwick",
    "name": "Warwick",
    "title": "the Uncaged Wrath of Zaun",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Warwick.png"
  },
  {
    "id": "MonkeyKing",
    "name": "Wukong",
    "title": "the Monkey King",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/MonkeyKing.png"
  },
  {
    "id": "Xayah",
    "name": "Xayah",
    "title": "the Rebel",
    "tags": [
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Xayah.png"
  },
  {
    "id": "Xerath",
    "name": "Xerath",
    "title": "the Magus Ascendant",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Xerath.png"
  },
  {
    "id": "XinZhao",
    "name": "Xin Zhao",
    "title": "the Seneschal of Demacia",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/XinZhao.png"
  },
  {
    "id": "Yasuo",
    "name": "Yasuo",
    "title": "the Unforgiven",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Yasuo.png"
  },
  {
    "id": "Yone",
    "name": "Yone",
    "title": "the Unforgotten",
    "tags": [
      "Fighter",
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Yone.png"
  },
  {
    "id": "Yorick",
    "name": "Yorick",
    "title": "Shepherd of Souls",
    "tags": [
      "Fighter",
      "Tank"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Yorick.png"
  },
  {
    "id": "Yunara",
    "name": "Yunara",
    "title": "the Unbroken Faith",
    "tags": [
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Yunara.png"
  },
  {
    "id": "Yuumi",
    "name": "Yuumi",
    "title": "the Magical Cat",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Yuumi.png"
  },
  {
    "id": "Zaahen",
    "name": "Zaahen",
    "title": "The Unsundered",
    "tags": [
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zaahen.png"
  },
  {
    "id": "Zac",
    "name": "Zac",
    "title": "the Secret Weapon",
    "tags": [
      "Tank",
      "Fighter"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zac.png"
  },
  {
    "id": "Zed",
    "name": "Zed",
    "title": "the Master of Shadows",
    "tags": [
      "Assassin"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zed.png"
  },
  {
    "id": "Zeri",
    "name": "Zeri",
    "title": "The Spark of Zaun",
    "tags": [
      "Marksman"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zeri.png"
  },
  {
    "id": "Ziggs",
    "name": "Ziggs",
    "title": "the Hexplosives Expert",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Ziggs.png"
  },
  {
    "id": "Zilean",
    "name": "Zilean",
    "title": "the Chronokeeper",
    "tags": [
      "Support",
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zilean.png"
  },
  {
    "id": "Zoe",
    "name": "Zoe",
    "title": "the Aspect of Twilight",
    "tags": [
      "Mage"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zoe.png"
  },
  {
    "id": "Zyra",
    "name": "Zyra",
    "title": "Rise of the Thorns",
    "tags": [
      "Mage",
      "Support"
    ],
    "img": "https://ddragon.leagueoflegends.com/cdn/16.24.1/img/champion/Zyra.png"
  }
];
export const CHAMPION_MAP: Record<string, Champion> = Object.fromEntries(CHAMPIONS.map((c) => [c.id, c]));
