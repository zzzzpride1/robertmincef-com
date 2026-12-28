const altCunningham = {
  "pitch": "A theft at Arasaka Estate leads to an underground investigation and a three-phase boss encounter.",
  "category": "Quest design and implementation",
  "quests": [
    {
      "id": "pandoras-box",
      "title": "Pandora's Box"
    },
    {
      "id": "copy-of-a",
      "title": "Copy of A"
    }
  ],
  "overview": {
    "role": "Quest design and implementation",
    "teamSize": "2 core collaborators",
    "status": "Released",
    "milestones": [
      [
        "Release date",
        "27 December 2026"
      ]
    ],
    "tools": "WolvenKit, WorldBuilder and native Cyberpunk 2077 quest and scene systems",
    "responsibilities": [
      {
        "name": "Robert Mincef",
        "duties": [
          "Quest design, writing, visual scripting, level design and first-person scene implementation."
        ]
      },
      {
        "name": "dnbnhlp",
        "duties": [
          "Boss behavior design, REDscript and TweakXL implementation, equipment abilities and tuning."
        ]
      }
    ]
  },
  "chapters": {
    "design-sample": [
      {
        "kind": "heading",
        "text": "Two routes into Arasaka Estate",
        "anchor": "estate"
      },
      {
        "kind": "text",
        "text": "I designed two infiltration routes with different security risks. The drainage tunnel bypasses the perimeter but puts V under a camera at the exit. The breach in the eastern wall offers a different approach via scaffolding. Players who investigate the main gate can contact Wakako for additional information about getting inside."
      },
      {
        "kind": "text",
        "text": "I laid out the routes, guard patrols and surveillance so V can watch the guards before committing. Raising the alarm costs the optional stealth bonus, but the job can still be completed."
      },
      {
        "kind": "avif",
        "src": "assets/alt-release/Pandoras_Box.avif",
        "poster": "assets/alt-release/Pandoras_Box.jpg",
        "alt": "Arasaka Estate interior. Screenshot by Maxizee.",
        "caption": "Approaching Arasaka Estate in Pandora’s Box. Preview: Maxizee."
      },
      {
        "kind": "mermaid",
        "diagram": "alt-infiltration",
        "title": "Estate entry routes and the front-gate lead",
        "alt": "Players can enter through a monitored drainage tunnel or use scaffolding to reach a breach in the eastern wall. Investigating the main gate leads to another exchange with Wakako.",
        "collapsed": true
      },
      {
        "kind": "heading",
        "text": "An investigation without a fixed route",
        "anchor": "lab"
      },
      {
        "kind": "text",
        "text": "I built the underground lab at Impala Automatics to let players piece together Project Lazarus as they explored. V can scan any four eligible bodies and read any four eligible lab documents. The biometric shard is a separate step: it sends V to the relay and carries the investigation to Arasaka Tower."
      },
      {
        "kind": "text",
        "text": "The records at the Estate suggest Alt Cunningham. In the lab, the cells and forensic evidence let the player discover who Arasaka actually held there. I used the spaces and evidence to deliver that turn rather than explaining it in Wakako’s briefing."
      },
      {
        "kind": "avif",
        "src": "assets/alt-release/Copy_of_A.avif",
        "poster": "assets/alt-release/Copy_of_A.jpg",
        "alt": "Forensic evidence in the Impala Automatics lab. Screenshot by Maxizee.",
        "caption": "Investigating the underground laboratory in Copy of A. Preview: Maxizee."
      },
      {
        "kind": "heading",
        "text": "A duel that turns into a race against recovery",
        "anchor": "boss"
      },
      {
        "kind": "text",
        "text": "I staged the first-person exchange that brings V into combat and wired the arena’s doors, enemy activation and quest progression. dnbnhlp designed and scripted T-Bug’s combat behavior. The two-level arena lets her reposition with smoke, optical camouflage and Sandevistan dashes, while her quickhack choices respond to how V fights."
      },
      {
        "kind": "text",
        "text": "When she retreats and calls reinforcements, the fastest way to limit her recovery is to clear the soldiers. The final phase returns to a direct fight, with more frequent and more dangerous uploads. V can use quickhacks to limit her movement or prevent new uploads, so the encounter changes priorities rather than just raising her Health."
      },
      {
        "kind": "image",
        "src": "assets/alt-release/tower-encounter.jpg",
        "alt": "Maxizee’s custom character holding the Saisei katana.",
        "caption": "Saisei with its blade illuminated.", "credit": { "text": "Media by Maxizee." }
      }
    ],
    "technical-implementation": [
      {
        "kind": "heading",
        "text": "Security that supports stealth and combat",
        "anchor": "security"
      },
      {
        "kind": "text",
        "text": "I connected cameras, Security Areas and guard communities through Cyberpunk’s native Security System. The quest uses the system’s notifications to handle combat transitions instead of running a second detection system."
      },
      {
        "kind": "technical-quest-graph",
        "graph": "alt-gig",
        "title": "Pandora’s Box: interactive quest graph",
        "caption": "Select Estate infiltration for the objectives and Wakako’s messages, or Estate security and combat to see how guards respond. Post-gig cleanup is also in the selector."
      },
      {
        "kind": "heading",
        "text": "Counting evidence across the lab",
        "anchor": "evidence"
      },
      {
        "kind": "text",
        "text": "I used separate read facts for the custom emails and files to count distinct documents. The investigation tracks documents and body scans separately, then checks the shard step before advancing. I built the lab from existing assets and used custom streaming sectors, collision, lighting and fog to integrate it beneath Impala Automatics."
      },
      {
        "kind": "image",
        "src": "assets/alt-release/investigation-nodes.svg",
        "alt": "Quest-phase excerpt showing the body-scan and document counters and the shard-insertion check.",
        "caption": "Scanned bodies and recovered documents are tracked separately."
      },
      {
        "kind": "image",
        "src": "assets/alt-release/tower-arena-overview.webp",
        "alt": "Overhead view of the platforms and floor of the Arasaka Tower arena.",
        "caption": "The Arasaka Tower arena, seen from above."
      },
      {
        "kind": "image",
        "src": "assets/alt-release/lab-observation.jpg",
        "alt": "The laboratory seen through an observation window.",
        "caption": "V can see the lab from the observation room before finding a way inside."
      },
      {
        "kind": "heading",
        "text": "Keeping the first-person interaction in the room",
        "anchor": "scenes"
      },
      {
        "kind": "text",
        "text": "For the shard insertion, I reused a first-person animation and its camera and root motion, placed a new origin marker at the lab device and removed the source Workspot dependency. At the Tower I replaced a longer synchronized interaction that did not fit T-Bug’s seated pose. The shorter interaction let me stage her look toward V before handing control back for combat."
      },
      {
        "kind": "image",
        "src": "assets/alt-release/shard-scene-nodes.svg",
        "alt": "Shard scene excerpt showing the interaction choice, animation, progress bar, and completion fact.",
        "caption": "The progress bar appears while V inserts the shard."
      },
      {
        "kind": "heading",
        "text": "Arena state and cleanup",
        "anchor": "world-state"
      },
      {
        "kind": "text",
        "text": "The combat phase holds the arena soldiers in reserve until the summon. I set their reaction presets individually and restored their normal reactions before sending them into combat. The world-state cleanup also accounts for Never Fade Away: the blasted-door variant belongs to vanilla progression and must not be applied to a player who has not reached that state."
      }
    ],
    "narrative-design": [
      {
        "kind": "heading",
        "text": "From an unrelated contract to Project Lazarus"
      },
      {
        "kind": "text",
        "text": "Pandora’s Box starts with a job from Wakako in North Oak. The stolen data, not the briefing, gives V a reason to follow the second case. Copy of A follows that lead through the laboratory and into Arasaka Tower, at the site where Johnny went looking for Alt. The location makes the connection without requiring the player to settle how much of T-Bug’s intent is still her own."
      }
    ],
    "challenges-iteration-results": [
      {
        "kind": "heading",
        "text": "Equipment designed around the questline"
      },
      {
        "kind": "text",
        "text": "Requiem rewards stealth when aimed and fires explosive hits from the hip. Saisei spends RAM to chain leap attacks, extending the chain during Overclock. Pandemonium’s chain lightning spreads Cyberware Malfunction. These gear mechanics were implemented and tuned with dnbnhlp."
      },
      {
        "kind": "text",
        "text": "The Arasaka Lazarus Mk.1 integrates Soulkiller: activating Overclock converts a nearby eligible enemy, and direct uploads unlock at Tier 3. Soulkiller temporarily turns a living enemy into an ally; the deck rewards successful conversions and ally kills with faster uploads and RAM recovery."
      },
      {
        "kind": "avif",
        "src": "assets/alt-release/Soulkiller_basic.avif",
        "poster": "assets/alt-release/Soulkiller_basic.jpg",
        "alt": "Soulkiller temporarily converts a hostile NPC into an ally.",
        "caption": "Soulkiller turns an enemy into an ally for a limited time.",
        "credit": {
          "text": "Media by dnbnhlp."
        }
      }
    ]
  }
};
