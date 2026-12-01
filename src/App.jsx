<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Team Monopoly v2 - mockup</title>
<style>
:root{--teal:#0f766e;--text:#1f2937;--mid:#4b5563;--light:#9ca3af;--border:#e5e7eb;--surface:#f6f7f9}
*{box-sizing:border-box}
body{margin:0;padding:16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#eef1f4;color:var(--text)}
.wrap{max-width:780px;margin:0 auto}
h1{font-size:20px;margin:0 0 4px}
.sub{font-size:13px;color:var(--mid);margin-bottom:12px;line-height:1.5}
.card{background:white;border:1px solid var(--border);border-radius:16px;padding:14px;margin-bottom:14px}
h3{margin:0 0 8px;font-size:14px}
.ans{background:#f0fdf4;border:2px solid #86efac;border-radius:14px;padding:12px 14px;margin-bottom:14px;font-size:13.5px;line-height:1.6}
.ans b{color:#166534}
.ans ol{margin:6px 0 0;padding-left:20px}
.ans li{margin-bottom:4px}
.teams{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.tm{flex:1 1 140px;border:1px solid var(--border);border-radius:12px;padding:8px 10px}
.tm b{font-size:13px;display:flex;align-items:center;gap:6px}
.tm i{width:10px;height:10px;border-radius:50%;display:inline-block}
.tm div{font-size:12px;color:var(--mid);margin-top:2px}
.tm .bar{height:6px;background:#eceff3;border-radius:4px;overflow:hidden;margin-top:5px}
.tm .bar span{display:block;height:100%}
.board{display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:repeat(7,1fr);gap:3px;background:#cde8d4;border:3px solid #166534;border-radius:12px;padding:3px;aspect-ratio:1/1;width:100%}
.sq{background:#fbfaf3;border:1px solid #9ca3af;border-radius:4px;position:relative;display:flex;flex-direction:column;overflow:hidden;font-size:clamp(7px,1.45vw,11px);line-height:1.15;text-align:center;min-width:0}
.sq .cb{height:20%;min-height:5px;flex-shrink:0}
.sq .nm{padding:2px 1px 0;font-weight:700;flex:1;display:flex;align-items:center;justify-content:center;word-break:break-word}
.sq .pr{font-size:.85em;color:#6b7280;padding-bottom:1px}
.sq .ownb{height:clamp(4px,.9vw,7px);flex-shrink:0}
.sq .bld{position:absolute;left:2px;bottom:clamp(5px,1vw,8px);font-size:clamp(7px,1.5vw,11px);letter-spacing:-1px}
.sq .star{position:absolute;right:2px;top:clamp(5px,1.1vw,9px);font-size:clamp(8px,1.6vw,12px)}
.sq .tok{position:absolute;right:2px;bottom:clamp(5px,1vw,8px);display:flex;flex-wrap:wrap;gap:1px;justify-content:flex-end;max-width:75%}
.tk{width:clamp(11px,2.4vw,19px);height:clamp(11px,2.4vw,19px);border-radius:50%;color:#fff;font-size:clamp(6px,1.2vw,9px);font-weight:800;display:flex;align-items:center;justify-content:center;border:1.5px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.3)}
.tk.jailed{box-shadow:0 0 0 2px #dc2626}
.sq.corner{background:#fef3c7;justify-content:center;align-items:center;font-weight:800;padding:2px}
.sq.jail{background:#fee2e2}
.sq.gojail{background:#fecaca}
.sq.chance{background:#fff7ed}
.sq.flash{animation:fl 1.4s ease}
@keyframes fl{0%,100%{box-shadow:none}30%{box-shadow:0 0 0 3px #fbbf24 inset,0 0 14px #fbbf24}}
.center{grid-column:2/7;grid-row:2/7;background:#e7f5ec;border-radius:8px;padding:8px;display:flex;flex-direction:column;min-height:0;overflow:hidden;position:relative}
.center h2{margin:0;text-align:center;color:#166534;font-size:clamp(14px,3.4vw,22px);letter-spacing:1px}
.mv{text-align:center;padding:2px 0;min-height:clamp(52px,12vw,92px)}
.mv .big{font-size:clamp(16px,4.2vw,28px);font-weight:900;color:#166534;line-height:1.1}
.mv .sm{font-size:clamp(9px,1.8vw,13px);color:var(--mid)}
.feed{flex:1;overflow:auto;font-size:clamp(9px,1.6vw,12.5px);line-height:1.4;background:white;border-radius:8px;padding:5px 8px;min-height:0}
.feed div{padding:3px 0;border-bottom:1px solid #f1f3f5}
.feed div:last-child{border-bottom:none}
.ban{position:absolute;inset:0;background:rgba(17,24,39,.92);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-radius:8px;animation:pop .5s ease;z-index:3;padding:10px}
@keyframes pop{0%{transform:scale(.8);opacity:0}60%{transform:scale(1.04)}100%{transform:scale(1);opacity:1}}
.ctl{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px}
.ctl select,.ctl input{padding:8px 10px;border-radius:8px;border:1px solid var(--border);font-size:13px;font-family:inherit}
.ctl input{width:68px}
.act{border:2px solid var(--border);background:white;border-radius:10px;padding:8px 10px;font-size:12.5px;font-weight:800;cursor:pointer;color:var(--text)}
.act small{display:block;font-weight:700;color:#166534;font-size:11px}
.act:hover{border-color:var(--teal)}
.act.warn{border-color:#fecaca;color:#991b1b}
table{border-collapse:collapse;width:100%;font-size:13px}
td,th{padding:6px 8px;border-bottom:1px solid var(--border);text-align:left}
th{font-size:11px;color:var(--mid);text-transform:uppercase}
.pl{border:1px solid var(--border);border-radius:12px;margin-bottom:8px;overflow:hidden;background:white}
.ph{display:flex;align-items:center;gap:9px;padding:10px 12px;cursor:pointer}
.av{width:28px;height:28px;border-radius:50%;color:white;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.ph .n{font-size:13.5px;font-weight:800;flex:1;min-width:0}
.ph .n small{color:var(--light);font-weight:600;font-size:11px;margin-left:5px}
.ph .w{font-size:14px;font-weight:900}
.chev{color:var(--light);font-size:11px;transition:transform .15s}
.pl.open .chev{transform:rotate(180deg)}
.pd{display:none;border-top:1px solid var(--border);background:#fcfcfd;padding:8px 12px 10px;font-size:12.5px;color:var(--mid)}
.pl.open .pd{display:block}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px}
.chip{background:white;border:1px solid var(--border);border-radius:8px;padding:5px 9px;font-size:11px}
.chip b{display:block;font-size:14px;color:var(--text)}
.prop{display:inline-flex;align-items:center;gap:5px;background:white;border:1px solid var(--border);border-radius:7px;padding:3px 8px;margin:2px 4px 2px 0;font-size:12px;color:var(--text)}
.prop i{width:9px;height:9px;border-radius:2px;display:inline-block}
.ent{display:flex;justify-content:space-between;align-items:center;padding:4px 0;border-top:1px solid #f1f3f5;font-size:12.5px}
.ent button{border:1px solid #fecaca;background:#fff5f5;color:#991b1b;border-radius:6px;font-size:11px;font-weight:800;padding:2px 8px;cursor:pointer}
.note{font-size:12.5px;line-height:1.6;color:var(--mid)}
.note b{color:var(--text)}
.note ul{margin:6px 0 10px;padding-left:18px}
#win{border-radius:12px;padding:10px 12px;margin-bottom:10px;font-size:13px;line-height:1.5;background:#fffbeb;border:2px solid #fcd34d}
#win.done{background:#ecfdf5;border-color:#34d399}
#win b{font-size:15px}
.oi{position:absolute;left:2px;top:clamp(5px,1.1vw,9px);font-size:clamp(6px,1.25vw,9px);font-weight:800;color:#fff;border-radius:3px;padding:0 2px;line-height:1.3}
.sq.pick{outline:3px solid #2563eb;outline-offset:-2px}
.sq{cursor:pointer}
#det{border:2px solid #bfdbfe;background:#eff6ff;border-radius:12px;padding:10px 12px;margin-top:10px;font-size:13px;line-height:1.55}
#det h4{margin:0 0 4px;font-size:14px}
.dice{display:flex;gap:8px;justify-content:center;align-items:center;margin:2px 0}
.die{width:clamp(34px,8vw,52px);height:clamp(34px,8vw,52px);background:#fff;border:2px solid #111827;border-radius:22%;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);padding:clamp(3px,.8vw,5px);box-shadow:0 3px 0 #9ca3af}
.die i{display:block;border-radius:50%;transform:scale(.78)}
.die i.on{background:#111827}
.die.roll{animation:tum .18s linear infinite}
@keyframes tum{0%{transform:rotate(0) translateY(0)}50%{transform:rotate(90deg) translateY(-6px)}100%{transform:rotate(180deg) translateY(0)}}
.feedbox{max-height:340px;overflow:auto;font-size:13px;line-height:1.45}
.feedbox div{padding:6px 0;border-bottom:1px solid #f1f3f5}
.feedbox div:last-child{border-bottom:none}
.cc{margin-top:auto;display:flex;flex-direction:column;gap:clamp(3px,.8vw,6px);background:#fff;border-radius:8px;padding:clamp(4px,1vw,8px)}
.cc .t{font-size:clamp(9px,1.7vw,12px);font-weight:800;color:#166534;text-align:center}
.cc select{width:100%;padding:clamp(3px,.8vw,6px);font-size:clamp(10px,1.9vw,13px);border-radius:6px;border:1px solid var(--border);font-family:inherit}
.cc .g5{display:grid;grid-template-columns:repeat(5,1fr);gap:clamp(2px,.6vw,4px)}
.cc .g5 button{border:1.5px solid var(--border);background:#fff;border-radius:7px;padding:clamp(2px,.6vw,5px) 0;cursor:pointer;font-size:clamp(13px,3vw,20px);line-height:1.1}
.cc .g5 button small{display:block;font-size:clamp(7px,1.3vw,10px);font-weight:800;color:#166534}
.cc .g5 button:hover{border-color:var(--teal)}
.cc .gn{display:flex;gap:clamp(2px,.6vw,4px)}
.cc .gn input{width:26%;min-width:0;padding:clamp(2px,.6vw,5px);font-size:clamp(10px,1.9vw,13px);border-radius:6px;border:1px solid var(--border)}
.cc .gn button{flex:1;border:1.5px solid var(--border);background:#fff;border-radius:7px;font-size:clamp(8px,1.6vw,12px);font-weight:800;cursor:pointer;padding:0 2px}
.demo{background:#f3f4f6;border:1px dashed #9ca3af;border-radius:10px;padding:7px 10px;font-size:12px;margin-bottom:10px;color:var(--mid);line-height:1.6}
.demo select{padding:4px 6px;border-radius:6px;border:1px solid var(--border);font-size:12px;font-family:inherit}
.cg{display:grid;grid-template-columns:1fr;gap:6px}
.cd{border:1px solid var(--border);border-radius:10px;padding:8px 10px;font-size:13px;line-height:1.45}
.cd b{display:block}
.cd span{color:var(--mid);font-size:12px}
.rentopt{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
.rentopt button{border:2px solid var(--border);background:#fff;border-radius:10px;padding:7px 10px;font-size:12.5px;font-weight:800;cursor:pointer;color:var(--text);text-align:left}
.rentopt button.on{border-color:var(--teal);background:#f0fdfa}
.cop{font-size:clamp(46px,16vw,96px);line-height:1;animation:copin .6s cubic-bezier(.2,1.6,.4,1),copsway .5s .6s ease-in-out 3 alternate}
@keyframes copin{0%{transform:scale(0) rotate(-40deg)}100%{transform:scale(1) rotate(0)}}
@keyframes copsway{0%{transform:rotate(-8deg)}100%{transform:rotate(8deg)}}
.tm.open{flex:1 1 100%}
.tmh{cursor:pointer}
.tmh .chev{margin-left:auto}
.tm.open .tmh .chev{transform:rotate(180deg)}
.tmb{margin-top:8px;border-top:1px solid var(--border);padding-top:8px}
.you{background:#dbeafe;color:#1d4ed8;border-radius:6px;font-size:10px;font-weight:800;padding:1px 6px;margin-left:4px}
canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50}
</style></head>
<body><canvas id="cv"></canvas>
<div class="wrap">
<h1>Team Monopoly, version 2</h1>
<div class="sub">Mockup only, with sample names. It's fully working: log things below and watch the tokens move. Open a player to remove one of their entries and see them move backward.</div>

<div class="ans">
  <b>Your questions</b>
  <ol>
    <li><b>What if someone lands in jail?</b> Land on the red <b>GO TO JAIL</b> corner and a 👮 police officer pops up. Your token goes to the Jail square and you <b>pay a $100 fine</b> (it comes off your net worth) to get right back out. You don't lose any moves. A Free Pass from a Chance card skips the trip and the fine.</li>
    <li><b>Does everyone start at START?</b> Yes. Every Monday every token is back at START (the flag corner, bottom right).</li>
    <li><b>How many moves is each thing?</b> See the table below: Life App 3, Investment 5, Recruit 2, every 10 calls 1, every 10 contacts 1, appointment set 1, appointment done 1.</li>
    <li><b>If an entry is entered by mistake and removed, does the token go back?</b> Yes. The board is worked out fresh from this week's entries, the same way the race works. Remove or lower an entry and that person's token walks backward by those moves. Try it: open a player below and tap ✕ on one of their entries.</li>
    <li><b>Do reps have to find their name in a list?</b> Not in the hub. The list in this mockup is just a demo tool (the gray box above the board) so you can pretend to be different people. In the hub the game knows who you are from your login, so the log buttons always log as you.</li>
    <li><b>What happens when someone owns a property?</b> See the "Owning a property" card. Short version: the owner keeps it all week and it counts toward their net worth. Teammates who land on it pay nothing. Rivals who land on it pay the owner rent.</li>
    <li><b>Can each teammate see their own money?</b> Yes. Tap your team's card and everyone playing on it shows with their net worth. Tap a name to open their details: moves, properties, houses and hotels, and their entries. Your own row says "you".</li>
    <li><b>Chance cards:</b> there are now 9, including your Pay It Forward and Go back 2.</li>
  </ol>
</div>

<div class="card">
  <h3>What each thing is worth</h3>
  <table>
    <tr><th>Activity</th><th>Where it's entered</th><th>Moves</th><th>Also</th></tr>
    <tr><td>🛡️ Life App</td><td>Production tab</td><td><b>3</b></td><td>Builds a house 🏠</td></tr>
    <tr><td>📈 Investment</td><td>Production tab</td><td><b>5</b></td><td>Builds a hotel 🏨</td></tr>
    <tr><td>🤝 Recruit</td><td>Automatic when a rep is added</td><td><b>2</b></td><td>Builds a hotel 🏨</td></tr>
    <tr><td>📱 Calls</td><td>Scorecard</td><td><b>1 per 10</b></td><td>Counted across the week</td></tr>
    <tr><td>📞 Contacts</td><td>Scorecard</td><td><b>1 per 10</b></td><td>Counted across the week</td></tr>
    <tr><td>📅 Appointment set</td><td>Scorecard</td><td><b>1</b></td><td></td></tr>
    <tr><td>✅ Appointment done</td><td>Scorecard</td><td><b>1</b></td><td></td></tr>
  </table>
</div>

<div class="card">
  <div style="font-size:16px;font-weight:800;margin-bottom:2px">🎩 Team Monopoly · Nov 30 – Dec 6<span id="rnd"></span></div>
  <div style="font-size:12px;color:var(--mid);margin-bottom:10px;line-height:1.5">🤝 Honor system. Please be honest with your results in the Scorecard and Production tab. Net worth is game money: property $200 · house +$100 · hotel +$300 · passing START +$100.</div>
  <div class="demo">🔧 <b>Demo only:</b> pretend to be <select id="who" onchange="curWho=this.value;openT=pBy[curWho].t;render()"></select> <span>In the hub there's no list. The game already knows who you are from your login.</span></div>
  <div id="win"></div>
  <div class="teams" id="teams"></div>
  <div class="board" id="board"></div>
  <div id="det" style="display:none"></div>
  <div style="font-size:11.5px;color:var(--light);margin-top:6px">Tap any property to see who owns it and what's built on it. The small initials on a tile are the owner's.</div>
</div>

<div class="card">
  <h3>🏠 Owning a property: what it does</h3>
  <div class="note">
  <b>What the owner gets</b>
  <ul>
    <li>The property is theirs for the week. It adds <b>$200</b> to their net worth, and to their team's.</li>
    <li>Life Apps build houses on it (+$100 each, up to 4). Investments and recruits build a hotel (+$300).</li>
    <li>Own both properties of a color and you get a ⭐ MONOPOLY. (You still have to own them yourself, and a Chance swap can take that away.)</li>
  </ul>
  <b>What happens when someone lands there</b>
  <ul>
    <li>A teammate lands on it: nothing. They're just visiting.</li>
    <li>Someone from <b>another team</b> lands on it: they pay the owner <b>rent</b>. It's $50, plus $25 for each house, or $150 if there's a hotel. The rent comes out of their net worth and goes to the owner.</li>
    <li>Nobody can ever lose a property. The most rent can do is lower someone's net worth.</li>
  </ul>
  </div>
  
  <div style="font-size:12px;color:var(--mid)">Try it: log something as someone on another team so the token lands on an owned tile. Kim's team and Lee's team count as rivals of Jackie's team. The feed shows the rent.</div>
</div>

<div class="card">
  <h3>🎴 All the Chance cards</h3>
  <div style="font-size:12px;color:var(--mid);margin-bottom:8px">There are 4 Chance squares. Which card you draw is fixed by your entry, so it can't be re-rolled.</div>
  <div class="cg">
    <div class="cd"><b>💰 Shout-out</b><span>+$100 net worth.</span></div>
    <div class="cd"><b>💨 Tailwind</b><span>Move ahead 2 squares and take that square.</span></div>
    <div class="cd"><b>🎟️ Free Pass</b><span>Skips your next trip to Jail and the $100 fine. If you already have one, you get +$100 instead.</span></div>
    <div class="cd"><b>🍕 Team Lunch</b><span>Go straight to the Team Lunch corner (you pass START on the way if it's behind you, +$100).</span></div>
    <div class="cd"><b>🃏 Double Down</b><span>Your next Life App builds 2 houses instead of 1.</span></div>
    <div class="cd"><b>🔁 Property Swap</b><span>Swap one of your properties with a teammate's. Buildings stay with the property. If no teammate has one, +$100 instead.</span></div>
    <div class="cd"><b>🎲 Bonus Roll</b><span>Roll again for 1 to 6 extra moves.</span></div>
    <div class="cd"><b>💝 Pay It Forward</b><span>A rival team gets +$100 on their team total.</span></div>
    <div class="cd"><b>⏪ Go back 2</b><span>Move back 2 squares and take that square. The one card that sets you back, and it never costs money.</span></div>
  </div>
</div>

<div class="card">
  <h3>📜 Activity feed</h3>
  <div style="font-size:12px;color:var(--mid);margin-bottom:8px">Everything that's been logged this week, newest first.</div>
  <div id="feedBox" class="feedbox"></div>
  <div class="ctl" style="margin:10px 0 0"><button class="act warn" onclick="undoLast()">↩️ Undo last entry</button><button class="act warn" onclick="resetWeek()">🔄 New week (everyone to START)</button></div>
  <div style="font-size:11.5px;color:var(--light);margin-top:4px">Undo and New week are only here so you can play with the mockup. In the hub, people remove their own entries from their Scorecard or Production tab.</div>
</div>

<div class="card note">
  <b>Questions for you</b>
  <ul>
    
        <li><b>Building:</b> Life App = a house 🏠 (up to 4 per property), Investment = a hotel 🏨, Recruit = a hotel 🏨. If you have no property yet, the building waits and is placed on your first one. Each Life App also gives 3 moves, so it keeps the token moving too.</li>
    
    <li><b>Winning:</b> the game runs the full week. The team with the highest net worth when the week ends Sunday night wins, and the top player gets a shout-out. Nobody wins early, even with MONOPOLYs.</li>
    <li><b>Ties:</b> scorecard numbers are daily totals with no clock time, so if two people earn moves on the same day and could land on the same open property, I'd give it to whoever's scorecard entry was saved first.</li>
  </ul>
  <b>Things that stay the same</b>
  <ul>
    <li>The board is worked out from what's already entered, so there is nothing new to log. It resets every Monday.</li>
    <li>MONOPOLY ⭐ for owning both properties of a color, and Round 2 when all 16 properties are owned.</li>
    <li>Houses and hotels never decrease net worth.</li>
  </ul>
</div>
</div>
<script>
const COL={brown:"#92400e",light:"#7dd3fc",pink:"#f472b6",orange:"#fb923c",red:"#ef4444",yellow:"#facc15",green:"#22c55e",blue:"#2563eb"};
const SQ=[
 {c:"START",e:"🏁",k:"start"},
 {n:"Brookside",g:"brown"},{n:"Waldo",g:"brown"},{c:"Chance",k:"chance"},
 {n:"Westport",g:"light"},{n:"River Market",g:"light"},
 {c:"JAIL",e:"🚔",k:"jail",sub:"just visiting"},
 {n:"Crown Center",g:"pink"},{n:"Union Station",g:"pink"},{c:"Chance",k:"chance"},
 {n:"18th & Vine",g:"orange"},{n:"Power & Light",g:"orange"},
 {c:"Team Lunch",e:"🍕",k:"lunch"},
 {n:"Liberty Memorial",g:"red"},{n:"Plaza Lights",g:"red"},{c:"Chance",k:"chance"},
 {n:"Kauffman",g:"yellow"},{n:"Arrowhead",g:"yellow"},
 {c:"GO TO JAIL",e:"👮",k:"gojail"},
 {n:"Nelson-Atkins",g:"green"},{n:"Swope Park",g:"green"},{c:"Chance",k:"chance"},
 {n:"Country Club Plaza",g:"blue"},{n:"Overland Park",g:"blue"},
];
function pos(i){if(i===0)return[7,7];if(i<=5)return[7,7-i];if(i===6)return[7,1];if(i<=11)return[7-(i-6),1];if(i===12)return[1,1];if(i<=17)return[1,1+(i-12)];if(i===18)return[1,7];return[1+(i-18),7];}
const PROPS=SQ.map((s,i)=>s.g?i:-1).filter(i=>i>=0);
const TEAMS={J:{n:"Jackie's team",c:"#0f766e"},K:{n:"Kim's team",c:"#7c3aed"},L:{n:"Lee's team",c:"#2563eb"}};
const P=[
 {id:"j",n:"Jackie J.",r:"Admin",t:"J"},{id:"te",n:"Tellis B.",r:"Trainer",t:"J"},{id:"m",n:"Marcus T.",r:"Rep",t:"J"},
 {id:"k",n:"Kim S.",r:"Admin",t:"K"},{id:"a",n:"Andre L.",r:"Trainer",t:"K"},{id:"l",n:"Lee C.",r:"Admin",t:"L"},
];
const pBy=Object.fromEntries(P.map(p=>[p.id,p]));
const ACT={app:{l:"🛡️ Life App",m:3},inv:{l:"📈 Investment",m:5},rec:{l:"🤝 Recruit",m:2},set:{l:"📅 Appt set",m:1},done:{l:"✅ Appt done",m:1}};
const MV={app:3,inv:5,rec:2,set:1,done:1};
let seq=100,events=[],RENT=true;
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
const label=ev=>ev.t==="calls"?`${ev.n} calls`:ev.t==="cont"?`${ev.n} contacts`:ACT[ev.t].l.replace(/^\S+\s/,"");
// ---- the engine: everything is worked out from the list of entries, oldest first ----
function run(evs){
  const pl={},notesBy={},tb={},visits={};let own={},round=1;let monos=[];
  const Pl=u=>pl[u]||(pl[u]={u,pos:0,jail:0,pass:false,bonus:0,props:[],dd:false,pendApp:0,pendInv:0,pendRec:0,calls:0,cont:0,moves:0,laps:0,jailTrips:0});
  const house=p=>{for(let i=p.props.length-1;i>=0;i--){const q=p.props[i];if(!q.hotel&&q.h<4){q.h++;return q;}}return null;};
  const hotel=p=>{let b=null;p.props.forEach(q=>{if(!q.hotel&&(!b||q.h>=b.h))b=q;});if(b){b.hotel=true;return b;}return null;};
  evs.forEach(ev=>{
    const p=Pl(ev.u),notes=[],path=[];let m=0;
    if(ev.t==="calls"){const b=Math.floor(p.calls/10);p.calls+=ev.n;m=Math.floor(p.calls/10)-b;}
    else if(ev.t==="cont"){const b=Math.floor(p.cont/10);p.cont+=ev.n;m=Math.floor(p.cont/10)-b;}
    else m=MV[ev.t];
    p.moves+=m;
    const startPos=p.pos;let steps=0,jailed=false;
    const step=()=>{p.pos=(p.pos+1)%24;path.push(p.pos);steps++;if(p.pos===0){p.bonus+=100;p.laps++;notes.push("passed START +$100");}};
    for(let k=0;k<m;k++){
      if(p.jail>0){p.jail--;notes.push(p.jail>0?`used a move getting out of Jail (${p.jail} left)`:"is out of Jail!");continue;}
      step();
    }
    const claim=()=>{
      const name=SQ[p.pos].n;
      if(PROPS.every(i=>own[i]!=null)){round++;own={};notes.push(`Board full! Round ${round} begins`);}
      own[p.pos]=ev.u;p.props.push({r:round,i:p.pos,h:0,hotel:false});notes.push(`bought ${name}`);
      const mates=PROPS.filter(i=>SQ[i].g===SQ[p.pos].g);
      if(mates.every(i=>own[i]===ev.u)){monos.push({u:ev.u,g:SQ[p.pos].g,round,idxs:mates});notes.push(`⭐ MONOPOLY on ${SQ[p.pos].g}!`);}
      while(p.pendApp>0&&house(p))p.pendApp--;p.pendApp=0;
      while(p.pendInv>0&&hotel(p))p.pendInv--;p.pendInv=0;
      while(p.pendRec>0&&hotel(p))p.pendRec--;p.pendRec=0;
    };
    const land=(depth)=>{
      const s=SQ[p.pos];
      if(s.g){
        if(own[p.pos]==null) claim();
        else if(own[p.pos]!==ev.u){
          const ow=own[p.pos];(visits[p.pos]=visits[p.pos]||[]).push(ev.u);
          if(RENT&&pBy[ow].t!==pBy[ev.u].t){
            const q=pl[ow].props.find(z=>z.r===round&&z.i===p.pos);const rent=q?(q.hotel?150:50+25*q.h):50;
            p.bonus-=rent;pl[ow].bonus+=rent;notes.push(`is visiting ${pBy[ow].n}'s ${s.n} and pays $${rent} rent to ${pBy[ow].n.split(" ")[0]}`);
          }else notes.push(`is visiting ${pBy[ow].n}'s ${s.n}${pBy[ow].t===pBy[ev.u].t?" (teammate, no charge)":""}`);
        }
      }else if(s.k==="gojail"){
        if(p.pass){p.pass=false;notes.push("🎟️ used a Free Pass and skipped Jail");}
        else{p.pos=6;path.push(6);p.bonus-=100;p.jailTrips++;jailed=true;notes.push("👮 landed on GO TO JAIL! Sent to Jail and paid a $100 fine to get out");}
      }else if(s.k==="chance"&&depth<1){
        const h=hash(ev.id+ev.u),c=h%9;
        if(c===0){p.bonus+=100;notes.push("🎴 Chance: Shout-out! +$100");}
        else if(c===1){notes.push("🎴 Chance: Tailwind! Move ahead 2");step();step();land(1);}
        else if(c===2){if(!p.pass){p.pass=true;notes.push("🎴 Chance: Free Pass (skips one Jail trip)");}else{p.bonus+=100;notes.push("🎴 Chance: Shout-out! +$100");}}
        else if(c===3){notes.push("🎴 Chance: Team Lunch! Head straight to the Team Lunch corner");let g=0;while(p.pos!==12&&g++<24)step();}
        else if(c===4){p.dd=true;notes.push("🎴 Chance: Double Down! Your next Life App builds 2 houses");}
        else if(c===5){
          const mine=p.props.filter(z=>z.r===round),mates=P.filter(x=>x.t===pBy[ev.u].t&&x.id!==ev.u&&pl[x.id]&&pl[x.id].props.some(z=>z.r===round));
          if(mine.length&&mates.length){const mt=mates[(h>>>4)%mates.length],tp=pl[mt.id],q1=mine[mine.length-1],tq=tp.props.filter(z=>z.r===round)[0];
            p.props=p.props.filter(z=>z!==q1);tp.props=tp.props.filter(z=>z!==tq);p.props.push(tq);tp.props.push(q1);own[q1.i]=mt.id;own[tq.i]=ev.u;
            notes.push(`🎴 Chance: Property Swap! ${SQ[q1.i].n} goes to ${mt.n.split(" ")[0]}, ${SQ[tq.i].n} comes to ${pBy[ev.u].n.split(" ")[0]} (buildings stay with the property)`);}
          else{p.bonus+=100;notes.push("🎴 Chance: Shout-out! +$100 (nobody on your team had a property to swap)");}
        }
        else if(c===6){const n=1+((h>>>8)%6);notes.push(`🎴 Chance: Bonus Roll! Roll again: ${n} more move${n>1?"s":""}`);for(let k=0;k<n;k++)step();land(1);}
        else if(c===7){const rv=Object.keys(TEAMS).filter(t=>t!==pBy[ev.u].t),t=rv[(h>>>4)%rv.length];tb[t]=(tb[t]||0)+100;notes.push(`🎴 Chance: Pay It Forward! ${TEAMS[t].n} gets +$100`);}
        else{notes.push("🎴 Chance: Go back 2");p.pos=(p.pos+23)%24;path.push(p.pos);p.pos=(p.pos+23)%24;path.push(p.pos);land(1);}
      }
    };
    if(steps>0&&!jailed) land(0);
    if(ev.t==="app"){const q=house(p);if(q){notes.push(`built a house on ${SQ[q.i].n}`);if(p.dd){const q2=house(p);if(q2)notes.push(`🃏 Double Down: second house on ${SQ[q2.i].n}`);p.dd=false;}}else if(!p.props.length){p.pendApp++;notes.push("Life App house waits for their first property");}}
    if(ev.t==="inv"){const q=hotel(p);if(q)notes.push(`built a hotel on ${SQ[q.i].n}`);else if(!p.props.length){p.pendInv++;notes.push("investment hotel waits for their first property");}}
    if(ev.t==="rec"){const q=hotel(p);if(q)notes.push(`built a hotel on ${SQ[q.i].n}`);else if(!p.props.length){p.pendRec++;notes.push("recruit hotel waits for their first property");}}
    notesBy[ev.id]={m,path,notes,jailed,from:startPos,to:p.pos,flash:(SQ[p.pos].g?p.pos:null)};
  });
  monos=monos.filter(m=>m.round<round||m.idxs.every(i=>own[i]===m.u));
  [...new Set(PROPS.map(i=>SQ[i].g))].forEach(g=>{const ix=PROPS.filter(i=>SQ[i].g===g),o=own[ix[0]];if(o&&ix.every(i=>own[i]===o)&&!monos.some(m=>m.round===round&&m.g===g))monos.push({u:o,g,round,idxs:ix});});
  return {pl,own,round,monos,tb,visits,notesBy,full:PROPS.every(i=>own[i]!=null)};
}
const worth=p=>Math.max(0,p.props.reduce((s,q)=>s+200+q.h*100+(q.hotel?300:0),0)+p.bonus);
// ---- sample start ----
function seed(){events=[];seq=100;
  [["j","app"],["te","inv"],["m","set"],["k","app"],["a","rec"],["l","done"]].forEach(([u,t])=>events.push({id:seq++,u,t}));
  events.push({id:seq++,u:"te",t:"calls",n:20});events.push({id:seq++,u:"j",t:"cont",n:10});
}
// ---- animation state ----
let curWho='j',curN=10,picked=null,disp={},busy=false,queue=[],flash=null,banner=null,mv=null,openP={};
let R=run(events);
function syncDisp(){Object.values(R.pl).forEach(p=>{disp[p.u]=p.pos;});}
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function dieHTML(n,roll){return `<div class="die ${roll?"roll":""}">${[0,1,2,3,4,5,6,7,8].map(k=>`<i class="${PIPS[n].includes(k)?"on":""}"></i>`).join("")}</div>`;}
function diceFor(m){const a=[];let left=m;while(left>0){const d=Math.min(6,left);a.push(d);left-=d;}return a;}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function playAdd(ev){
  const res=R.notesBy[ev.id];if(!res)return;
  const who=pBy[ev.u].n;
  const faces=diceFor(res.m);
  if(faces.length){
    mv={who,sub:label(ev),dice:faces.map(()=>1+Math.floor(Math.random()*6)),roll:true};
    for(let k=0;k<7;k++){mv.dice=faces.map(()=>1+Math.floor(Math.random()*6));render();await sleep(110);}
    mv={who,sub:label(ev),dice:faces,roll:false,txt:`+${res.m} move${res.m>1?"s":""}`};render();await sleep(750);
  }else{mv={who,sub:label(ev),txt:"no move yet"};render();await sleep(700);}
  for(const idx of res.path){disp[ev.u]=idx;render();await sleep(190);}
  flash=res.flash;
  const ntext=res.notes.join(" · ");
  if(res.jailed){banner={cop:true,t:"BUSTED!",s:who+" went to Jail and paid $100 to get out"};confetti(false,"#dc2626");}
  else if(/MONOPOLY/.test(ntext)){banner={t:"⭐ MONOPOLY!",s:who+" owns both "+(R.monos.length?R.monos[R.monos.length-1].g:"")+" properties"};confetti(true);}
  else if(/Board full/.test(ntext)){banner={t:"Round "+R.round,s:"Fresh board. Everything you own stays yours."};}
  else if(/passed START/.test(ntext)){banner={t:"🏁 Passed START",s:who+" collects $100"};}
  else if(/pays \$/.test(ntext)){banner={t:"💸 Rent",s:ntext.match(/is visiting[^·]*/)[0]};}
  else if(/Chance/.test(ntext)){banner={t:"🎴 Chance",s:ntext.split("Chance:")[1].split(" · ")[0]};}
  mv=null;render();await sleep(banner?(banner.cop?5000:4200):1200);banner=null;flash=null;render();
}
async function playBack(u,from,to){
  // walks backward one square at a time
  let cur=from;const dist=(from-to+24)%24;
  if(dist===0||dist>14){disp[u]=to;render();return;}
  mv={who:pBy[u].n,txt:`↩️ −${dist} move${dist>1?"s":""}`,sub:"entry removed, walking back"};render();await sleep(500);
  while(cur!==to){cur=(cur+23)%24;disp[u]=cur;render();await sleep(190);}
  mv=null;render();
}
async function pump(){if(busy)return;busy=true;while(queue.length){const f=queue.shift();await f();}busy=false;syncDisp();render();}
function add(u,t,n){
  const ev={id:seq++,u,t};if(n)ev.n=n;events.push(ev);
  const before=Object.assign({},disp);R=run(events);
  // others may have shifted if ownership changed; only animate the mover
  queue.push(()=>playAdd(ev));pump();
}
function addNum(t){const n=Math.max(1,parseInt(document.getElementById("n").value)||10);curN=n;add(curWho,t,n);}
function removeEv(id){
  const ev=events.find(e=>e.id===id);if(!ev)return;
  const old=Object.assign({},disp);
  events=events.filter(e=>e.id!==id);R=run(events);
  // everybody whose position changed walks (usually just the one person)
  Object.values(R.pl).forEach(p=>{if(old[p.u]!==undefined&&old[p.u]!==p.pos){const u=p.u,f=old[u],t=p.pos;queue.push(()=>playBack(u,f,t));}});
  Object.keys(disp).forEach(u=>{if(!R.pl[u])delete disp[u];});
  queue.push(async()=>{});pump();
}
function undoLast(){const u=curWho;const mine=events.filter(e=>e.u===u);if(!mine.length)return;removeEv(mine[mine.length-1].id);}
function resetWeek(){events=[];R=run(events);disp={};queue=[];busy=false;mv=null;banner=null;flash=null;render();}
// ---- drawing ----
function render(){
  const b=document.getElementById("board");let h="";
  const list=Object.values(R.pl).filter(p=>events.some(e=>e.u===p.u));
  const monoIdx=new Set();R.monos.filter(m=>m.round===R.round).forEach(m=>m.idxs.forEach(i=>monoIdx.add(i)));
  SQ.forEach((s,i)=>{const [r,c]=pos(i);
    const toks=list.filter(p=>(disp[p.u]!==undefined?disp[p.u]:p.pos)===i);
    const tk=toks.length?`<div class="tok">${toks.map(p=>`<div class="tk ${p.jail>0?"jailed":""}" title="${pBy[p.u].n}" style="background:${TEAMS[pBy[p.u].t].c}">${pBy[p.u].n[0]}</div>`).join("")}</div>`:"";
    if(!s.g){
      const cls=s.k==="jail"?"corner jail":s.k==="gojail"?"corner gojail":s.k==="chance"?"chance":"corner";
      h+=`<div class="sq ${cls}" style="grid-row:${r};grid-column:${c}"><div class="nm" style="flex:none">${s.e||"❓"}<br>${s.c}${s.sub?`<br><span style="font-weight:600;font-size:.85em">${s.sub}</span>`:""}</div>${tk}</div>`;return;}
    const o=R.own[i],q=o?R.pl[o].props.find(z=>z.r===R.round&&z.i===i):null;
    h+=`<div onclick="pickSq(${i})" class="sq ${flash===i?"flash":""} ${picked===i?"pick":""}" style="grid-row:${r};grid-column:${c};${o?"background:#fff":""}"><div class="cb" style="background:${COL[s.g]}"></div><div class="nm">${s.n}</div><div class="pr">${o?"":"$200"}</div>
      ${o?`<div class="ownb" style="background:${TEAMS[pBy[o].t].c}"></div><div class="oi" style="background:${TEAMS[pBy[o].t].c}">${pBy[o].n.split(" ").map(x=>x[0]).join("")}</div>`:""}${q&&(q.hotel||q.h)?`<div class="bld">${q.hotel?"🏨":"🏠".repeat(q.h)}</div>`:""}${monoIdx.has(i)?'<div class="star">⭐</div>':""}${tk}</div>`;
  });
  const feed=[];events.slice().reverse().slice(0,9).forEach(ev=>{const rs=R.notesBy[ev.id];if(!rs)return;feed.push(`<div><b>${pBy[ev.u].n}</b> ${label(ev)} → ${rs.m>0?`${rs.m} move${rs.m>1?"s":""}`:"no move yet"}${rs.notes.length?": "+rs.notes.join(", "):""}</div>`);});
  h+=`<div class="center"><h2>TEAM MONOPOLY</h2>
    <div class="mv">${mv?`<div class="sm">${mv.who} · ${mv.sub}</div>${mv.dice?`<div class="dice">${mv.dice.map(d=>dieHTML(d,mv.roll)).join("")}</div>`:""}${mv.txt?`<div class="big">${mv.txt}</div>`:""}`:`<div class="sm">Tap what you did and the die rolls. Life App 3 · Investment 5 · Recruit 2 · 10 calls 1 · 10 contacts 1</div>`}</div>
    <div class="cc"><div class="t">➕ Logging as <b>${pBy[curWho].n}</b></div>
      
      <div class="g5">${Object.keys(ACT).map(k=>`<button title="${ACT[k].l}" onclick="add(curWho,'${k}')">${ACT[k].l.split(" ")[0]}<small>${ACT[k].l.replace(/^\S+\s/,"").replace("Appt ","Appt ")}</small></button>`).join("")}</div>
      <div class="gn"><input type="number" id="n" value="${curN}" min="1" onchange="curN=parseInt(this.value)||10"><button onclick="addNum('calls')">📱 calls</button><button onclick="addNum('cont')">📞 contacts</button></div></div>
    ${banner?`<div class="ban">${banner.cop?'<div class="cop">👮</div>':""}<div style="font-size:clamp(20px,6vw,38px);font-weight:900;color:#fbbf24">${banner.t}</div><div style="font-size:clamp(11px,2.4vw,16px);margin-top:4px">${banner.s}</div></div>`:""}</div>`;
  b.innerHTML=h;
  document.getElementById("rnd").textContent=R.round>1?" · Round "+R.round:"";
  // teams
  const tw={};list.forEach(p=>{const t=pBy[p.u].t;tw[t]=(tw[t]||0)+worth(p);});
  Object.keys(R.tb).forEach(t=>tw[t]=(tw[t]||0)+R.tb[t]);
  const mx=Math.max(1,...Object.values(tw),1);
  const fb=document.getElementById("feedBox");
  fb.innerHTML=events.length?events.slice().reverse().map(ev=>{const rs=R.notesBy[ev.id];if(!rs)return"";return `<div><b>${pBy[ev.u].n}</b> · ${label(ev)} → ${rs.m>0?`${rs.m} move${rs.m>1?"s":""}`:"no move yet"}${rs.notes.length?`<br><span style="color:var(--mid)">${rs.notes.join(", ")}</span>`:""}</div>`;}).join(""):`<div style="color:#9ca3af">Nothing logged yet this week.</div>`;
  // winner panel
  const need=3,ms=R.monos.filter(m=>m.round===R.round);
  const colsBy={};ms.forEach(m=>{const t=pBy[m.u].t;(colsBy[t]=colsBy[t]||new Set()).add(m.g);});
  const early=Object.keys(colsBy).find(t=>colsBy[t].size>=need);
  const ranked=Object.keys(TEAMS).sort((a,b)=>(tw[b]||0)-(tw[a]||0));
  const top=sorted0(list);
  const wn=document.getElementById("win");
  if(false){}
  else if(list.length){wn.className="";wn.innerHTML=`<b>🥇 ${TEAMS[ranked[0]].n} is in the lead</b> with $${(tw[ranked[0]]||0).toLocaleString()}${top?` · Top player: <b>${pBy[top.p.u].n}</b> ($${top.w.toLocaleString()})`:""}<br><span style="color:var(--mid);font-size:12px">How to win: the team with the highest net worth when the week ends Sunday night wins. The game runs the whole week. The top player gets a shout-out.</span>`;}
  else{wn.className="";wn.innerHTML=`<b>How to win</b><br><span style="color:var(--mid);font-size:12px">The team with the highest net worth when the week ends Sunday night wins. The game runs the whole week. The top player gets a shout-out.</span>`;}
  // property detail
  const dt=document.getElementById("det");
  if(picked!==null&&SQ[picked]&&SQ[picked].g){const s=SQ[picked],o=R.own[picked],q=o?R.pl[o].props.find(z=>z.r===R.round&&z.i===picked):null;
    dt.style.display="block";
    dt.innerHTML=`<h4><span style="display:inline-block;width:11px;height:11px;border-radius:2px;background:${COL[s.g]};margin-right:6px"></span>${s.n}</h4>`+(o?`Owner: <b>${pBy[o].n}</b> (${TEAMS[pBy[o].t].n})<br>Built: ${q&&q.hotel?"🏨 hotel":q&&q.h?"🏠".repeat(q.h)+" "+q.h+" house"+(q.h>1?"s":""):"nothing yet"}<br>Worth: $${(200+(q?q.h*100+(q.hotel?300:0):0)).toLocaleString()}${(R.visits[picked]||[]).length?`<br>Visitors this week: ${(R.visits[picked]).map(u=>pBy[u].n.split(" ")[0]).join(", ")}`:""}`:`Open. Anyone who lands here claims it for $200 of net worth.`);
  }else dt.style.display="none";
  // teams (with member dropdowns)
  renderTeams(list,tw,mx);
}
function pHtml(p,w){
    const me=pBy[p.u],hs=p.props.reduce((s,q)=>s+q.h,0),ht=p.props.filter(q=>q.hotel).length;
    const mine=events.filter(e=>e.u===p.u);
    return `<div class="pl ${openP[p.u]?"open":""}"><div class="ph" onclick="tog('${p.u}')"><span class="av" style="background:${TEAMS[me.t].c}">${me.n.split(" ").map(x=>x[0]).join("")}</span><span class="n">${me.n}${p.u===curWho?' <span class="you">you</span>':""}<small>${me.r}</small>${p.jail>0?' <span style="color:#dc2626;font-size:11px;font-weight:800">🚔 in Jail</span>':""}</span><span class="w">$${w.toLocaleString()}</span><span class="chev">&#9660;</span></div>
    <div class="pd"><div class="chips"><div class="chip">Moves<b>${p.moves}</b>this week</div><div class="chip">Properties<b>${p.props.length}</b></div><div class="chip">Houses<b>${hs}</b></div><div class="chip">Hotels<b>${ht}</b></div><div class="chip">Laps<b>${p.laps}</b>passed START</div>${p.pass?'<div class="chip">🎟️<b>Free Pass</b>saved</div>':""}</div>
    ${p.props.map(q=>`<span class="prop"><i style="background:${COL[SQ[q.i].g]}"></i>${SQ[q.i].n} ${q.hotel?"🏨":"🏠".repeat(q.h)}</span>`).join("")}
    <div style="margin-top:6px;font-weight:800;color:var(--text);font-size:12px">Entries this week (remove one to see them move back)</div>
    ${mine.map(e=>`<div class="ent"><span>${label(e)}${R.notesBy[e.id]?` <span style="color:#166534;font-weight:700">· ${R.notesBy[e.id].m} move${R.notesBy[e.id].m===1?"":"s"}</span>`:""}</span><button onclick="removeEv(${e.id})">✕ remove</button></div>`).join("")}</div></div>`
}
let openT=null;
function togT(t){openT=(openT===t)?"none":t;render();}
function renderTeams(list,tw,mx){
  if(openT===null)openT=pBy[curWho].t;
  document.getElementById("teams").innerHTML=Object.keys(TEAMS).sort((a,b)=>(tw[b]||0)-(tw[a]||0)).map(t=>{
    const mem=list.filter(p=>pBy[p.u].t===t).map(p=>({p,w:worth(p)})).sort((a,b)=>b.w-a.w);
    const open=openT===t,mine=pBy[curWho].t===t,bonus=(R.tb[t]||0);
    return `<div class="tm ${open?"open":""}"><div class="tmh" onclick="togT('${t}')"><b><i style="background:${TEAMS[t].c}"></i>${TEAMS[t].n}${mine?' <span class="you">your team</span>':""}<span class="chev">&#9660;</span></b><div>$${(tw[t]||0).toLocaleString()} net worth · ${mem.length} playing</div><div class="bar"><span style="width:${Math.round((tw[t]||0)/mx*100)}%;background:${TEAMS[t].c}"></span></div></div>
    ${open?`<div class="tmb">${mem.length?mem.map(({p,w})=>pHtml(p,w)).join(""):`<div style="font-size:12.5px;color:#9ca3af;padding:6px 2px">Nobody on this team has logged anything yet this week.</div>`}${bonus?`<div style="font-size:12px;color:var(--mid);padding:4px 2px">💝 Includes +$${bonus} from a Pay It Forward Chance card.</div>`:""}</div>`:""}</div>`;}).join("");
}
function sorted0(l){return l.map(p=>({p,w:worth(p)})).sort((a,b)=>b.w-a.w)[0];}
function pickSq(i){picked=(picked===i||!SQ[i].g)?null:i;render();}
function tog(u){openP[u]=!openP[u];render();}
// controls
document.getElementById("who").innerHTML=P.map(p=>`<option value="${p.id}">${p.n} (${p.r})</option>`).join("");
function setRent(v){RENT=v;R=run(events);syncDisp();document.querySelectorAll('.rentopt button').forEach((b,i)=>b.classList.toggle('on',(i===1)===v));render();}
function confetti(big,col){
  const c=document.getElementById("cv"),dpr=window.devicePixelRatio||1,W=innerWidth,H=innerHeight;c.width=W*dpr;c.height=H*dpr;const x=c.getContext("2d");x.scale(dpr,dpr);
  const cols=col?[col,"#fbbf24","#fff"]:["#f26b21","#0f766e","#7c3aed","#fbbf24","#ef4444","#3b82f6"],N=big?220:90,ps=[];
  for(let i=0;i<N;i++)ps.push({x:W/2+(Math.random()-.5)*W*.5,y:H*.3,vx:(Math.random()-.5)*14,vy:-Math.random()*13-3,g:.28+Math.random()*.15,s:6+Math.random()*7,r:Math.random()*6.28,vr:(Math.random()-.5)*.35,c:cols[i%cols.length]});
  let t0=null;const dur=big?3800:2400;const f=ts=>{if(!t0)t0=ts;const el=ts-t0;x.clearRect(0,0,W,H);ps.forEach(p=>{p.vy+=p.g;p.vx*=.992;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.globalAlpha=Math.max(0,1-el/dur);x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore();});if(el<dur)requestAnimationFrame(f);else x.clearRect(0,0,W,H);};requestAnimationFrame(f);
}
seed();R=run(events);syncDisp();render();
</script></body></html>
