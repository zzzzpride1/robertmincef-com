"use strict";
const caseStudies = {
  "pandoras-box": {
    "title": "Pandora’s Box",
    "date": "27 December 2026",
    "iso": "2026-12-27",
    "role": "Quest Designer",
    "image": "assets/alt-release/lab-corridor.jpg",
    "alt": "A corridor in the lab beneath Impala Automatics.",
    "cover": "assets/project-art/alt.png",
    "summary": "Wakako hires V to steal classified data from Arasaka Estate. The investigation leads V to a hidden laboratory beneath Impala Automatics, where an Arasaka experiment went horribly wrong.",
    "quests": [
      [
        "Pandora’s Box",
        "Fixer gig",
        "estate"
      ],
      [
        "Copy of A",
        "Side quest",
        "lab"
      ]
    ],
    "responsibilities": [
      "Wrote Wakako’s briefing, the lab records, and the Columbarium ending. Scripted the transition between Pandora’s Box and Copy of A.",
      "Designed the infiltration routes and placed the Estate’s guards and cameras. Built the lab beneath Impala Automatics and placed the forensic evidence.",
      "Staged and implemented the shard insertion at the lab’s shard reader and the first-person encounter at Arasaka Tower.",
      "Implemented arena access, reinforcement triggers, and post-combat cleanup for the boss encounter."
    ],
    "collab": [
      [
        "dnbnhlp",
        "Designed and scripted T-Bug’s combat behavior. Implemented the equipment abilities and helped balance them."
      ],
      [
        "Nox",
        "Helped design the lab and contributed prefabs."
      ],
      [
        "Nak",
        "Created the cover art and header, and gave playtest feedback."
      ]
    ],
    "media": [
      {
        "id": "estate",
        "clip": "Pandoras_Box"
      },
      {
        "id": "lab",
        "clip": "Copy_of_A"
      },
      {
        "id": "boss",
        "src": "assets/alt-release/tower-encounter.jpg"
      }
    ],
    "tech": [
      {
        "id": "security",
        "title": "Estate security and quest graph",
        "copy": "I used the game’s Security System to coordinate cameras and guards. Raising the alarm cancels Wakako’s stealth bonus, but V can still finish the job.",
        "diagrams": [
          "alt-infiltration"
        ],
        "graphs": [
          "alt-gig"
        ]
      },
      {
        "id": "evidence",
        "title": "Lab investigation",
        "copy": "V can scan any four eligible bodies and read any four eligible lab records, in either order. I gave each custom email and file its own quest fact so opening a document twice doesn't count. A separate quest fact records when V inserts the shard in the lab.",
        "images": [
          "assets/alt-release/investigation-nodes.svg",
          "assets/alt-release/lab-observation.jpg"
        ]
      },
      {
        "id": "scenes",
        "title": "First-person scene implementation",
        "copy": "I moved the animation's origin to the shard reader in the lab and kept the first-person camera and root motion without using the original Workspot. At the Tower, I used a shorter paired animation so T-Bug could turn to face V without leaving her chair.",
        "images": [
          "assets/alt-release/shard-scene-nodes.svg"
        ]
      },
      {
        "id": "world-state",
        "title": "Arena scripting and cleanup",
        "copy": "I set a no-reaction preset on each soldier so combat wouldn’t interrupt their Workspots before T-Bug calls them in. The quest restores their reactions when they join the fight. Killing the reinforcements sooner gives T-Bug less time to heal."
      }
    ],
    "supplemental": {
      "title": "Soulkiller gameplay",
      "clip": "Soulkiller_basic",
      "copy": "Gameplay captured by dnbnhlp."
    }
  },
  "kids-arent-alright": {
    "title": "The Kids Aren’t Alright",
    "date": "10 June 2026",
    "iso": "2026-06-10",
    "role": "Quest Designer",
    "image": "assets/video-posters/AB8Zvmlm3mw.jpg",
    "alt": "V inside NCX Spaceport during The Kids Aren’t Alright.",
    "cover": "assets/project-art/david.png",
    "summary": "V tracks down gear left behind by the Edgerunners, then follows Falco’s trail to a Badlands safehouse and a braindance.",
    "caseSummary": "Two connected quests follow V’s search for the belongings of David Martinez and his crew, ending with a braindance at Falco’s safehouse in the Badlands.",
    "quests": [
      [
        "The Kids Aren’t Alright",
        "Side quest",
        "quest-the-kids-arent-alright"
      ],
      [
        "Running on Empty",
        "Side quest",
        "quest-running-on-empty"
      ]
    ],
    "responsibilities": [
      "Wrote the messages and shards that tell V where the crew’s gear ended up.",
      "Scripted the looting objectives and placed alternate pickups at Totentanz and NCX Spaceport.",
      "Built Falco’s Badlands safehouse and staged the braindance sequence.",
      "Fixed the braindance checkpoint after release so players could save manually again."
    ],
    "collab": [
      [
        "dnbnhlp",
        "Implemented the weapon and cyberware abilities, including David's Gorilla Arms. We balanced the equipment together."
      ],
      [
        "MrBilL61",
        "Advised on quest phases, native scenes and WorldBuilder."
      ]
    ],
    "media": [
      {
        "id": "gameplay-overview",
        "video": "AB8Zvmlm3mw"
      },
      {
        "id": "ncx-spaceport",
        "video": "XGz0NIpBU5I"
      },
      {
        "id": "totentanz",
        "video": "1yNAWARqWS4"
      },
      {
        "id": "david-revolver",
        "video": "jtWLMziRQVw"
      }
    ],
    "tech": [
      {
        "id": "pickup-rules",
        "title": "Alternate pickup locations",
        "copy": "I use quest facts from The Pickup and The Killing Moon to choose where Dynamo and Failsafe appear. If the original spot is inaccessible, V can loot the same weapon outside.",
        "diagrams": [
          "david-dynamo",
          "david-failsafe"
        ]
      },
      {
        "id": "quest-running-on-empty",
        "title": "Quest dependencies and braindance",
        "copy": "V can complete either prerequisite first. At Falco’s safehouse, putting on the headset starts a Workspot animation. A UI Manager node plays the braindance, then a separate scene section shows V standing up before returning control.",
        "graphs": [
          "david-martinez"
        ],
        "diagrams": [
          "david-dependencies",
          "david-braindance"
        ]
      }
    ]
  },
  "sympathy-for-the-devil": {
    "title": "Sympathy for the Devil",
    "date": "19 March 2026",
    "iso": "2026-03-19",
    "role": "Quest Designer",
    "image": "assets/video-posters/lICsNDx9AHw.jpg",
    "alt": "Lockstep, Panopticon, and Resolution displayed together.",
    "cover": "assets/project-art/morgan.png",
    "summary": "A tip from Dakota Smith sends V after three of Morgan Blackhand’s weapons across the Badlands, Rancho Coronado, and Dogtown.",
    "quests": [
      [
        "Sympathy for the Devil",
        "Side quest",
        "quest-sympathy-for-the-devil"
      ]
    ],
    "responsibilities": [
      "Scripted Dakota’s message, the item checks, and when each location’s evidence appears.",
      "Built the three discovery sites in WorldBuilder and wrote the records that connect them.",
      "Added journal objectives and map markers in version 2.0 after players reported losing the trail.",
      "Designed the weapon concepts and balanced the set with dnbnhlp."
    ],
    "collab": [
      [
        "dnbnhlp",
        "Implemented the weapon abilities in REDscript and TweakXL."
      ],
      ["Bill", "Advised on quest and mod structure and helped playtest."],
      ["Kao", "Playtested the mod."]
    ],
    "media": [
      {
        "id": "badlands-footage",
        "video": "lICsNDx9AHw"
      },
      {
        "id": "panopticon",
        "video": "o4RtjH6XRSE"
      },
      {
        "id": "resolution",
        "video": "X_q5RULoviA"
      }
    ],
    "tech": [
      {
        "id": "progression",
        "title": "Quest progression",
        "copy": "Dakota’s message starts the quest. Inventory checks control which objective and shard variant become available next.",
        "graphs": [
          "morgan-blackhand"
        ],
        "diagrams": [
          "morgan-progression",
          "morgan-retrieval-flow",
          "morgan-narrative-trail"
        ]
      },
      {
        "id": "release-history",
        "title": "Version 2.0 and existing saves",
        "copy": "Version 2.0 added journal objectives and map markers while keeping the original shard clues.",
        "diagrams": [
          "morgan-iteration"
        ]
      }
    ],
    "supplemental": {
      "title": "Panopticon ability",
      "video": "49R9dDM2BV4"
    }
  }
};
const projectStyle = {
  "pandoras-box": {focus:"Infiltration and investigation", year:"2026", credit:"Cover artwork by Nak", w:1920,h:1080},
  "kids-arent-alright": {focus:"Quest continuity and cinematics", year:"2026", w:1920,h:1080},
  "sympathy-for-the-devil": {focus:"Exploration and player guidance", year:"2026", w:1920,h:1080}
};
function orderedProjects(){return [...projects].reverse();}
function projectArt(c,cover=false,alt="",eager=false){
 return `<img src="${cover ? c.cover : c.image}" width="1920" height="1080" alt="${escapeHtml(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
function portfolioCards(title,items=orderedProjects()){
 return `<section class="work-shelf" id="work" aria-labelledby="selected-work">
   <h2 id="selected-work" class="section-title">${escapeHtml(title)}</h2>
   <div class="work-grid editorial-grid">${items.map(item=>{
     const c=caseStudies[item.id], style=projectStyle[item.id];
     return `<article class="work-card" data-art="${item.art}"><a href="${caseUrl(item)}">
       <div class="work-image">${projectArt(c,true)}</div>
       <div class="work-description"><p class="work-character">${escapeHtml(item.character)}</p><h3>${escapeHtml(c.title)}</h3>
       <p class="work-role">${style.focus}</p><span class="card-arrow" aria-hidden="true">&rarr;</span></div>
     </a></article>`;
   }).join("")}</div></section>`;
}
function coverFlow(){
 const [alt,david,morgan] = orderedProjects();
 const list = [alt,morgan,david];
 let selected = list[0].id;
 try {
   const previous = sessionStorage.getItem("portfolio-coverflow");
   if(list.some(x=>x.id===previous)) selected = previous;
 } catch {}
 const active = list.findIndex(x=>x.id===selected);
 function position(i){return ["center","right","left"][(i-active+list.length)%list.length];}
 return '<section class="coverflow" data-coverflow data-flow-active="'+selected+'" data-flow-art="'+list[active].art+'" aria-label="Featured projects">'
 + '<div class="flow-stage" data-flow-stage>'
 + list.map((item,i)=>{
   const c=caseStudies[item.id], current=item.id===selected;
   return '<a class="flow-card" data-flow-card="'+item.id+'" data-position="'+position(i)+'" href="'+caseUrl(item)+'" aria-label="'+escapeHtml(c.title)+'"'+(current?'':' tabindex="-1" aria-hidden="true"')+'>'+projectArt(c,true,"",current).replace('loading="lazy"','loading="eager" fetchpriority="low"')+'</a>';
 }).join("")
 + '<button type="button" class="flow-wing flow-wing--left" data-flow-step="-1" aria-label="Previous project"><span aria-hidden="true">&#8249;</span></button>'
 + '<button type="button" class="flow-wing flow-wing--right" data-flow-step="1" aria-label="Next project"><span aria-hidden="true">&#8250;</span></button>'
 + '</div><div class="flow-copy">'
 + list.map(item=>{
   const c=caseStudies[item.id], current=item.id===selected;
   const description=item.art==="alt" ? "V infiltrates Arasaka Estate, then follows the stolen data to an underground lab." : c.summary;
   return '<article data-flow-copy="'+item.id+'"'+(current?'':' inert aria-hidden="true"')+'><p class="flow-character">'+escapeHtml(item.character)+'</p><h2><a href="'+caseUrl(item)+'">'+escapeHtml(c.title)+'</a></h2><p class="flow-description">'+escapeHtml(description)+'</p>'
   +(item.art==="alt"?'<p class="flow-credit">Cover artwork by Nak</p>':'')+'</article>';
 }).join("")
 + '</div><p class="flow-announcement" role="status" aria-atomic="true"></p></section>';
}


function portfolioHome(){
 return `<main id="main" class="shell projects-home project-showcase" tabindex="-1">
  <header class="showcase-caption">
    <h1 class="showcase-title">Projects</h1>
    <p class="intro-note">I design and implement quests, from the first narrative idea to the final playable encounter.</p>
  </header>
  ${coverFlow()}
 </main>`;
}
function portfolioWork(){
 return `<main id="main" class="shell projects-home project-index" tabindex="-1">
  <header class="intro editorial-intro"><h1>Projects</h1><p class="intro-note">Three released projects for <em>Cyberpunk 2077</em>.</p></header>
  ${portfolioCards("Released projects")}
 </main>`;
}
function portfolioAbout(){
 return `<main id="main" class="shell about-portfolio" tabindex="-1">
   <header class="intro editorial-intro"><h1>About</h1><p class="intro-note">Robert Mincef<br>Quest &amp; Technical Designer</p></header>
   <div class="about-columns">
     <section class="about-copy" aria-label="Biography">
       <p>As a kid, I could spend an unreasonable amount of time watching frogs. I was usually restless, but I could sit still for that. At my grandparents’ place, there was a hayloft above the stable. It was warm and dark, and I’d go up there whenever I needed some quiet.</p>
       <p>I spent ten years singing in the children’s choir at the Bucharest National Opera. What I remember most vividly is the wait before a performance, just before the curtain went up. Our conductor also organized a rock concert where I got to sing Queen’s “<em>Love of My Life</em>” as a soloist.</p>
       <p>I wanted to be a doctor when I was little. I eventually studied biochemistry and molecular biology. One of my favorite things about science is how quickly you can go from thinking you understand something to having to start all over again. I could happily spend hours talking about gene therapy.</p>
       <p>Some of my earliest gaming memories are of playing <em>FIFA</em> with my dad. He had the controller. I had the keyboard. I still play on PC.</p>
       <p>Someday, I’d like to write a story about unrequited love. I’d be curious to see how differently people interpret it, depending on whom it reminds them of.</p>
     </section>
     <aside class="about-aside">
       <h2>Contact</h2>${contactLinks({showAddress: true})}
     </aside>
   </div>
 </main>`;
}
function originalMedia(predicate) {
 const b=mediaEntries.find(predicate);
 return b ? fieldBlock(b) : "";
}
function proof(item) {
 if(item.clip) return originalMedia(b=>b.kind==="avif"&&b.src?.endsWith("/"+item.clip+".avif"));
 if(item.video) return originalMedia(b=>b.kind==="youtube"&&b.videoId===item.video);
 if(item.src) return originalMedia(b=>b.kind==="image"&&b.src===item.src);
 return "";
}
function galleryProof(m) {return `<div class="media-item" id="${m.id}" tabindex="-1">${proof(m)}</div>`;}

function caseChapters(item, c) {
 const t=c.tech;
 const media=i=>galleryProof(c.media[i]);
 const d=(...ids)=>ids.map(id=>diagramFigure(diagramsById.get(id),true,graphForDiagram[id])).join("");
 const photo=src=>proof({src});
 const p=text=>"<p>"+escapeHtml(item.art==="alt" ? text.replaceAll("T-Bug","T\u2011Bug") : text)+"</p>";
 const narrative=anchor=>{
   const blocks=altCunningham.chapters["design-sample"];
   const i=blocks.findIndex(b=>b.anchor===anchor);
   return p(blocks[i+1].text);
 };

 // Future clip: add a YouTube entry under projectMedia["pandoras-box"]["bringing-the-dead-back-to-life"][""].
 const arenaFootage=item.art==="alt" && fieldBlocks["bringing-the-dead-back-to-life"]?.find(block=>block.kind==="youtube");
 const labView = '<figure class="alt-lab-view"><div class="alt-lab-view-image"><img src="assets/alt-release/lab-observation.jpg" alt="View through a corridor window toward the director’s desk and a body on the office floor." width="1440" height="810" loading="lazy" decoding="async"><span class="alt-lab-pin alt-lab-pin--desk" aria-hidden="true">1</span><span class="alt-lab-pin alt-lab-pin--body" aria-hidden="true">2</span></div><figcaption><span>First view from the corridor</span><ol><li>Director’s workstation</li><li>Body visible on the office floor</li></ol></figcaption></figure>';
 if(item.art==="alt") return [
   {id:"narrative-design",title:"Narrative design and misdirection",short:"Story",layout:"text",
    copy:'<div class="alt-editorial-copy">'+p("I introduced Alt Cunningham as a tentative match in the stolen data. The records mention Project Lazarus and point V to the lab in Copy of A.")+p("At Impala, the records identify T-Bug as the subject of Project Lazarus: Arasaka used Soulkiller to try to reproduce Alt’s abilities. Later, a Tower log shows input continuing after the operator disconnected. I deliberately left it unclear how much control T-Bug still has over her own actions.")+'</div>'},
   {id:"security",title:"Infiltration & security",short:"Infiltration",layout:"routes",
    copy:narrative("estate")+p(t[0].copy),lead:media(0), after:d("alt-infiltration")},
   {id:"lab-space",title:"Designing a space for investigation",short:"The lab",layout:"routes",
    copy:p("I built the underground lab beneath Impala Automatics in WorldBuilder using existing Cyberpunk 2077 assets, then configured its streaming, lighting and collision. I positioned a corridor window so V could see the body and the director’s workstation before finding a way into the office.")+p("I placed evidence across the lobby, the main lab and the director’s office."),lead:labView,
    after:'<section id="evidence" class="alt-forensic" aria-labelledby="evidence-heading" data-vit-destination tabindex="-1"><div class="alt-editorial-copy"><h3 id="evidence-heading">Reading the evidence</h3>'+p("An email on the director's terminal asks staff to reserve a second holding room for an intake. Another record identifies the intended occupant: V. Elsewhere, a scan shows that a guard’s weapon fired after its safety lock was overridden.")+p("V can scan any four eligible bodies and read any four eligible records, in either order. I gave each custom document its own quest fact so reopening a file doesn't count twice. V inserts the shard in the lab and follows its biometric signature to a relay tower, then to Arasaka Tower.")+'</div><div class="case-media-grid case-media-grid--evidence">'+media(1)+photo(t[1].images[0])+'</div></section>'},
   {id:"scenes",title:"First-person cinematics",short:"Cinematics",layout:"scene",
    copy:p("For the shard insertion, I adapted an existing first-person animation by moving its origin to the lab’s shard reader. I preserved the camera movement and root motion while removing the dependency on the original Workspot.")+p("At the Tower, I replaced a longer paired animation with one that let T-Bug turn to face V without leaving her chair. I timed her gaze so she would look at V just before combat."),lead:photo(t[2].images[0])},
   {id:"returning-to-arasaka-tower",title:"Returning to Arasaka Tower",short:"The Tower",layout:"text",
    copy:'<div class="alt-editorial-copy">'+p("I chose Arasaka Tower for the final confrontation because of its history with Alt Cunningham. In Never Fade Away, Johnny attempts to rescue Alt from Arasaka. Decades later, V returns to the same location to confront another victim of Soulkiller.")+'</div>'},
   {id:"bringing-the-dead-back-to-life",title:"Bringing the dead back to life",short:"Encounter design",layout:"arena",
    copy:p("I wanted players to walk past their future enemies without realizing it.")+p("I placed nine Arasaka soldiers around the arena so they’d look like casualties from an earlier fight.")+p("In phase two, T-Bug brings them back into the fight, and the bodies V walked past on the way in are suddenly threats."),lead:photo("assets/alt-release/tower-arena-overview.webp"),after:arenaFootage ? fieldBlock(arenaFootage) : ""},
   {id:"world-state",title:"Combat scripting",short:"Combat",layout:"text",
    copy:'<div class="encounter-implementation">'+p("In playtesting, gunfire could make a soldier stand up early, even with sight and hearing disabled. I assigned a NoReaction preset to each soldier to prevent nearby combat from interrupting their Workspot animations.")+p("dnbnhlp designed and scripted T-Bug's combat behavior. When T-Bug calls for reinforcements, my quest graph triggers an electrical effect, restores the soldiers’ default reactions and sends them into combat.")+p("Killing the reinforcements sooner gives T-Bug less time to heal.")+'</div>'},
   {id:"columbarium",title:"Giving T‑Bug closure",short:"Columbarium",layout:"text",
    copy:'<div class="alt-editorial-copy">'+p("I wanted to give V a chance to say goodbye to T-Bug, so I wrote a final scene at the Columbarium. I used a scripted LookAt to guide V’s gaze to the memorial plaque.")+p("An undelivered note at the Tower recalls T-Bug telling V to focus. At the Columbarium, her Aristotle quote returns on the plaque. I wanted the final moment to recall the person V knew before the experiment.")+'</div>'},
   {id:"challenges-iteration-results",title:"Equipment & gameplay",short:"Equipment",layout:"gallery",
    copy:'<div id="soulkiller" data-vit-destination tabindex="-1">'+p(altCunningham.chapters["challenges-iteration-results"].find(b=>b.kind==="text"&&b.text.includes("Lazarus Mk.1"))?.text || "")+p("Saisei turns leap attacks into a chain of short teleports. Each extra strike costs 1 RAM, and Overclock raises the limit from two extra strikes to four.")+'</div>',after:'<div class="case-media-grid case-media-grid--matched">'+proof(c.supplemental)+media(2)+'</div>'}
 ];
 if(item.art==="david") return [
   {id:"giving-edgerunners-closure",title:"Giving the Edgerunners closure",short:"Story",layout:"text",
    copy:"<div class=\"david-editorial-copy\">"+p("I wanted a follow-up to Edgerunners that could fit an existing playthrough without changing the anime's ending.")+p("In Over the Edge, V asks about David. I picked up that thread in The Kids Aren’t Alright, where V searches for the crew’s belongings.")+"</div>"},
   {id:"recovery-clues",title:"Following the crew’s trail",short:"The crew’s trail",layout:"comparison",
    copy:'<div id="quest-the-kids-arent-alright" tabindex="-1">'+p("I wrote six shards and the messages across the two quests. The first three shards accompany the weapons, so each pickup tells V something about the person who carried it.")+'</div>',
    after:'<div class="case-evidence-cards david-belongings">'+"<article class=\"case-evidence-card david-belonging\"><h3>Sandy · David Martinez</h3>"+p("Behind Muamar’s garage, I placed David’s revolver alongside a note in Muamar’s voice. He remembers Gloria’s kid before the legend, and what the chrome did to him.")+media(3)+"</article>"+"<article class=\"case-evidence-card david-belonging\"><h3>Failsafe · Lucy</h3>"+p("I chose NCX Spaceport to echo Lucy’s trip to the Moon. The shard beside her pistol is a message to David that never went through. She’s waiting at the spaceport with an empty seat next to her.")+media(1)+"</article>"+"<article class=\"case-evidence-card david-belonging\"><h3>Dynamo · Julio</h3>"+p("A Maelstrom record at Totentanz explains how the gang salvaged Julio’s shotgun after his death and rebuilt its electrical system.")+media(2)+"</article>"+'</div>'},
   {id:"pickup-rules",title:"Designing around player choices",short:"Loot locations",layout:"text",
    copy:"<div class=\"david-editorial-copy\">"+p("Earlier quests can cut off access to the original loot locations. If the Maelstrom deal fell through or key gang members died in The Pickup, V can find Dynamo outside Totentanz. A later update added a placement check for Second Conflict.")+p("I use The Killing Moon’s completion fact to choose where Failsafe appears. Once that quest is complete, V finds it outside NCX Spaceport instead of in the lobby. Each alternate pickup still includes the shard and completes the same objective.")+p("I tested the outside pickups on saves where the club or spaceport lobby was already inaccessible.")+"</div>",
    after:'<div class="david-pickup-diagrams">'+d("david-failsafe","david-dynamo")+'</div>'},
   {id:"quest-running-on-empty",title:"Running on Empty",short:"Running on Empty",layout:"dependency",
    copy:p("Players can complete Over the Edge and The Kids Aren’t Alright in either order. Once both are complete, Falco sends V the location of his stash and Running on Empty opens. The quest can also start on an existing save where Over the Edge is already complete.")+'<div class="david-safehouse" id="falcos-safehouse" tabindex="-1"><h3>Falco’s safehouse</h3>'+p("I adapted an Aldecaldos tent for Falco's Badlands safehouse. I moved it in WorldBuilder, set up collision and lighting, and placed David's Gorilla Arms, the headset and three optional shards. In one of the logs, Falco still checks the rear-view mirror and radio out of habit, even after cleaning out his car.")+'</div>',
    lead:d("david-dependencies")},
   {id:"final-memory",title:"A final memory",short:"The ending",layout:"text",
    copy:'<div class="david-editorial-copy">'+p("I wanted the final reward to be a memory of the people V had spent two quests learning about.")+p("I selected footage from Cyberpunk: Edgerunners and cut it into a braindance, using Scott Buckley’s “Meanwhile” to set the pace of the montage.")+'<p class="david-media-credit">Animated footage: <cite>Cyberpunk: Edgerunners</cite>. Music: <cite>Meanwhile</cite> by Scott Buckley (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>).</p></div>'},
   {id:"braindance-implementation",title:"Implementing the braindance",short:"Braindance",layout:"scene",
    copy:p("The headset starts a native scene that puts V into a Workspot while a UI Manager node plays the BK2 video. A separate scene section plays V's stand-up animation before returning control to the player.")+p("After release, players reported that manual saving was still blocked after the braindance. I traced it to a Section Save Lock that was left enabled. Version 1.1 fixed the lock so it no longer persisted after the scene."),lead:d("david-braindance")},
   {id:"david-equipment",title:"Equipment design and iteration",short:"Equipment",layout:"david-equipment",
    copy:'<div class="david-editorial-copy">'+p("I designed the weapons and Gorilla Arms as a set.")+"<dl class=\"david-equipment\"><div><dt>Sandy</dt><dd>Firing during Sandevistan costs no ammo or stamina. The damage bonus scales with time dilation.</dd></div><div><dt>Failsafe</dt><dd>Hits restore Operating System charge, with a larger refill when the ability is inactive.</dd></div><div><dt>Dynamo</dt><dd>Charged hits and kills build Adrenaline. The charge level and Adrenaline affect the chance of an EMP blast.</dd></div><div><dt>David’s Gorilla Arms</dt><dd>Taking damage or landing normal hits while Relic Punch is ready builds Charge. Charge can refresh Relic Punch or release a knockback blast.</dd></div></dl>"+'<div class="david-equipment-iteration">'+p("After launch, players reported that Failsafe could recharge the Operating System too often. dnbnhlp adjusted the recharge logic in version 1.2. The bonus based on missing charge applies only while the Operating System is inactive.")+'</div></div>'}
 ];
 return [
   {id:"progression",title:"Following Dakota’s lead",short:"The trail",layout:"comparison",
    copy:'<div id="quest-sympathy-for-the-devil" class="morgan-prose" tabindex="-1">'+p("Morgan Blackhand never appears in this quest.")+p("Dakota sends V into the Badlands after receiving intercepted Arasaka communications. I wrote the records at each site from different points of view. Together they trace how the weapons changed hands, without settling what happened to Blackhand.")+'</div>',
    after:'<div class="case-evidence-cards morgan-stops">'+[
      ["Lockstep · Badlands wind farm","I staged the Badlands ambush with two vehicles and six Arasaka bodies near the wind farm gantry. The shard beside Lockstep records a shot through an armored vehicle and tracks a lone heat signature toward Santo Domingo. The survivors agree to blame Militech.",0],
      ["Panopticon · Rancho Coronado","I placed Panopticon and its shard in a Combat Cab garage. The report describes a man with a black cyberarm who left the rifle as payment for passage through the stadium tunnels. He entered Dogtown with a knife strapped to his ankle.",1],
      ["Resolution · Dogtown lookout","A blood trail and a body mark the last stop. The shard records Blackhand confronting Vesper over a leak to Hansen, then cutting contact with his handler. It gives V no new lead on his whereabouts.",2]
    ].map(([title,copy,i])=>'<article class="case-evidence-card"><h3>'+escapeHtml(title)+'</h3>'+p(copy)+media(i)+'</article>').join("")+'</div>'},
   {id:"quest-logic",title:"How the quest advances",short:"Quest logic",layout:"text",
    copy:'<div class="morgan-prose">'+p("The graph checks Dakota’s vanilla intro fact and waits one in-game minute before checking the Badlands trigger. Reaching the area starts a five-second timer for Dakota’s text. Opening her message adds the quest to the journal and tracks the first objective.")+p("At #35, I hid all three shard variants. Opening Dakota’s message enables the Badlands variant at #38. The inventory check for Lockstep then unlocks the Rancho Coronado evidence at #36, and Panopticon unlocks Dogtown at #37. Each check updates the journal.")+'</div>',
    after:'<div class="morgan-diagram-pair">'+d("morgan-progression","morgan-retrieval-flow")+'</div>'},
   {id:"release-history",title:"Player guidance in version 2.0",short:"Version 2.0",layout:"text",
    copy:'<div class="morgan-prose">'+p("I released the three weapons as a scavenger hunt. Players reported losing the trail between pickups, so I added journal objectives and map markers in version 2.0. I kept the original shards for players who wanted to follow the evidence.")+'</div>',
    after:'<div class="morgan-iteration-body"><div class="morgan-comparison">'+
      '<article><h3>Original release</h3><ol><li>Find the scene in the Badlands.</li><li>Read the shard for the next lead.</li><li>Work out where to search next.</li></ol></article>'+
      '<article><h3>Version 2.0</h3><ol><li>Open Dakota’s message to start tracking the quest.</li><li>Use the journal objective and map marker to find the weapon.</li><li>Read the same shard for the story. Having the weapon completes the objective.</li></ol></article>'+
      '</div><div class="morgan-save-note"><h3>Saves from the first release</h3>'+p("One player who updated after looting Lockstep reported being sent back to the Badlands. The current objectives check V’s inventory instead of requiring a new pickup. That check doesn’t cover every older save.")+'</div></div>'},
   {id:"challenges-iteration-results",title:"Designing the weapon set",short:"Weapon design",layout:"gallery",
    copy:'<div class="morgan-prose">'+p("I wanted V to finish a fight with Resolution and return to a loaded gun. All three weapon types use the game’s Cool perk tree, so the pistol, rifle and throwing knife can fit the same build.")+'</div>',
    after:'<div class="morgan-weapon-content"><div class="morgan-weapon-grid">'+[
      ["Lockstep","Lexington","Consecutive hits on the same target build damage and increase the chance of slowing them. The pistol hits harder at the cost of a slower fire rate and reload."],
      ["Panopticon","Achilles","The rifle’s sensor reveals enemies through cover while V aims. Its precise shots come with a slower fire rate and a longer reload."],
      ["Resolution","Neurotoxin Knife","A thrown headshot can execute an eligible enemy at low Health. A kill grants a brief movement boost and reloads the next firearm V switches to within five seconds."]
    ].map(([name,model,copy])=>'<article><h3>'+escapeHtml(name)+'</h3><p class="morgan-model">'+escapeHtml(model)+'</p>'+p(copy)+'</article>').join("")+
      '</div><div class="morgan-demo">'+proof(c.supplemental)+'</div></div>'}
 ];
}
function caseChapter(entry) {
 return '<section class="case-chapter case-chapter--'+entry.layout+'" id="'+entry.id+'" aria-labelledby="'+entry.id+'-heading"'+(["narrative-design","security","lab-space","scenes","returning-to-arasaka-tower","bringing-the-dead-back-to-life","world-state","columbarium"].includes(entry.id)?' data-vit-destination tabindex="-1"':'')+'><div class="case-chapter-main"><div class="case-chapter-copy"><h2 id="'+entry.id+'-heading">'+escapeHtml(entry.title)+'</h2>'+entry.copy+'</div>'+(entry.lead?'<div class="case-chapter-lead">'+entry.lead+'</div>':'')+'</div>'+(entry.after?'<div class="case-chapter-evidence">'+entry.after+'</div>':'')+'</section>';
}
function portfolioCase(item){
 const c=caseStudies[item.id], lead=c.media[0], chapters=caseChapters(item,c);
 return '<main id="main" class="shell work-project case-study" data-project="'+item.id+'" tabindex="-1">'+
  '<a class="back-to-projects" href="?view=projects">All projects</a>'+
  '<div class="case-opening" id="project-overview" data-art="'+item.art+'"><header class="project-lead">'+
    '<p class="project-character">'+escapeHtml(item.character)+' <span aria-hidden="true">/</span> '+projectStyle[item.id].focus+'</p>'+
    '<h1>'+escapeHtml(c.title)+'</h1><p class="project-premise"'+(item.art==="alt"?' id="story" data-vit-destination tabindex="-1"':'')+'>'+escapeHtml(c.caseSummary || c.summary)+'</p>'+
    '<dl class="project-details"><div><dt>Role</dt><dd>'+escapeHtml(c.role)+'</dd></div><div><dt>Released</dt><dd><time datetime="'+c.iso+'">'+escapeHtml(c.date)+'</time></dd></div></dl>'+
    '<div class="project-links"><a href="'+item.release+'" rel="noreferrer">View on Nexus Mods</a></div>'+
  '</header><div class="case-artwork">'+
   (item.art==="alt"?'<figure class="case-still"><img src="assets/alt-release/case-interior.webp" width="1440" height="810" alt="A dimly lit interior with an illuminated doorway and a wall of storage drawers." fetchpriority="high" decoding="async"><figcaption>Pandora’s Box, from the Nexus Mods release gallery.</figcaption></figure>':item.art==="morgan"?'<figure class="case-still"><img src="assets/morgan-release/blackhand-loadout.png" alt="'+escapeHtml(c.alt)+'" fetchpriority="high" decoding="async"><figcaption>The three weapons in Blackhand’s loadout.</figcaption></figure>':galleryProof(lead).replace('loading="lazy"', 'fetchpriority="high"'))+
  '</div></div>'+
  '<nav class="project-jump case-toc" aria-label="On this page"><a href="#responsibilities">Responsibilities</a>'+
   chapters.map(e=>'<a href="#'+e.id+'">'+escapeHtml(e.short)+'</a>').join("")+'</nav>'+
  '<section class="case-ownership" aria-labelledby="responsibilities"><div><h2 id="responsibilities">Responsibilities</h2><ul class="role-list">'+
   c.responsibilities.map(txt=>'<li>'+escapeHtml(txt)+'</li>').join("")+'</ul></div>'+
   '<div><h2 id="credits">Collaborators</h2><dl class="collaboration">'+c.collab.map(([name,txt])=>'<div><dt>'+escapeHtml(name)+'</dt><dd>'+escapeHtml(txt)+'</dd></div>').join("")+'</dl>'+
   '<h3>Released quests</h3><ul class="released-quests">'+c.quests.map(([name,type,dest])=>'<li><a href="#'+dest+'">'+escapeHtml(name)+'</a> <span>'+escapeHtml(type)+'</span></li>').join("")+'</ul></div></section>'+
  '<div id="design-sample"><div id="technical-implementation" class="case-chapters">'+chapters.map(caseChapter).join("")+'</div></div>'+
  projectPager(item)+mediaDialog()+'</main>';
}
;
"use strict";

const projects = [
  {
    id: "sympathy-for-the-devil", art: "morgan", character: "Morgan Blackhand",
    status: "Released", type: "Exploration quest",
    pitch: morganBlackhand.pitch, editorial: morganBlackhand,
    release: "https://www.nexusmods.com/cyberpunk2077/mods/28305",
  },
  {
    id: "kids-arent-alright", art: "david", character: "David Martinez",
    status: "Released", type: "Two connected quests",
    pitch: davidMartinez.pitch, editorial: davidMartinez,
    release: "https://www.nexusmods.com/cyberpunk2077/mods/29097",
  },
  {
    id: "pandoras-box", art: "alt", character: "Alt Cunningham",
    status: "Released", date: "27 December 2026", title: "Alt Cunningham – Pandora’s Box", type: "Infiltration & investigation",
    release: "https://www.nexusmods.com/cyberpunk2077/mods/31654",
    pitch: altCunningham.pitch, editorial: altCunningham,
  },
];

const fieldChapters = [
  {id: "creative-intent", title: "Project influences and scope"},
  {id: "narrative-design", title: "Story and quest progression"},
  {id: "design-sample", title: "Quest & gameplay design"},
  {id: "technical-implementation", title: "Quest and scene implementation"},
  {id: "challenges-iteration-results", title: "Development and release history"},
];

const fieldQuests = {
  "sympathy-for-the-devil": [
    {id: "sympathy-for-the-devil", title: "Sympathy for the Devil", media: []},
  ],
  "kids-arent-alright": [
    {id: "the-kids-arent-alright", title: "The Kids Aren't Alright", media: []},
    {id: "running-on-empty", title: "Running on Empty", media: []},
  ],
  "pandoras-box": altCunningham.quests,
};

const params = new URLSearchParams(location.search);
const legacyProject = projects.find(({id}) => location.hash === "#project-" + id || location.hash === "#" + id)?.id;
const requestedProject = params.get("project") || legacyProject;
if (legacyProject && !params.has("project")) {
  const canonical = "?project=" + legacyProject;
  try {
    history.replaceState(null, "", canonical);
  } catch {
    // File previews can restrict URL changes through the history API.
    location.replace(canonical);
  }
}
const project = projects.find(({id}) => id === requestedProject);
// Older ?view=work URLs use the same Cover Flow as the homepage.
const view = project ? "case" : params.get("view") === "about" ? "about" : "home";
const fieldBlocks = project ? chaptersWithVideo(project.editorial.chapters, projectMedia[project.id] || {}, project.art) : {};
const activeQuests = project ? fieldQuests[project.id] : [];
const mediaEntries = Object.values(fieldBlocks).flat();
const conceptualDiagrams = mediaEntries.filter(block => block.kind === "mermaid" && /^[a-z0-9-]+$/.test(block.diagram) &&
    Object.hasOwn(diagramDimensions, block.diagram))
  .map(({diagram, title, alt, caption}) => ({id: diagram, title, alt, caption, src: "assets/diagrams/" + diagram + ".svg?v=polish23"}));
const diagramsById = new Map(conceptualDiagrams.map(diagram => [diagram.id, diagram]));
const questGraphs = (project?.editorial?.questGraphs?.items || [])
  .filter(graph => mediaPath(graph.src) && /\.(png|svg)$/i.test(graph.src));
const graphPlacements = new Set(mediaEntries.filter(block => block.kind === "quest-graph").map(block => block.graph));

function chaptersWithVideo(chapters, placements, artwork) {
  const merged = {...chapters};
  const videos = entries => (entries || []).map(entry => ({
    kind: "youtube", artwork, poster: "assets/video-posters/" + entry.videoId + ".jpg", ...entry,
  }));
  for (const [chapter, slots] of Object.entries(placements)) {
    merged[chapter] = [
      ...videos(slots[""]),
      ...(chapters[chapter] || []).flatMap(block => {
        const replacements = slots[block.slot];
        if (!replacements) return [block];
        return [...videos(replacements), ...(block.src || block.videoId ? [block] : [])];
      }),
    ];
  }
  return merged;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function caseUrl(item) {
  return "?project=" + item.id;
}

const active = value => view === value || (value === "work" && view === "case") ? ' aria-current="page"' : "";
const arrow = '<span class="arrow" aria-hidden="true">↗</span>';

function image(item, className = "", eager = false) {
  return `<span class="cover ${className}" data-art="${item.art}">
    <img src="assets/${item.art}.webp" width="1440" height="1080" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
    <span class="cover-label">Cover artwork</span>
  </span>`;
}

function gallery(items) {
  return `<div class="gallery">${items.map(item => `<article class="project-tile">
    <a class="tile-link" href="${caseUrl(item)}">
      ${image(item)}
      <div class="tile-heading"><h3>${item.character}</h3>${arrow}</div>
      <p class="tile-title">${fieldQuests[item.id].map(quest => escapeHtml(quest.title)).join(" · ")}</p>
    </a>
    <p class="tile-meta">${item.status} <span aria-hidden="true">/</span> ${item.type}</p>
  </article>`).join("")}</div>`;
}

function header() {
  return `<header class="site-header">
    <div class="shell mast">
      <a class="brand" href="./" aria-label="Robert Mincef, introduction">
        <span>Robert Mincef</span>
      </a>
      <nav class="primary" aria-label="Primary">
        <a href="?view=projects"${active("home")}>Projects</a>
        <a href="?view=about"${active("about")}>About</a>
      </nav>
    </div>
  </header>`;
}

function contactLinks({showAddress = false} = {}) {
  const links = [];
  const {email, linkedin, cv} = portfolioConfig;
  links.push(["Nexus Mods profile", "https://www.nexusmods.com/profile/sinofpride1"]);
  if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) links.push([showAddress ? email : "Email", "mailto:" + email.split("@").map(encodeURIComponent).join("@")]);
  if (/^https:\/\/(?:[a-z]{2}\.|www\.)?linkedin\.com\/in\/[\w%-]+\/?$/i.test(linkedin)) links.push(["LinkedIn", linkedin]);
  const cvPath = mediaPath(cv);
  if (cvPath && /\.pdf$/i.test(cvPath)) links.push(["Download CV", cvPath, " download"]);
  return links.length ? `<ul class="contact-links">${links.map(([label, url, attributes = ""]) =>
    `<li><a href="${escapeHtml(url)}"${attributes}>${escapeHtml(label)}</a></li>`).join("")}</ul>` : "";
}

function footer() {
  return `<footer class="shell site-footer">
    <p><a href="?view=projects">Robert Mincef</a></p>
    ${contactLinks()}
  </footer>`;
}

function home() {
  return `<main id="main" tabindex="-1" class="shell">
    <section class="home-hero">
      <div class="home-intro">
        <p class="eyebrow">Independent quest designer</p>
        <h1>Robert Mincef</h1>
        <p class="hero-lead">I design and implement original quests for Cyberpunk 2077, combining narrative design, gameplay scripting and in-engine implementation.</p>
      </div>
    </section>
    <section class="home-work" aria-labelledby="home-work-heading">
      <div class="section-head"><h2 id="home-work-heading">Selected work</h2></div>
      ${gallery(projects)}
    </section>
  </main>`;
}

function work() {
  return `<main id="main" tabindex="-1" class="shell work">
    <div class="work-head">
      <h1>Portfolio</h1>
      <p>Five original quests across three projects in <em>Cyberpunk 2077</em>, built in collaboration with dnbnhlp.</p>
    </div>
    ${gallery(projects)}
  </main>`;
}

function roleCredits() {
  return `<dl class="credits">
    <div><dt>Robert Mincef</dt><dd>Creative direction, quest design and quest implementation</dd></div>
    <div><dt>dnbnhlp</dt><dd>Gameplay scripting and tuning in REDscript and TweakXL</dd></div>
  </dl>`;
}

function about() {
  const contact = contactLinks();
  return `<main id="main" tabindex="-1" class="shell about">
    <p class="eyebrow">Quest &amp; Technical Designer</p>
    <h1>About me</h1>
    <div class="about-grid">
      <p class="about-lead">I design and implement quests for <em>Cyberpunk 2077</em>.</p>
      <div class="copy">
        <p>My work includes branching objectives, environmental storytelling, level layout and first-person cinematics. I build and script these projects in Cyberpunk 2077 using WolvenKit and WorldBuilder.</p>
        <p>I spent ten years in the Bucharest National Opera’s children’s choir and performed as a soloist in rock shows.</p>
        <h2>Collaboration</h2>
        ${roleCredits()}
        <section class="about-education" aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          <ul>
            <li>Bachelor’s degree in Biochemistry</li>
            <li>Master’s degree in Biochemistry and Molecular Biology</li>
          </ul>
        </section>
        ${contact ? `<section aria-labelledby="contact-heading"><h2 id="contact-heading">Contact</h2>${contact}</section>` : ""}
      </div>
    </div>
  </main>`;
}

const graphForDiagram = {"alt-infiltration":"alt-gig","david-dependencies":"david-martinez","morgan-retrieval-flow":"morgan-blackhand"};
function diagramFigure(diagram, showTitle = true, graph = "") {
  if (!diagram) return "";
  const [width,height] = diagramDimensions[diagram.id];
  const evidence = graph ? mediaEntries.find(b=>b.kind==="technical-quest-graph"&&b.graph===graph) : null;
  let html = '<figure class="quest-figure mermaid-figure"'+(graph==="alt-gig"?' id="quest-graph" data-vit-destination tabindex="-1"':'')+'>'
    +(showTitle ? '<figcaption>'+escapeHtml(diagram.title)+'</figcaption>' : '')
    +'<div class="diagram-surface'+(evidence?' diagram-surface--graph':'')+'">'
    +'<button type="button" class="mermaid-trigger" data-mermaid-open="'+diagram.id+'" aria-label="Enlarge diagram: '+escapeHtml(diagram.title)+'" aria-describedby="description-'+diagram.id+'">'
    +'<img src="'+diagram.src+'" alt="" width="'+Math.ceil(width)+'" height="'+Math.ceil(height)+'" style="--diagram-natural-width:'+width+'px;aspect-ratio:'+width+' / '+height+'" loading="lazy" decoding="async"></button>';
  if(evidence) html += '<button type="button" class="diagram-corner" data-case-graph="'+graph+'" data-graph-title="'+escapeHtml(evidence.title)+'" aria-haspopup="dialog" aria-label="Quest graph: '+escapeHtml(evidence.title)+'">Quest graph <span aria-hidden="true">&#8599;</span></button>';
  html += '</div><p class="diagram-description" id="description-'+diagram.id+'">'+escapeHtml(diagram.alt)+'</p>'
    +(diagram.caption ? '<p class="graph-caption">'+escapeHtml(diagram.caption)+'</p>' : '')
    +(evidence?.caption ? '<p class="graph-caption">'+escapeHtml(evidence.caption)+'</p>' : '');
  return html+'</figure>';
}

function mediaPath(value) {
  // Optional assets in the local preview are confined to the assets directory.
  return typeof value === "string" && /^assets\/(?:[a-z\d_-]+\/)*[a-z\d_.-]+\.[a-z\d]+$/i.test(value) ? value : "";
}

function mediaCredit(credit) {
  const link = typeof credit.url === "string" && /^https:\/\//i.test(credit.url)
    ? ` <a href="${escapeHtml(credit.url)}" rel="noreferrer">${escapeHtml(credit.url)}</a>` : "";
  return `<p class="media-credit">${escapeHtml(credit.text)}${link}</p>`;
}

function mediaContent(entry, index) {
  const mediaSource = mediaPath(entry.src);
  const src = mediaSource.endsWith("-nodes.svg") ? mediaSource + "?v=palette21" : mediaSource;
  const poster = mediaPath(entry.poster);
  const caption = typeof entry.caption === "string" ? entry.caption.trim() : "";
  const videoLabel = typeof entry.label === "string" && entry.label.trim() || caption || "Gameplay video";
  const alt = typeof entry.alt === "string" ? entry.alt.trim() : "";
  let content = "";
  if (entry.kind === "image" && src && alt) {
    content = `<button class="media-image" type="button" data-lightbox="${index}" aria-label="Enlarge image: ${escapeHtml(alt)}">
      <img src="${src}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async"></button>`;
  }
  if (entry.kind === "avif" && src && poster && alt) {
    content = '<button class="gameplay-surface" type="button" aria-pressed="false" aria-label="Gameplay animation: '+escapeHtml(videoLabel)+'" data-clip="'+src+'" data-poster="'+poster+'">'
      + '<img class="gameplay-preview" src="'+poster+'" width="800" height="450" alt="'+escapeHtml(alt)+'" loading="lazy" decoding="async">'
      + '<span class="surface-control" aria-hidden="true">▶</span></button>';
  }
  if (entry.kind === "video" && src) {
    const track = mediaPath(entry.captions);
    content = `<video controls playsinline preload="none" aria-label="${escapeHtml(videoLabel)}"${poster ? ` poster="${poster}"` : ""}>
      <source src="${src}">${track ? `<track kind="captions" srclang="en" label="English" src="${track}">` : ""}</video>`;
  }
  if (entry.kind === "youtube" && /^[\w-]{11}$/.test(entry.videoId)) {
    const posterSrc = poster || "assets/" + (entry.artwork || project.art) + ".webp";
    content = `<div class="youtube-frame">
      <button class="youtube-poster" type="button" data-video="${index}" aria-label="Play video: ${escapeHtml(videoLabel)}">
        <img src="${posterSrc}" alt="" loading="lazy" decoding="async">
        <span class="youtube-play" aria-hidden="true">▶</span>
      </button>
    </div>`;
  }
  const credit = content && entry.credit ? mediaCredit(entry.credit) : "";
  return content ? `<figure class="media-figure${entry.presentation === "original" ? " media-figure--original" : ""}">${content}${caption || credit ? `<figcaption>${escapeHtml(caption)}${credit}</figcaption>` : ""}</figure>` : "";
}

function mediaDialog() {
  return `<dialog class="media-dialog media-dialog--fullscreen" aria-label="Expanded media">
    <div class="lightbox-toolbar">
      <div class="lightbox-controls" role="group" aria-label="Zoom">
        <button type="button" data-zoom="out" aria-label="Zoom out">−</button>
        <button type="button" data-zoom="reset" aria-label="Reset zoom"><output aria-live="polite">100%</output></button>
        <button type="button" data-zoom="in" aria-label="Zoom in">+</button>
      </div>
      <form method="dialog"><button type="submit" autofocus>Close <span aria-hidden="true">×</span></button></form>
    </div>
    <div class="lightbox-viewport" tabindex="0" role="region" aria-label="Media viewport. Scroll to pan when zoomed.">
      <figure class="lightbox-image"><img alt=""><figcaption></figcaption></figure>
    </div>
  </dialog>`;
}

function projectPager(item) {
  const others = [...projects].reverse().filter(p => p !== item);
  return `<nav class="project-pager" aria-label="Other projects">${others.map(p =>
    `<a href="${caseUrl(p)}"><div><span class="eyebrow">${escapeHtml(p.character)}</span><strong>${escapeHtml(caseStudies[p.id].title)}</strong></div></a>`).join("")}</nav>`;
}

function fieldBlock(block) {
  if (block.kind === "text") return `<p>${escapeHtml(block.text)}</p>`;
  if (block.kind === "list") return `<ul class="field-list">${block.items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  if (block.kind === "credit") return mediaCredit(block.credit);
  if (block.kind === "heading") {
    const tag = block.level === 4 ? "h4" : "h3";
    const anchor = block.anchor ? ` id="${escapeHtml(block.anchor)}"` : "";
    return `<${tag}${anchor}>${escapeHtml(block.text)}</${tag}>`;
  }
  if (block.kind === "timeline") return `<ul class="project-timeline">${block.entries.map(([date, note]) =>
    `<li><strong>${escapeHtml(date)}</strong> ${escapeHtml(note)}</li>`).join("")}</ul>`;
  if (block.kind === "metrics") return `<dl class="community-metrics">${block.entries.map(([value, label]) =>
    `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
    <p class="community-caption">${escapeHtml(block.caption)}</p>`;
  if (block.kind === "quote") return `<figure class="community-quote">
    <blockquote><p>${escapeHtml(block.text)}</p></blockquote>
    <figcaption>${escapeHtml(block.attribution)}</figcaption>
  </figure>`;
  if (block.kind === "mermaid") {
    const diagram = diagramsById.get(block.diagram);
    if (!block.collapsed || !diagram) return diagramFigure(diagram);
    return `<details class="diagram-disclosure">
      <summary>${escapeHtml(diagram.title)}<span class="case-topic-toggle" aria-hidden="true"></span></summary>
      ${diagramFigure(diagram, false)}
    </details>`;
  }
  if (block.kind === "quest-graph") return questGraphs.filter(graph => graph.id === block.graph ||
    (graph.parent === block.graph && !graphPlacements.has(graph.id))).map(graph => `
    <figure class="graph-entry">
      <figcaption>${escapeHtml(graph.title)}</figcaption>
      ${graph.caption ? `<p>${escapeHtml(graph.caption)}</p>` : ""}
      <button type="button" class="text-link graph-expand" data-quest-graph="${escapeHtml(graph.id)}"
        aria-label="Open quest graph: ${escapeHtml(graph.title)}">Open quest graph ${arrow}</button>
    </figure>`).join("");
  return mediaContent(block, mediaEntries.indexOf(block));
}

function fieldMaterial(blocks) {
  return blocks.map(fieldBlock).join("");
}

function chapterNumber(index) {
  return String(index + 1).padStart(2, "0");
}

const proseKinds = new Set(["text", "heading", "timeline", "metrics", "quote", "credit", "list"]);

function chapterPair(entries, title) {
  const prose = fieldMaterial(entries.filter(block => proseKinds.has(block.kind)));
  const media = fieldMaterial(entries.filter(block => !proseKinds.has(block.kind) && block.kind !== "technical-quest-graph"));
  const technicalGraphs = entries.filter(block => block.kind === "technical-quest-graph").map(block => {
    if (!/^[a-z0-9-]+$/.test(block.graph)) return "";
    return `<details class="technical-graph-disclosure" data-technical-graph="${block.graph}">
      <summary>${escapeHtml(block.title)}<span class="case-topic-toggle" aria-hidden="true"></span></summary>
      <p class="technical-graph-intro">${escapeHtml(block.caption)}</p>
      <p class="technical-graph-status" role="status">Loading quest graph…</p>
      <div data-technical-graph-host></div>
    </details>`;
  }).join("");
  return `<div class="field-blocks field-split">
    <div class="field-copy">${prose}</div>
    ${media ? `<div class="field-section-media" role="group" aria-label="${escapeHtml(title)} media">${media}</div>` : ""}
  </div>${technicalGraphs}`;
}

function accordionControls(label) {
  return `<div class="case-topic-controls" role="group" aria-label="${escapeHtml(label)}">
    <button type="button" class="text-link" data-topics="expand">Expand all</button>
    <button type="button" class="text-link" data-topics="collapse">Collapse all</button>
  </div>`;
}

function fieldChapter({id, title, openTopics = false}) {
  const introduction = [];
  const topics = [];
  let entries = introduction;
  for (const block of fieldBlocks[id] || []) {
    if (block.kind === "heading" && block.level !== 4) {
      entries = [];
      topics.push({heading: block, entries});
    } else entries.push(block);
  }
  const heading = `<h2 id="${id}-title"><span class="chapter-title">${title}</span></h2>`;
  return `<section class="case-section field-section" id="${id}" aria-labelledby="${id}-title" tabindex="-1">
    <header class="case-chapter-head">${heading}${accordionControls("Subsection controls for " + title)}</header>
    ${chapterPair(introduction, title)}
    ${topics.map(({heading, entries}) => `<details class="case-topic"${openTopics ? " open" : ""}${heading.anchor ? ` id="${escapeHtml(heading.anchor)}"` : ""}>
      <summary><h3>${escapeHtml(heading.text)}</h3><span class="case-topic-toggle" aria-hidden="true"></span></summary>
      ${chapterPair(entries, heading.text)}
    </details>`).join("")}
  </section>`;
}

function detailedOverview(overview) {
  return `<div><dt>Role</dt><dd>${escapeHtml(overview.role)}</dd></div>
    <div><dt>Team size</dt><dd>${escapeHtml(overview.teamSize)}</dd></div>
    <div><dt>Responsibilities</dt><dd>
      ${overview.responsibilities.map(({name, duties}) => `<div class="project-credit"><strong>${escapeHtml(name)}</strong>
        <ul>${duties.map(duty => `<li>${escapeHtml(duty)}</li>`).join("")}</ul></div>`).join("")}
    </dd></div>
    <div><dt>Tools</dt><dd>${escapeHtml(overview.tools)}</dd></div>
    ${overview.milestones.map(([label, date]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(date)}</dd></div>`).join("")}${overview.status ? `
    <div><dt>Project status</dt><dd>${escapeHtml(overview.status)}</dd></div>` : ""}`;
}

function fieldCaseStudy(item) {
  const overview = fieldBlocks["project-overview"] || [];
  const overviewProse = fieldMaterial(overview.filter(block => block.kind === "text"));
  const overviewMedia = fieldMaterial(overview.filter(block => block.kind !== "text"));
  return `<main id="main" tabindex="-1" class="shell case-study field-case"${item.editorial ? ' data-project="' + item.id + '"' : ""}>
    <a class="back-link" href="?view=projects"><span aria-hidden="true">←</span> All work</a>
    <div class="case-reading">
    <section class="field-overview field-split" id="project-overview" aria-labelledby="overview-title" tabindex="-1">
      <div class="field-overview-copy">
        <header class="case-intro">
          <p class="eyebrow">Cyberpunk 2077 <span aria-hidden="true">/</span> ${item.editorial?.category ?? item.type}</p>
          <h1>${item.character}</h1>
          <p class="hero-lead">${item.pitch}</p>
          <div class="quest-list">
            <span class="eyebrow">${item.editorial && activeQuests.length === 1 ? "Quest" : "Quests"}</span>
            <ul>${activeQuests.map(quest => `<li>${escapeHtml(quest.title)}</li>`).join("")}</ul>
          </div>
        </header>
        <h2 id="overview-title">Project overview</h2>
        <dl class="field-facts">
          ${detailedOverview(item.editorial.overview)}
          ${item.editorial.overview.status ? "" : `<div><dt>Project status</dt><dd>${item.status}</dd></div>`}
          ${item.release ? `<div><dt>Nexus Mods link</dt><dd><a href="${item.release}" rel="noreferrer">View on Nexus Mods ${arrow}</a></dd></div>` : ""}
        </dl>
        ${overviewProse}
      </div>
      <div class="field-overview-media">
        ${overviewMedia}
        <button class="media-image cover-lightbox" type="button" data-cover-lightbox aria-label="Enlarge cover artwork: ${item.character}">
          ${image(item, "case-cover", true)}
        </button>
      </div>
    </section>
    ${accordionControls("Subsection controls for the whole project")}
    ${fieldChapters.map(fieldChapter).join("")}
    ${projectPager(item)}
    </div>
    ${mediaDialog()}
  </main>`;
}

const views = {home: portfolioHome, about: portfolioAbout, case: () => portfolioCase(project)};
document.getElementById("portfolio").innerHTML = header() + views[view]() + footer();
if (questGraphs.length) mountQuestGraphExplorer(questGraphs);
if (conceptualDiagrams.length) mountQuestGraphExplorer(conceptualDiagrams, {conceptual: true});

for (const button of document.querySelectorAll("[data-clip]")) {
  button.addEventListener("click", () => {
    const playing = button.getAttribute("aria-pressed") !== "true";
    button.querySelector("img").src = playing ? button.dataset.clip : button.dataset.poster;
    button.setAttribute("aria-pressed", String(playing));
    button.querySelector(".surface-control").textContent = playing ? "❚❚" : "▶";
  });
}

const technicalGraphAssets = new Map();

function loadTechnicalGraphAsset(url, stylesheet = false) {
  if (!technicalGraphAssets.has(url)) {
    const loading = new Promise((resolve, reject) => {
      const asset = document.createElement(stylesheet ? "link" : "script");
      asset.onload = resolve;
      asset.onerror = () => {
        asset.remove();
        reject(new Error("Could not load " + url));
      };
      if (stylesheet) {
        asset.rel = "stylesheet";
        asset.href = url;
      } else asset.src = url;
      document.head.append(asset);
    }).catch(error => {
      technicalGraphAssets.delete(url);
      throw error;
    });
    technicalGraphAssets.set(url, loading);
  }
  return technicalGraphAssets.get(url);
}

for (const disclosure of document.querySelectorAll("[data-technical-graph]")) {
  const host = disclosure.querySelector("[data-technical-graph-host]");
  const status = disclosure.querySelector(".technical-graph-status");
  let pending = false;
  disclosure.addEventListener("toggle", async () => {
    if (!disclosure.open || pending || host.dataset.ready) return;
    pending = true;
    status.textContent = "Loading quest graph…";
    const graph = disclosure.dataset.technicalGraph;
    try {
      await Promise.all([
        loadTechnicalGraphAsset("technical-quest-graph.css?v=light-viewer", true),
        loadTechnicalGraphAsset("technical-quest-graph.js?v=motion19"),
        loadTechnicalGraphAsset("assets/quest-graphs/" + graph + ".js"),
      ]);
      if (disclosure.open) {
        window.mountTechnicalQuestGraph(host, window.fieldNotesQuestGraphs[graph]);
        status.remove();
        host.dataset.ready = "true";
      }
    } catch {
      host.replaceChildren();
      status.textContent = "The quest graph could not be loaded. Close and reopen to retry.";
    } finally {
      pending = false;
    }
  });
}

const title = (project ? caseStudies[project.id].title + " / " + project.character : null) || (view === "work" ? "Projects" : view === "about" ? "About" : "");
const description = (project ? caseStudies[project.id].summary : null) || (view === "work" ?
  "Quest design and implementation case studies for three independent Cyberpunk 2077 projects." :
  view === "about" ? "Robert Mincef's quest design, implementation and collaboration credits." :
  document.querySelector('meta[name="description"]').content);
if (title) document.title = title + " | Robert Mincef";
document.querySelector('meta[name="description"]').content = description;
document.querySelector('meta[property="og:title"]').content = document.title;
document.querySelector('meta[property="og:description"]').content = description;
const socialMedia = caseStudies[project?.id || "pandoras-box"];
const publicIndex = /^https:\/\//i.test(portfolioConfig.publicIndex) ? portfolioConfig.publicIndex : location.href;
document.querySelector('meta[property="og:image"]').content = new URL(socialMedia.image, publicIndex).href;
document.querySelector('meta[property="og:image:alt"]').content = socialMedia.alt;

const dialog = document.querySelector(".media-dialog");
if (dialog) {
  const imageFrame = dialog.querySelector(".lightbox-image");
  const imageNode = imageFrame.querySelector("img");
  const viewport = dialog.querySelector(".lightbox-viewport");
  const zoomLabel = dialog.querySelector("output");
  let zoom = 1;

  function setZoom(value) {
    zoom = Math.max(1, Math.min(4, value));
    viewport.style.setProperty("--lightbox-zoom", zoom);
    zoomLabel.value = Math.round(zoom * 100) + "%";
    dialog.querySelector('[data-zoom="out"]').disabled = zoom === 1;
    dialog.querySelector('[data-zoom="in"]').disabled = zoom === 4;
  }

  for (const control of dialog.querySelectorAll("[data-zoom]")) {
    control.addEventListener("click", () => {
      const left = (viewport.scrollLeft + viewport.clientWidth / 2) / zoom;
      const top = (viewport.scrollTop + viewport.clientHeight / 2) / zoom;
      const command = control.dataset.zoom;
      setZoom(command === "reset" ? 1 : zoom + (command === "in" ? 0.5 : -0.5));
      viewport.scrollTo(left * zoom - viewport.clientWidth / 2, top * zoom - viewport.clientHeight / 2);
    });
  }

  function openLightbox(trigger) {
    setZoom(1);
    dialog.showModal();
    viewport.scrollTo(0, 0);
    dialog.addEventListener("close", () => {
      imageNode.removeAttribute("src");
      trigger.focus({preventScroll: true});
    }, {once: true});
  }

  for (const button of document.querySelectorAll("[data-lightbox], [data-cover-lightbox]")) {
    button.addEventListener("click", () => {
      const entry = mediaEntries[Number(button.dataset.lightbox)];
      imageNode.src = button.querySelector("img").src;
      imageNode.alt = entry?.alt || project.character + " cover artwork";
      const caption = imageFrame.querySelector("figcaption");
      caption.textContent = entry?.caption || imageNode.alt;
      if (entry?.credit) caption.insertAdjacentHTML("beforeend", mediaCredit(entry.credit));
      openLightbox(button);
      window.expandPortfolioMedia?.(button.querySelector("img"), imageNode, viewport);
    });
  }

}

const videoTriggers = new WeakMap();
for (const button of document.querySelectorAll("[data-video]")) {
  button.addEventListener("click", () => {
    const entry = mediaEntries[Number(button.dataset.video)];
    const player = document.createElement("iframe");
    const playback = new URLSearchParams({autoplay: "1", playsinline: "1"});
    if (Number.isInteger(entry.start) && entry.start > 0) playback.set("start", entry.start);
    player.src = "https://www.youtube-nocookie.com/embed/" + entry.videoId + "?" + playback;
    player.title = entry.label || entry.caption || "Gameplay video";
    player.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    videoTriggers.set(player, button);
    button.replaceWith(player);
    player.focus({preventScroll: true});
  });
}

const topics = [...document.querySelectorAll(".case-topic")];
const graphDisclosures = ".technical-graph-disclosure, .diagram-disclosure";
const accordionGroups = [...document.querySelectorAll(".case-topic-controls")].map(group => {
  const section = group.closest(".field-section");
  return {
    topics: section?.querySelectorAll(".case-topic") || topics,
    graphs: (section || document).querySelectorAll(graphDisclosures),
    expand: group.querySelector('[data-topics="expand"]'),
    collapse: group.querySelector('[data-topics="collapse"]'),
  };
});

function syncAccordionControls() {
  for (const group of accordionGroups) {
    const count = Array.from(group.topics).filter(topic => topic.open).length;
    group.expand.setAttribute("aria-disabled", String(count === group.topics.length));
    const graphOpen = Array.from(group.graphs).some(graph => graph.open);
    group.collapse.setAttribute("aria-disabled", String(count === 0 && !graphOpen));
  }
}

for (const group of accordionGroups) {
  for (const [button, open] of [[group.expand, true], [group.collapse, false]]) {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-disabled") === "true") return;
      for (const topic of group.topics) topic.open = open;
      if (!open) for (const graph of group.graphs) graph.open = false;
      syncAccordionControls();
    });
  }
}

for (const topic of topics) {
  topic.addEventListener("toggle", () => {
    syncAccordionControls();
    if (topic.open) return;
    for (const player of topic.querySelectorAll("video")) player.pause();
    for (const player of topic.querySelectorAll("iframe")) {
      const button = videoTriggers.get(player);
      if (button) player.replaceWith(button);
    }
  });
}
for (const graph of document.querySelectorAll(graphDisclosures)) graph.addEventListener("toggle", syncAccordionControls);
syncAccordionControls();

function revealLinkedSection() {
  const hash = location.hash.slice(1);
  if (!hash) return;
  const aliases = {
    "decision-section": "responsibilities",
    "guidance": "responsibilities",
    "dependencies": "quest-running-on-empty",
    "braindance": "quest-running-on-empty",
    "creative-intent": "project-overview",
    "narrative-design": project?.id === "pandoras-box" ? "lab" : "design-sample"
  };
  const section = document.getElementById(hash) || document.getElementById(aliases[hash] || "");
  if (!section || !section.closest("main")) return;
  if (section.tagName === "DETAILS") section.open = true;
  for (let parent = section.parentElement; parent; parent = parent.parentElement) {
    if (parent.tagName === "DETAILS") parent.open = true;
  }
  requestAnimationFrame(() => {
    if (section.hasAttribute("data-vit-destination")) {
      section.scrollIntoView({block:"start",behavior:"instant"});
      section.focus({preventScroll:true});
    } else section.scrollIntoView();
  });
}

revealLinkedSection();
window.addEventListener("hashchange", revealLinkedSection);
