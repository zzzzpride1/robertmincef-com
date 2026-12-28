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
      "Staged and implemented the shard insertion at the lab relay and the first-person encounter at Arasaka Tower.",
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
        "copy": "V can scan any four eligible bodies and read any four eligible lab records, in either order. I used a quest fact for each custom email and file so opening it again doesn’t count twice. A separate fact records the shard insertion at the relay.",
        "images": [
          "assets/alt-release/investigation-nodes.svg",
          "assets/alt-release/lab-observation.jpg"
        ]
      },
      {
        "id": "scenes",
        "title": "First-person scene implementation",
        "copy": "I moved the shard animation’s origin to the relay, kept its first-person camera and root motion, and removed its dependency on the original Workspot. At the Tower, I used a shorter paired animation so T-Bug could turn to face V without leaving her chair.",
        "images": [
          "assets/alt-release/shard-scene-nodes.svg"
        ]
      },
      {
        "id": "world-state",
        "title": "Arena scripting and cleanup",
        "copy": "I set a no-reaction preset on each soldier so combat wouldn’t interrupt their Workspots before T-Bug calls them in. The quest restores their reactions when they join the fight. Clearing the reinforcements quickly limits T-Bug’s recovery. After the fight, the quest restores the Tower entrance to the state that matches the player’s progress in Never Fade Away."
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
    "alt": "V inside NCX Spaceport during the Edgerunners recovery quest.",
    "cover": "assets/project-art/david.png",
    "summary": "V tracks down gear left behind by the Edgerunners, then follows Falco’s trail to a Badlands safehouse and a braindance.",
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
      "Scripted the recovery objectives and placed alternate pickups at Totentanz and NCX Spaceport.",
      "Built Falco’s Badlands safehouse and staged the braindance sequence.",
      "Fixed the braindance checkpoint after release so players could save manually again."
    ],
    "collab": [
      [
        "dnbnhlp",
        "Implemented the weapon and cyberware mechanics, including the custom Gorilla Arms. We tuned the balance together."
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
        "id": "quest-the-kids-arent-alright",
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
        "copy": "I use quest facts from The Pickup and The Killing Moon to choose where Dynamo and Failsafe appear. If the original spot is inaccessible, V can recover the same weapon outside.",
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
    "alt": "A wind farm gantry at the Badlands recovery site.",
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
      "Scripted Dakota’s message and the objectives for recovering Lockstep, Panopticon, and Resolution.",
      "Staged the recovery sites and wrote the shards that point V to the next location.",
      "Added journal objectives and map markers in version 2.0 after players reported losing the trail.",
      "Designed the weapon concepts and worked with dnbnhlp on balance."
    ],
    "collab": [
      [
        "dnbnhlp",
        "Implemented the weapon mechanics in REDscript and TweakXL."
      ]
    ],
    "media": [
      {
        "id": "quest-sympathy-for-the-devil",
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
        "copy": "The quest starts when V opens Dakota’s message. Each objective checks for the weapon in V’s inventory rather than a specific pickup interaction.",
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
        "copy": "I kept the original shard clues alongside the new journal objectives. If V already recovered a weapon on an older save, the inventory check recognizes it without asking the player to pick it up again.",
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
 + '<button type="button" class="flow-wing flow-wing--left" data-flow-step="-1" aria-label="Previous project"><span aria-hidden="true">&#8249;</span><span class="flow-wing-name" aria-hidden="true"></span></button>'
 + '<button type="button" class="flow-wing flow-wing--right" data-flow-step="1" aria-label="Next project"><span aria-hidden="true">&#8250;</span><span class="flow-wing-name" aria-hidden="true"></span></button>'
 + '</div><div class="flow-copy">'
 + list.map(item=>{
   const c=caseStudies[item.id], current=item.id===selected;
   const description=item.art==="alt" ? "An infiltration gig at Arasaka Estate leads to a forensic investigation beneath Impala Automatics." : c.summary;
   return '<article data-flow-copy="'+item.id+'"'+(current?'':' inert aria-hidden="true"')+'><p class="flow-character">'+escapeHtml(item.character)+'</p><h2><a href="'+caseUrl(item)+'">'+escapeHtml(c.title)+'</a></h2><p class="flow-description">'+escapeHtml(description)+'</p>'
   +(item.art==="alt"?'<p class="flow-credit">Cover artwork by Nak</p>':'')+'</article>';
 }).join("")
 + '</div><p class="flow-announcement" role="status" aria-atomic="true"></p></section>';
}


function portfolioHome(){
 return `<main id="main" class="shell projects-home" tabindex="-1">
  <header class="intro editorial-intro">
    <div><h1>Robert Mincef</h1><p class="professional-title">Quest &amp; Technical Designer</p></div>
    <p class="intro-note">I write and script quests, build locations, and stage first-person scenes in <em>Cyberpunk 2077</em>.</p>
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
     <section class="about-copy" aria-label="About my work">
       <p class="about-opening">I started modding <em>Cyberpunk 2077</em> with a scavenger hunt for Morgan Blackhand’s weapons.</p>
       <p>I’d tucked the directions into notes at each site. When players told me they’d lost the trail, I went back and added journal objectives. I still like writing clues that give players a reason to look around the room.</p>
       <p>I studied biochemistry and molecular biology. I spent ten years singing in the Bucharest National Opera’s children’s choir, and I’ve also sung solo in rock shows.</p>
       <p>If you’re new to my work, I’d start with <a href="?project=pandoras-box">Pandora’s Box</a>.</p>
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
 const p=text=>"<p>"+escapeHtml(text)+"</p>";
 const narrative=anchor=>{
   const blocks=altCunningham.chapters["design-sample"];
   const i=blocks.findIndex(b=>b.anchor===anchor);
   return p(blocks[i+1].text);
 };

 if(item.art==="alt") return [
   {id:"security",title:"Infiltration & security",short:"Infiltration",layout:"routes",
    copy:narrative("estate")+p(t[0].copy),lead:media(0), after:d("alt-infiltration")},
   {id:"evidence",title:"Lab investigation",short:"Investigation",layout:"reverse",
    copy:p(t[1].copy),lead:media(1), after:photo(t[1].images[1])+photo(t[1].images[0])},
   {id:"scenes",title:"First-person cinematics",short:"Cinematics",layout:"scene",
    copy:p(t[2].copy),lead:photo(t[2].images[0])},
   {id:"world-state",title:"Combat scripting",short:"Combat",layout:"arena",
    copy:p(t[3].copy),lead:photo("assets/alt-release/tower-arena-overview.webp")},
   {id:"challenges-iteration-results",title:"Equipment & gameplay",short:"Equipment",layout:"equipment",
    copy:proof(c.supplemental),lead:media(2)}
 ];
 if(item.art==="david") return [
   {id:"pickup-rules",title:"Alternate pickup locations",short:"Pickup locations",layout:"comparison",
    copy:p(t[0].copy),
    after:'<div class="case-comparison">'+media(1)+d("david-failsafe")+'</div><div class="case-comparison">'+media(2)+d("david-dynamo")+'</div>'},
   {id:"recovery-clues",title:"Following the crew’s trail",short:"Recovery clues",layout:"reverse",
    copy:p("I wrote the messages and shards that tell V where the crew’s gear ended up. Muamar’s note is one of the clues players find alongside the equipment."),lead:media(3)},
   {id:"quest-running-on-empty",title:"Running on Empty",short:"Running on Empty",layout:"dependency",
    copy:p(t[1].copy),
    lead:d(...t[1].diagrams)}
 ];
 return [
   {id:"progression",title:"Following Dakota’s lead",short:"The recovery trail",layout:"routes",
    copy:p(t[0].copy),
    lead:d("morgan-narrative-trail"),after:media(1)+media(2)},
   {id:"release-history",title:"Player guidance in version 2.0",short:"Version 2.0",layout:"comparison",
    copy:p(t[1].copy),after:d("morgan-progression","morgan-retrieval-flow","morgan-iteration")},
   {id:"challenges-iteration-results",title:"Panopticon",short:"Panopticon",layout:"reverse",
    copy:p("Panopticon’s sensor marks enemies behind cover while V aims. I traded fire rate and reload speed for precision and target information."),
    lead:proof(c.supplemental)}
 ];
}
function caseChapter(entry) {
 return '<section class="case-chapter case-chapter--'+entry.layout+'" id="'+entry.id+'" aria-labelledby="'+entry.id+'-heading"><div class="case-chapter-main"><div class="case-chapter-copy"><h2 id="'+entry.id+'-heading">'+escapeHtml(entry.title)+'</h2>'+entry.copy+'</div>'+(entry.lead?'<div class="case-chapter-lead">'+entry.lead+'</div>':'')+'</div>'+(entry.after?'<div class="case-chapter-evidence">'+entry.after+'</div>':'')+'</section>';
}
function portfolioCase(item){
 const c=caseStudies[item.id], lead=c.media[0], chapters=caseChapters(item,c);
 return '<main id="main" class="shell work-project case-study" data-project="'+item.id+'" tabindex="-1">'+
  '<a class="back-to-projects" href="?">All projects</a>'+
  '<div class="case-opening" id="project-overview" data-art="'+item.art+'"><header class="project-lead">'+
    '<p class="project-character">'+escapeHtml(item.character)+' <span aria-hidden="true">/</span> '+projectStyle[item.id].focus+'</p>'+
    '<h1>'+escapeHtml(c.title)+'</h1><p class="project-premise">'+escapeHtml(c.summary)+'</p>'+
    '<dl class="project-details"><div><dt>Role</dt><dd>'+escapeHtml(c.role)+'</dd></div><div><dt>Released</dt><dd><time datetime="'+c.iso+'">'+escapeHtml(c.date)+'</time></dd></div></dl>'+
    '<div class="project-links"><a href="'+item.release+'" rel="noreferrer">View on Nexus Mods</a></div>'+
  '</header><div class="case-artwork">'+
   (item.art==="alt"?'<figure class="case-still"><img src="assets/alt-release/case-interior.webp" width="1440" height="810" alt="A dimly lit interior with an illuminated doorway and a wall of storage drawers." fetchpriority="high" decoding="async"><figcaption>Pandora’s Box, from the Nexus Mods release gallery.</figcaption></figure>':galleryProof(lead).replace('loading="lazy"', 'fetchpriority="high"'))+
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
