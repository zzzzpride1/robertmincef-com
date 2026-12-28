// Populate the media src and optional caption fields when assets are ready.
const morganBlackhand = {
  "pitch": "V follows Dakota Smith's lead across the Badlands, Rancho Coronado and Dogtown to find three weapons linked to Morgan Blackhand.",
  "category": "Exploration quest",
  "overview": {
    "role": "Quest designer",
    "teamSize": "2 core collaborators",
    "responsibilities": [
      {
        "name": "Robert Mincef",
        "duties": [
          "Creative direction",
          "Narrative design and writing",
          "Quest design and implementation",
          "Environmental storytelling and world building",
          "Weapon concept and gameplay design"
        ]
      },
      {
        "name": "dnbnhlp",
        "duties": [
          "REDscript and TweakXL implementation",
          "Collaborative weapon design and balancing"
        ]
      }
    ],
    "tools": "WolvenKit, WorldBuilder, Cyberpunk 2077's native quest system",
    "milestones": [
      [
        "Initial development",
        "Approximately 4–6 weeks"
      ],
      [
        "Initial release",
        "March 19, 2026"
      ],
      [
        "Latest update",
        "October 26, 2026"
      ]
    ]
  },
  "chapters": {
    "creative-intent": [
      {
        "kind": "text",
        "text": "This started as a weapon skin inspired by OgMisoru's mods. I expanded it into a three-weapon loadout and a quest."
      },
      {
        "slot": "creative-1",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "The complete Morgan Blackhand weapon loadout"
      },
      {
        "slot": "creative-2",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "Individual weapon appearances"
      },
      {
        "slot": "creative-3",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "Representative screenshots of the exploration experience"
      },
      {
        "kind": "heading",
        "text": "Using Blackhand's backstory",
        "level": 3
      },
      {
        "kind": "text",
        "text": "Blackhand's military background informed the weapon concepts. I left his current whereabouts unresolved."
      }
    ],
    "narrative-design": [
      {
        "kind": "heading",
        "text": "Dakota’s lead and the three locations",
        "level": 3
      },
      {
        "kind": "text",
        "text": "I staged the sites with wrecked vehicles, bodies and props, then used shards to explain how the weapons got there."
      },
      {
        "kind": "text",
        "text": "Dakota Smith sends V to investigate a border incident in the Badlands. The first shard points toward Santo Domingo."
      },
      {
        "kind": "text",
        "text": "Blackhand never appears in the quest. The player learns about him through the people and equipment he left behind."
      },
      {
        "kind": "mermaid",
        "diagram": "morgan-narrative-trail",
        "title": "Clues along Blackhand’s trail",
        "collapsed": true,
        "alt": "V follows Dakota’s lead to the Badlands, Rancho Coronado, and Dogtown. Each stop pairs a weapon with a written clue.",
        "caption": ""
      },
      {
        "slot": "narrative-1",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "Dakota Smith's introductory message"
      },
      {
        "slot": "narrative-2",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "The border incident in the Badlands"
      },
      {
        "slot": "narrative-3",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "Examples of authored data shards"
      },
      {
        "slot": "narrative-4",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "Environmental storytelling across the three locations"
      },
      {
        "kind": "heading",
        "text": "Quest title",
        "level": 3,
        "anchor": "title-inspiration"
      },
      {
        "kind": "heading",
        "text": "Sympathy for the Devil — The Rolling Stones",
        "level": 4
      }
    ],
    "design-sample": [
      {
        "kind": "heading",
        "level": 3,
        "text": "Loot objectives",
        "anchor": "quest-sympathy-for-the-devil"
      },
      {
        "kind": "text",
        "text": "V finds Lockstep in the Badlands, Panopticon in Rancho Coronado and Resolution in Dogtown."
      },
      {
        "kind": "mermaid",
        "diagram": "morgan-progression",
        "title": "Quest progression",
        "collapsed": true,
        "alt": "The Badlands trigger starts a five-second timer for Dakota’s message. Opening it activates and tracks the quest.",
        "caption": ""
      },
      {
        "kind": "mermaid",
        "diagram": "morgan-retrieval-flow",
        "title": "Weapon objectives and shard variants",
        "collapsed": true,
        "alt": "The first shard variant appears when the quest starts. The Lockstep and Panopticon inventory checks unlock the next regions. Finding Resolution ends the quest.",
        "caption": ""
      },
      {
        "slot": "gameplay-1",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "Quest progression diagram",
        "presentation": "original"
      },
      {
        "kind": "heading",
        "level": 3,
        "text": "Weapon design"
      },
      {
        "kind": "text",
        "text": "I designed most of the initial iconic abilities. dnbnhlp implemented them, and we balanced the set together."
      },
      {
        "kind": "text",
        "text": "All three weapons benefit from Cool, so players can use the full set without investing in separate perk trees."
      },
      {
        "kind": "heading",
        "level": 4,
        "text": "Lockstep — Lexington"
      },
      {
        "kind": "text",
        "text": "Consecutive hits increase damage and stun potential. The pistol trades fire rate and reload speed for more impact per shot."
      },
      {
        "slot": "gameplay-2",
        "kind": "video",
        "src": "",
        "caption": "",
        "label": "Lockstep gameplay demonstration",
        "poster": "",
        "captions": ""
      },
      {
        "kind": "heading",
        "level": 4,
        "text": "Panopticon — Achilles"
      },
      {
        "kind": "text",
        "text": "While aiming, the rifle's sensor reveals enemies through cover. The rifle fires and reloads more slowly in exchange for precise shots and a sensor that reveals enemies through cover."
      },
      {
        "slot": "gameplay-3",
        "kind": "video",
        "src": "",
        "caption": "",
        "label": "Panopticon sensor ability demonstration",
        "poster": "",
        "captions": ""
      },
      {
        "kind": "heading",
        "level": 4,
        "text": "Resolution — Neurotoxin Knife"
      },
      {
        "kind": "text",
        "text": "Thrown headshots can finish weakened enemies. An execution grants a movement boost and reloads the next firearm V switches to."
      },
      {
        "kind": "text",
        "text": "I added the reload to encourage switching from the knife back to either firearm."
      },
      {
        "slot": "gameplay-4",
        "kind": "video",
        "src": "",
        "caption": "",
        "label": "Resolution execution and weapon-switching demonstration",
        "poster": "",
        "captions": ""
      }
    ],
    "technical-implementation": [
      {
        "kind": "technical-quest-graph",
        "graph": "morgan-blackhand",
        "title": "Interactive quest graph",
        "caption": "In the graph, nodes #35–38 show when each set of evidence becomes available."
      },
      {
        "kind": "heading",
        "text": "Starting the quest and completing objectives",
        "level": 3
      },
      {
        "kind": "text",
        "text": "The Badlands trigger checks the opening conditions and sends Dakota's message after five seconds. Opening the conversation starts and tracks the quest."
      },
      {
        "kind": "text",
        "text": "I scripted an inventory check for each weapon. A successful check completes its journal objective and enables the next one."
      },
      {
        "kind": "quest-graph",
        "graph": "sympathy-for-the-devil"
      },
      {
        "slot": "technical-1",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "Actual quest graph screenshots from WolvenKit",
        "presentation": "original"
      },
      {
        "slot": "technical-2",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "Inventory condition and objective progression examples",
        "presentation": "original"
      },
      {
        "slot": "technical-4",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "In-game quest objective progression",
        "presentation": "original"
      },
      {
        "kind": "heading",
        "text": "World placement",
        "level": 3
      },
      {
        "kind": "text",
        "text": "I built the three discovery sites in WorldBuilder and connected the pickups to the quest graph in WolvenKit."
      },
      {
        "slot": "technical-3",
        "kind": "image",
        "src": "",
        "caption": "",
        "alt": "WorldBuilder environment screenshots",
        "presentation": "original"
      }
    ],
    "challenges-iteration-results": [
      {
        "kind": "heading",
        "level": 3,
        "text": "Version 2.0 and existing saves"
      },
      {
        "kind": "text",
        "text": "The move from an environmental scavenger hunt to tracked objectives affected saves from the first release."
      },
      {
        "kind": "text",
        "text": "Some returning players had already picked up the weapons. Their existing inventories could conflict with the new progression checks."
      },
      {
        "kind": "mermaid",
        "diagram": "morgan-iteration",
        "title": "Version 2.0 quest changes",
        "collapsed": true,
        "alt": "Version 2.0 adds tracked objectives and map markers to the original clue trail."
      },
      {
        "kind": "heading",
        "text": "Selected player feedback",
        "level": 3
      },
      {
        "kind": "quote",
        "text": "“These feel nice and balanced without being overpowered; very well done!”",
        "attribution": "— SevnWolf, Nexus Mods, April 3, 2026"
      },
      {
        "kind": "quote",
        "text": "“I liked the lore and small extra story it provided :)”",
        "attribution": "— Kaoziun, Nexus Mods, March 19, 2026"
      },
      {
        "kind": "heading",
        "level": 3,
        "text": "Project timeline"
      },
      {
        "kind": "timeline",
        "entries": [
          [
            "March 19, 2026:",
            "Initial release as an environmental scavenger hunt."
          ],
          [
            "April 2026:",
            "Player feedback identified difficulties with navigation and clue interpretation."
          ],
          [
            "April 25, 2026:",
            "Version 2.0 introduced structured quest progression."
          ],
          [
            "May 2026:",
            "Players reported progression issues on saves from the original release."
          ],
          [
            "October 26, 2026:",
            "Latest update, version 2.4."
          ]
        ]
      },
      {
        "kind": "heading",
        "level": 3,
        "text": "Nexus Mods statistics"
      },
      {
        "kind": "metrics",
        "entries": [
          [
            "48,713",
            "Unique downloads"
          ],
          [
            "134,136",
            "Total downloads"
          ],
          [
            "197",
            "Endorsements"
          ],
          [
            "18",
            "Mod collections"
          ],
          [
            "3",
            "Community translations"
          ]
        ],
        "caption": "Nexus Mods statistics as of November 27, 2026."
      }
    ]
  },
  "questGraphs": {
    "items": [
      {
        "id": "sympathy-for-the-devil",
        "title": "Sympathy for the Devil quest graph",
        "src": "",
        "caption": "",
        "annotations": []
      }
    ]
  }
};
