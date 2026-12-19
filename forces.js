/* Die Sternenchronik — orders of battle for the phased events. Classic script.
   blue = Empire, green = Alliance (Shiva: Iserlohn Republic).
   ships = committed warships at the start of the engagement where known.
   lost = ships destroyed, not merely damaged. dead = killed, not wounded or "casualties".
   null = not stated. note = approximation or a figure that must not be read as a total. */
const forces = {
  Tiamat: {
    url: "https://gineipaedia.com/wiki/Second_Battle_of_Tiamat",
    note: "December 745 UC · Gaiden. More than 60 Imperial admirals were killed. A complete ship loss count is unavailable.",
    blue: { commander: "Zieten", ships: 56000, lost: null, dead: null },
    green: { commander: "Ashbey", ships: 48000, lost: null, dead: null },
  },
  "Van-Fleet": {
    url: "https://gineipaedia.com/wiki/Battle_of_Van-Fleet",
    note: "March–April 794 UC · Gaiden. The Alliance reported about one million casualties. Neither fleet’s strength nor Imperial losses are known.",
    blue: { commander: "Mückenberger", ships: null, lost: null, dead: null },
    green: { commander: "Lobos", ships: null, lost: null, dead: null },
  },
  Astarte: {
    url: "https://gineipaedia.com/wiki/Battle_of_Astarte",
    note: "1 January 796 UC. Yang took command of the 2nd Fleet after Paetta was wounded. Casualties include more than confirmed deaths.",
    blue: { commander: "Reinhard", ships: 20000, casualties: 150000 },
    green: { commander: "Paetta / Yang", ships: 40000, casualties: 1500000 },
  },
  Amritsar: {
    url: "https://gineipaedia.com/wiki/Battle_of_Amritsar",
    note: "15 October 796 UC. Kircheis brought 30,000 ships as reinforcements. The Alliance lost roughly 20 million lives across the invasion, but no separate toll is available for Amritsar.",
    blue: { commander: "Reinhard", ships: null, lost: null, dead: null },
    green: { commander: "Yang", ships: null, lost: null, dead: null },
  },
  Rantemario: {
    url: "https://gineipaedia.com/wiki/Battle_of_Rantemario",
    note: "8–9 February 799 UC. The Imperial count excludes 41,900 support ships. Yang arrived after the decisive engagement.",
    blue: { commander: "Reinhard", ships: 112700, lost: null, dead: null },
    green: { commander: "Bucock", ships: 32900, lost: null, dead: null },
  },
  Vermilion: {
    url: "https://gineipaedia.com/wiki/Battle_of_Vermilion",
    note: "24 April–5 May 799 UC. The Fleet File Collection counts 18,860 Imperial ships at first contact and 8,080 more under Müller. Losses exclude damaged vessels and wounded personnel.",
    blue: { commander: "Reinhard", ships: 26940, lost: 14820, dead: 1594400 },
    green: { commander: "Yang", ships: 16420, lost: 7140, dead: 898200 },
  },
  Shiva: {
    url: "https://gineipaedia.com/wiki/Battle_of_Shiva",
    note: "May–June 801 UC. The Republic suffered heavy losses, but neither side’s final toll is recorded.",
    blue: { commander: "Reinhard", ships: 51700, lost: null, dead: null },
    green: { commander: "Julian", ships: 9800, lost: null, dead: null },
  },
};
