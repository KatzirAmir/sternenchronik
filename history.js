/* Die Sternenchronik — curated Universal Calendar history, original OVA.
   Classic script. No UI. ep = minimum episode after which the entry is safe. */
const eventsUC = [
  {
    year: 1,
    ep: 0,
    title: "A Calendar after Earth",
    place: "Earth",
    text: "By the time the Universal Calendar opened, Earth was already a spent world: nuclear ruin, a failed global government, and a Sirius war that had starved the cradle down to a remnant. In UC 1 the scattered colonies founded the Galactic Federation far from Sol and began counting years anew. The golden age that followed was real, and it was not centered on the planet that had started the journey."
  },
  {
    year: 310,
    ep: 4,
    title: "The Goldenbaum Crown",
    place: "Odin",
    text: "Rudolf von Goldenbaum, hero of a tired federation, had already made himself president for life. In UC 310 he abolished the republic outright, took the title of Kaiser, and planted the Galactic Empire on Odin. Nobility, a new imperial calendar, and the Inferior Genes Exclusion Act followed. The dynasty that would rule for five centuries began as a popular strongman who decided the people had voted away their right to change their minds."
  },
  {
    year: 527,
    ep: 3,
    title: "The Long March Comes Ashore",
    place: "Heinessen",
    text: "In UC 473 Arle Heinessen led some four hundred thousand serfs out of an imperial labour camp. Most of the Long March of 10,000 Light-Years, including Heinessen himself, never saw the end. The survivors made landfall in UC 527, named the planet for the man who had died on the way, and founded the Free Planets Alliance. They revived the Universal Calendar as a deliberate insult to Odin's imperial years."
  },
  {
    year: 682,
    ep: 2,
    title: "A Dominion in the Gap",
    place: "Phezzan",
    text: "The empire and the alliance had already been killing each other for a generation when Phezzan was chartered as an autonomous dominion in the only other navigable corridor. Neutral on paper, it sold passage, credit, and information to both sides. Whoever held the counting-houses of Phezzan did not need a fleet to bend a war."
  },
  {
    year: 745,
    ep: 1,
    title: "Second Battle of Tiamat",
    place: "Tiamat",
    text: "At Tiamat the Alliance finally landed a blow the empire could not shrug off. Bruce Ashbey's fleet broke a larger imperial expedition and proved the republic could still win a fleet action. Ashbey was killed in the victory. The staff clique later called the Year 730 Mafia did not survive its architect, and the war settled back into a grinding stalemate.",
    phases: [
      {
        title: "The expedition comes on",
        text: "Imperial squadrons advanced in weight, expecting the usual alliance caution in front of a superior gun-line.",
        blue: [[28, 30], [18, 16], [20, 46]],
        green: [[72, 30], [80, 16], [78, 46]]
      },
      {
        title: "Refuse the center",
        text: "Ashbey would not trade broadsides in the middle. He held the center back and threw a wing onto the imperial upper flank.",
        blue: [[34, 28], [26, 18], [30, 44]],
        green: [[60, 32], [40, 14], [74, 46]]
      },
      {
        title: "The line bends",
        text: "The struck flank recoiled into its neighbours. An imperial line that had come forward as a wall began to fold on itself.",
        blue: [[30, 26], [22, 22], [36, 42]],
        green: [[52, 30], [34, 16], [64, 40]]
      },
      {
        title: "Breakthrough",
        text: "Alliance squadrons passed the broken shoulder and turned inward, cutting the expedition off from a clean withdrawal.",
        blue: [[24, 24], [16, 28], [28, 40]],
        green: [[44, 28], [30, 18], [50, 42]]
      },
      {
        title: "A victory that ate its author",
        text: "The imperial remnant ran for the rim. Tiamat belonged to the Alliance, and the man who had won it was already dead on his flagship.",
        blue: [[12, 22], [10, 34], [16, 46]],
        green: [[48, 28], [36, 18], [56, 42]]
      }
    ]
  },
  {
    year: 766,
    ep: 3,
    title: "The Corridor Is Locked",
    place: "Iserlohn",
    text: "Kaiser Otfried V ordered a fortress into the Iserlohn Corridor in UC 756. Ten years later Thor's Hammer was operational: a single gun that could erase a fleet foolish enough to come up the narrow lane in line ahead. Six alliance assaults failed against it. Between Phezzan's toll road and Iserlohn's wall, the war had a geography, and neither side could cheaply change it."
  },
  {
    year: 788,
    ep: 17,
    title: "Three Million at El Facil",
    place: "El Facil",
    text: "With Lynch's fleet gone, El Facil's garrison was ordered to save itself. A junior staff officer, Yang Wen-li, ignored the spirit of that order and used what transports remained to lift three million civilians out of the falling system. The Alliance later called him the Hero of El Facil. He noticed that the title arrived only after the officers who had run were safely home."
  },
  {
    year: 794,
    ep: 17,
    title: "Battle of Van-Fleet",
    place: "Van-Fleet",
    text: "In March UC 794, the Alliance intercepted an Imperial expedition emerging from the Iserlohn Corridor. Interference from the star made a confused battle even harder to follow. On the moon Van-Fleet 4-2, an Imperial detachment stumbled upon an Alliance supply base.",
    phases: [
      {
        title: "Interception",
        text: "The main fleets exchanged fire. On the Imperial left, Grimmelshausen was slow to engage, leaving the center to bear the opening attack.",
        blue: [[32,32],[18,14],[27,46]],
        green: [[65,30],[76,16],[74,44]]
      },
      {
        title: "Lost in the interference",
        text: "Both sides tried to turn the opposing flank. The unstable star disrupted communications, and neither command could locate the enemy’s rear with confidence.",
        blue: [[46,26],[28,14],[58,50]],
        green: [[58,32],[42,10],[64,44]]
      },
      {
        title: "The hidden base",
        text: "Ordered out of the main engagement, Grimmelshausen moved to Van-Fleet 4-2. The Alliance base there called for help. The 5th Fleet changed course.",
        blue: [[44,28],[32,42],[62,46]],
        green: [[42,47],[52,13],[72,34]]
      },
      {
        title: "No room to deploy",
        text: "The 12th and 8th Fleets arrived behind the 5th. In the cramped space above the moon, reinforcements pushed friendly formations into each other’s lines of fire.",
        blue: [[34,32],[34,45],[52,47]],
        green: [[42,41],[45,33],[51,27]]
      },
      {
        title: "Withdrawal",
        text: "The Imperial landing force took the base. Above it, neither side won control of the system. Both fleets withdrew by the end of April.",
        blue: [[20,20],[17,34],[26,48]],
        green: [[78,40],[75,25],[84,14]]
      }
    ]
  },
  {
    year: 796,
    ep: 2,
    title: "Battle of Astarte",
    place: "Astarte",
    text: "In January UC 796, three Alliance fleets tried to surround Reinhard’s twenty thousand ships. Reinhard struck the 4th and 6th Fleets separately before turning on the 2nd. When Vice Admiral Paetta fell wounded, Yang Wen-li took command.",
    phases: [
      {
        title: "Three fleets, not one",
        text: "The Alliance held a two-to-one advantage, but the 4th, 2nd and 6th Fleets were too far apart to support each other. Reinhard concentrated his entire force against one.",
        blue: [[28,25],[26,35]],
        green: [[59,12],[85,29],[62,50]]
      },
      {
        title: "The isolated 4th",
        text: "Reinhard brought twenty thousand ships against twelve thousand. Paetta moved to help the 4th instead of joining forces with the 6th as Yang had advised.",
        blue: [[50,12],[44,17]],
        green: [[61,13],[74,23],[58,49]]
      },
      {
        title: "The turn south",
        text: "The 2nd reached the wreckage of the 4th too late. Reinhard was already attacking the 6th. A second local victory erased the Alliance’s numerical advantage.",
        blue: [[47,46],[44,38]],
        green: [[62,19],[64,21],[56,49]]
      },
      {
        title: "The false retreat",
        text: "With Paetta wounded, Yang opened the center of the 2nd Fleet. The Imperial spearhead pushed through. The two halves of Yang’s line turned toward its exposed rear.",
        blue: [[59,22],[49,28]],
        green: [[40,13],[40,38],[43,35]]
      },
      {
        title: "Two fleets in a ring",
        text: "Each fleet chased the other’s tail. Neither could finish the engagement without severe losses. Reinhard disengaged, allowing Yang to bring the survivors home.",
        blue: [[66,29],[52,15]],
        green: [[34,31],[47,45],[61,42]]
      }
    ]
  },
  {
    year: 796,
    ep: 7,
    title: "Iserlohn Changes Hands",
    place: "Iserlohn",
    text: "On 14 May UC 796 Yang took the fortress no fleet had cracked. He drew the Iserlohn fleet off with decoys, then sent Walter von Schönkopf's Rosen Ritter in aboard a wounded imperial hull. They seized the command center; Thor's Hammer, turned about, erased the garrison fleet as it came home. Yang hoped a bloodless strategic miracle would make peace thinkable. Heinessen promoted him instead, and started planning an invasion."
  },
  {
    year: 796,
    ep: 16,
    title: "Battle of Amritsar",
    place: "Amritsar",
    text: "The Alliance sent eight fleets — two hundred thousand ships and thirty million people — through the corridor it had just opened. Reinhard stripped the frontier of food and waited. On 15 October UC 796 the invasion collapsed at Amritsar. Whole fleets died. Yang's 13th held a lane open long enough for Alexander Bucock to extract a remnant, then slipped out himself. The crusade was over. The bill was not.",
    phases: [
      {
        title: "Columns in a sack",
        text: "Lobos's fleets entered Amritsar still separated, hungry, and sure the empire was falling back. Reinhard's admirals were already on the rims.",
        blue: [[18, 30], [12, 14], [14, 48], [30, 30]],
        green: [[70, 22], [78, 36], [66, 48], [88, 30]]
      },
      {
        title: "Flanks swing",
        text: "Mittermeyer and Reuenthal closed from the edges while the alliance columns tried, too late, to become one fleet.",
        blue: [[28, 30], [36, 14], [34, 48], [22, 30]],
        green: [[62, 24], [68, 34], [60, 46], [84, 32]]
      },
      {
        title: "The ring",
        text: "Bittenfeld's charge and Reinhard's center finished the circle. Inside it, alliance formations stopped being fleets and became targets.",
        blue: [[40, 30], [58, 12], [56, 50], [28, 30]],
        green: [[52, 28], [58, 34], [50, 42], [78, 36]]
      },
      {
        title: "The 13th holds a door",
        text: "Yang refused the pocket. The 13th Fleet sat on the alliance-side edge and kept one arc of the ring from closing.",
        blue: [[44, 28], [62, 14], [60, 48], [34, 32]],
        green: [[48, 30], [54, 36], [46, 42], [86, 24]]
      },
      {
        title: "A remnant gets out",
        text: "Bucock's survivors ran the lane. Yang followed. Amritsar stayed in imperial hands, littered with a generation of alliance regulars.",
        blue: [[46, 30], [58, 16], [56, 46], [36, 30]],
        green: [[70, 18], [76, 28], [68, 40], [90, 22]]
      }
    ]
  },
  {
    year: 797,
    ep: 21,
    title: "Battle of Doria",
    place: "Doria",
    text: "The National Salvation Military Council had seized Heinessen in April. Yang left Iserlohn to fight his own government's army. At Doria the coup's 11th Fleet refused his offer to surrender and was destroyed. It was a miserably complete victory over people who should have been on the same side, and it cleared the road to the capital."
  },
  {
    year: 797,
    ep: 25,
    title: "The Necklace Breaks",
    place: "Heinessen",
    text: "Yang reached Heinessen in the autumn and broke the Artemis Necklace, the satellite ring the coup had trusted as a wall. The Military Council surrendered. Job Trunicht came out of hiding and back into office, democracy restored in form and already back in the hands of the men who had profited from the war. The stadium dead, Jessica Edwards among them, were not restored with the constitution."
  },
  {
    year: 797,
    ep: 25,
    title: "Geiersburg Falls",
    place: "Geiersburg",
    text: "The high nobles answered Erwin Josef's puppet reign with the Lippstadt League and gathered at Geiersburg under Duke Braunschweig, with Merkatz commanding a fleet he did not believe in. Reinhard beat their detachments, poisoned their trust, and took the fortress in September UC 797. Braunschweig killed himself. The Goldenbaum aristocracy, as a political fact, ended in that surrender."
  },
  {
    year: 797,
    ep: 26,
    title: "A Red-Haired Shadow",
    place: "Odin",
    text: "Ansbach, last weapon of a dead duke, reached Reinhard in the aftermath and fired. Siegfried Kircheis stepped into the shot. He died. Reinhard, who had meant to conquer the universe with one friend beside him, had the friend killed by the war he had just won. By November he was imperial prime minister, and the court on Odin belonged to a man who no longer had anyone left to restrain him."
  },
  {
    year: 798,
    ep: 46,
    title: "The Corridor Opens",
    place: "Phezzan",
    text: "In December UC 798 Wolfgang Mittermeyer occupied the Phezzan Dominion almost without a battle. The neutral shopkeepers had sold the empire a road into the Alliance's rear for years; now the road's new owner walked through it. Reinhard's invasion no longer had to pass Thor's Hammer. Heinessen was suddenly on the wrong side of its own map."
  },
  {
    year: 799,
    ep: 48,
    title: "Battle of Rantemario",
    place: "Rantemario",
    text: "In January UC 799 Bucock took a scraped-together alliance fleet against Reinhard's invasion and met a two-headed snake: imperial wings reached forward of a massive body, so that any strike at the center was a walk into a mouth. The Alliance attacked the waist because there was nothing else to do, and was being crushed when Yang's fleet appeared on the imperial rear. The remnant escaped. The road to the capital did not close.",
    phases: [
      {
        title: "Two heads",
        text: "Mittermeyer's and Reuenthal's wings led. Reinhard's body followed. Bucock's fleet faced the snake; Yang was still far astern of the imperial line.",
        blue: [[36, 16], [36, 46], [22, 30]],
        green: [[74, 30], [8, 30]]
      },
      {
        title: "Strike the waist",
        text: "Outnumbered, Bucock drove at the junction of the two heads. It was the only geometry that did not surrender the battle at the first gun.",
        blue: [[42, 14], [42, 48], [28, 30]],
        green: [[58, 30], [10, 28]]
      },
      {
        title: "The mouths close",
        text: "The heads curled in. Spartanians and a space current bought hours, not a victory. The alliance center compressed under fire from three sides.",
        blue: [[52, 18], [52, 44], [34, 30]],
        green: [[50, 30], [12, 26]]
      },
      {
        title: "Yang on the tail",
        text: "The Iserlohn fleet dropped onto the imperial rear. For a moment the snake had to look behind itself, and the killing stroke paused.",
        blue: [[56, 16], [56, 46], [40, 30]],
        green: [[48, 32], [24, 30]]
      },
      {
        title: "A retreat, not a reversal",
        text: "Bucock got out. Reinhard re-formed and turned again toward inhabited alliance space. Rantemario had saved a fleet and lost the war's last conventional battle.",
        blue: [[62, 18], [62, 44], [48, 30]],
        green: [[82, 26], [70, 40]]
      }
    ]
  },
  {
    year: 799,
    ep: 53,
    title: "Battle of Vermilion",
    place: "Vermilion",
    text: "In late April UC 799 Yang went to Vermilion with one purpose: kill Reinhard, and trust the invasion to collapse without its head. Reinhard's purpose was to live until other fleets could trap the magician. Yang drew the flagship Brünhild forward, curled detachments behind it, and had the Kaiser in a pocket. Then the order came. Mittermeyer and Reuenthal had taken Heinessen. Yang, who fought for a democracy he disliked, obeyed its government and let the man go.",
    phases: [
      {
        title: "Cautious contact",
        text: "Both commanders suspected a trap and refused the first clever idea. The lines faced each other and felt for the false step.",
        blue: [[32, 30], [22, 16], [24, 46]],
        green: [[70, 30], [78, 16], [76, 46]]
      },
      {
        title: "Yang gives ground",
        text: "The alliance line yielded. Reinhard, who needed a decision before his reinforcements became irrelevant, followed the flag deeper in.",
        blue: [[46, 30], [30, 16], [32, 46]],
        green: [[78, 30], [84, 14], [82, 48]]
      },
      {
        title: "Behind the flag",
        text: "Alliance detachments, kept wide for this, curled past the imperial wings and onto the road Brünhild had used to arrive.",
        blue: [[54, 30], [36, 18], [38, 44]],
        green: [[68, 30], [42, 12], [44, 50]]
      },
      {
        title: "The pocket",
        text: "Reinhard's command was surrounded. His wings could see him and could not reach him. Another hour and the war's author was dead.",
        blue: [[50, 30], [34, 20], [36, 42]],
        green: [[62, 30], [40, 14], [42, 48]]
      },
      {
        title: "The order to stop",
        text: "Heinessen had fallen. Yang opened the pocket because a civilian government told him to, and withdrew from a battle he had already won.",
        blue: [[50, 30], [36, 22], [38, 40]],
        green: [[66, 30], [44, 16], [46, 46]]
      }
    ]
  },
  {
    year: 799,
    ep: 54,
    title: "Treaty of Ba'alat",
    place: "Ba'alat",
    text: "On 25 May UC 799 the Treaty of Ba'alat ended a century and a half of Alliance–Imperial war. The Alliance surrendered unconditionally, agreed to disarm, and kept a flag the empire could lower whenever it liked. Yang's tactical masterpiece at Vermilion was a footnote to a signature. The republic survived the treaty the way a patient survives a diagnosis."
  },
  {
    year: 800,
    ep: 86,
    title: "The Magician Does Not Return",
    place: "Iserlohn",
    text: "Yang had retaken Iserlohn for the El Facil resistance and, in May, forced Reinhard to a ceasefire in the corridor. On 1 June UC 800, traveling to negotiate, he was shot by a Terraist. He died of the wound. Command of the fleet passed to Julian Mintz, a ward who had grown up in the shadow of a man who never wanted a monument. The fortress was still free. Its reason for being careful was gone."
  },
  {
    year: 801,
    ep: 110,
    title: "Battle of Shiva",
    place: "Shiva",
    text: "In May UC 801 a refugee ship and a diplomatic insult became the Battle of Shiva, the Iserlohn Republic's fleet under Julian against Reinhard's last personal command. The empire had the weight and was using it. Julian crossed to Brünhild under fire, and the dying Kaiser — ill, undefeated, and tired of a war that no longer had Yang in it — chose a ceasefire over a massacre he could still have ordered. Reinhard did not outlive the summer. What remained was an empire with an infant heir, and a republic small enough to remember why it had fought.",
    phases: [
      {
        title: "Lines at Shiva",
        text: "Julian could not match Reinhard's numbers. He offered a compact front and hoped the Kaiser's illness would prove faster than imperial gunnery.",
        blue: [[30, 30], [22, 16], [24, 46]],
        green: [[72, 28], [78, 44]]
      },
      {
        title: "The weight tells",
        text: "Imperial wings pressed. The Iserlohn line gave ground without breaking, buying time it did not really have.",
        blue: [[42, 30], [34, 16], [36, 46]],
        green: [[66, 28], [74, 44]]
      },
      {
        title: "A narrowing front",
        text: "The alliance-born fleet was being bent into a crescent. Another push and the formation would split.",
        blue: [[50, 30], [42, 18], [44, 44]],
        green: [[60, 30], [68, 42]]
      },
      {
        title: "Across to the flag",
        text: "Julian took a boat into the imperial fire and made for Brünhild. The battle's decision left the chart and boarded a ship.",
        blue: [[52, 30], [44, 16], [46, 46]],
        green: [[54, 28], [66, 40]]
      },
      {
        title: "Guns stop",
        text: "Reinhard heard him out and ordered the ceasefire. Two fleets that had been about to finish a century of war simply halted.",
        blue: [[52, 30], [44, 18], [46, 44]],
        green: [[56, 30], [66, 42]]
      }
    ]
  }
];
