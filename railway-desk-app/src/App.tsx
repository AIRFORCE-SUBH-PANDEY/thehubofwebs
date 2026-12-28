import { useEffect, useMemo, useState } from "react";
import {
  Activity, AlertTriangle, ArrowDownUp, ArrowRight, Bot, CalendarDays, Check,
  ChevronDown, Clock3, Compass, Gauge, MapPin, Menu, MessageSquare, Navigation,
  Search, ShieldCheck, Signal, SlidersHorizontal, Sparkles, Ticket, TrainFront,
  Users, Wifi, X, Zap
} from "lucide-react";
import { TextFlippingBoard } from "@/components/ui/text-flipping-board";

type Train = { no:string; name:string; from:string; to:string; dep:string; arr:string; status:string; delay:number; speed:number; platform:string; type:string; };
const trains:Train[] = [
 {no:"12951",name:"Mumbai Rajdhani",from:"Mumbai Central",to:"New Delhi",dep:"16:35",arr:"08:35",status:"ON TIME",delay:0,speed:126,platform:"5",type:"Rajdhani"},
 {no:"12002",name:"Shatabdi Express",from:"New Delhi",to:"Bhopal Jn",dep:"06:00",arr:"14:25",status:"RUNNING",delay:4,speed:108,platform:"2",type:"Shatabdi"},
 {no:"12301",name:"Howrah Rajdhani",from:"Howrah Jn",to:"New Delhi",dep:"16:50",arr:"09:55",status:"ON TIME",delay:0,speed:132,platform:"9",type:"Rajdhani"},
 {no:"12627",name:"Karnataka Express",from:"KSR Bengaluru",to:"New Delhi",dep:"19:20",arr:"10:30",status:"DELAYED",delay:18,speed:94,platform:"3",type:"Express"},
 {no:"12649",name:"Sampark Kranti",from:"Yeshvantpur",to:"Hazrat Nizamuddin",dep:"13:50",arr:"06:20",status:"RUNNING",delay:7,speed:112,platform:"1",type:"Express"},
 {no:"12295",name:"Sanghamitra Express",from:"SMVT Bengaluru",to:"Danapur",dep:"09:00",arr:"16:20",status:"ON TIME",delay:0,speed:101,platform:"6",type:"Express"}
];
const stations=["Mumbai Central","Surat","Vadodara","Ratlam","Kota","New Delhi"];
const tabs=["Live Network","Journey Planner","Seat Selection","Signal Control","Legacy Tools"];
const messages=["INDIAN RAILWAYS • NATIONAL NETWORK","LIVE TRAIN TRACKING • ROUTE INTELLIGENCE","SELECT YOUR JOURNEY • CHOOSE YOUR SEAT","RAILWAY CONTROL • SIGNALS • TELEMETRY"];
const seats=Array.from({length:56},(_,i)=>i+1);
const occupied=new Set([2,7,12,16,34,36,40,45,51]);
const reserved=new Set([19,20,30,49,55]);
const money=(n:number)=>"₹"+n.toLocaleString("en-IN");
function Metric({label,value,sub,icon:Icon}:{label:string;value:string;sub:string;icon:any}){return <div className="metric"><div className="metric-top"><span>{label}</span><Icon size={15}/></div><strong>{value}</strong><small>{sub}</small></div>}
function Status({value}:{value:string}){return <span className={"status-pill "+(value==="DELAYED"?"warning":value==="ON TIME"?"good":"blue")}>{value}</span>}
function App(){
 const [tab,setTab]=useState("Live Network"),[selected,setSelected]=useState(trains[0]),[query,setQuery]=useState(""),[from,setFrom]=useState("Mumbai Central"),[to,setTo]=useState("New Delhi"),[date,setDate]=useState("2026-12-30"),[passengers,setPassengers]=useState(1),[travelClass,setTravelClass]=useState("AC 3 Tier"),[selectedSeats,setSelectedSeats]=useState<number[]>([]),[aiOpen,setAiOpen]=useState(true),[notice,setNotice]=useState("AI route analysis ready · 6 train services in view"),[showStops,setShowStops]=useState(false);
 const filtered=useMemo(()=>trains.filter(t=>(t.name+" "+t.no+" "+t.from+" "+t.to).toLowerCase().includes(query.toLowerCase())),[query]);
 const recommended=useMemo(()=>[...trains].sort((a,b)=>(a.delay*2+a.speed*-0.04)-(b.delay*2+b.speed*-0.04))[0],[from,to,date]);
 const fare=travelClass==="1 AC"?2450:travelClass==="2 AC"?1580:travelClass==="AC 3 Tier"?1120:travelClass==="Sleeper"?420:180;
 const toggleSeat=(n:number)=>{if(occupied.has(n))return;setSelectedSeats(v=>v.includes(n)?v.filter(x=>x!==n):v.length<passengers?[...v,n]:[...v.slice(1),n])};
 const plan=()=>{setTab("Seat Selection");setSelected(recommended);setNotice("AI selected a shortlist using journey time, delay and service speed. Review before booking.");};
 return <div className="rail-app">
  <header className="rail-top">
   <div className="rail-brand"><div className="brand-mark"><TrainFront size={22}/></div><div><div className="brand-kicker">भारतीय रेल · INDIAN RAILWAYS</div><h1>RAILWAY DESK <span>／ INTELLIGENCE</span></h1><p>Passenger network · Journey operations · Signal intelligence</p></div></div>
   <div className="top-right"><span className="live-indicator"><i/> NETWORK ONLINE</span><span className="top-date"><CalendarDays size={14}/> {new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}</span><button className="icon-button" onClick={()=>setAiOpen(v=>!v)} title="Toggle AI assistant"><Bot size={18}/></button></div>
  </header>
  <section className="flap-hero">
   <div className="flap-label"><span><Activity size={13}/> NATIONAL RAILWAY INFORMATION SYSTEM</span><span>ACETERNITY UI · REACT · MOTION</span></div>
   <TextFlippingBoard text={messages[Math.min(tabs.indexOf(tab),3)]} duration={1.1} className="rail-flap"/>
   <div className="flap-foot"><span>CONTROL ROOM / {tab.toUpperCase()}</span><span>LIVE BOARD · AUTO REFRESH</span></div>
  </section>
  <div className="metric-row">
   <Metric label="SERVICES MONITORED" value="1,100+" sub="National train directory" icon={TrainFront}/>
   <Metric label="TRAINS IN VIEW" value={String(trains.length).padStart(2,"0")} sub="Sample live operations feed" icon={Navigation}/>
   <Metric label="NETWORK STATUS" value="STABLE" sub="No system-wide alerts" icon={ShieldCheck}/>
   <Metric label="AI JOURNEY ASSIST" value="READY" sub="Recommendations require review" icon={Sparkles}/>
  </div>
  <nav className="rail-tabs">{tabs.map((t,i)=><button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}><span>0{i+1}</span>{t}</button>)}</nav>
  {tab==="Live Network"&&<main className="network-layout">
   <aside className="surface train-list">
    <div className="surface-heading"><div><small>NETWORK MONITOR</small><h2>Tracking list</h2></div><span className="count-tag">{filtered.length} TRAINS</span></div>
    <div className="searchbox"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search train / number / station"/></div>
    <div className="train-items">{filtered.map(t=><button key={t.no} className={"train-item "+(selected.no===t.no?"chosen":"")} onClick={()=>setSelected(t)}>
      <div className="train-item-head"><b>{t.name}</b><Status value={t.status}/></div><small>{t.no} · {t.type}</small><div className="mini-route"><span>{t.from}</span><i/><span>{t.to}</span></div><div className="train-meta"><span><Clock3 size={11}/> {t.dep}</span><span><Gauge size={11}/> {t.speed} km/h</span><span>PF {t.platform}</span></div>
    </button>)}</div>
    <div className="list-footer"><span className="green-dot"/> Feed simulation · refreshes locally</div>
   </aside>
   <section className="map-column">
    <div className="surface map-surface">
     <div className="map-toolbar"><div><small>LIVE NETWORK MAP</small><h2>{selected.from} <ArrowRight size={16}/> {selected.to}</h2></div><div className="map-actions"><button onClick={()=>setShowStops(v=>!v)}><SlidersHorizontal size={13}/> {showStops?"Hide stops":"Show stops"}</button><button onClick={()=>setNotice("Map centred on "+selected.name)}><Compass size={14}/> Re-centre</button></div></div>
     <div className="rail-map">
      <svg viewBox="0 0 900 570" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Schematic railway network map">
       <defs><pattern id="grid" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M38 0H0V38" fill="none" stroke="#284253" strokeWidth="1" opacity=".45"/></pattern><pattern id="blocks" width="140" height="100" patternUnits="userSpaceOnUse"><path d="M10 8h92v48H10zM105 60h27v28h-27zM-20 68h28v25h-28z" fill="#203344" stroke="#31495a" strokeWidth="2" opacity=".55"/></pattern></defs>
       <rect width="900" height="570" fill="#101c28"/><rect width="900" height="570" fill="url(#grid)"/><rect width="900" height="570" fill="url(#blocks)"/>
       {Array.from({length:13},(_,i)=><path key={i} d={`M${-40+i*86} 0 L${120+i*45} 570`} stroke="#34424b" strokeWidth="10" opacity=".38" fill="none"/>)}
       {Array.from({length:10},(_,i)=><path key={"h"+i} d={`M0 ${40+i*57} L900 ${10+i*59}`} stroke="#2c3c48" strokeWidth="8" opacity=".45" fill="none"/>)}
       <path d="M-20 455 L130 390 L260 420 L390 290 L530 320 L660 170 L920 105" fill="none" stroke="#b86d31" strokeWidth="13" opacity=".18"/><path d="M-20 455 L130 390 L260 420 L390 290 L530 320 L660 170 L920 105" fill="none" stroke="#f3a44e" strokeWidth="4"/><path d="M-20 455 L130 390 L260 420 L390 290 L530 320 L660 170 L920 105" fill="none" stroke="#ffe1ae" strokeWidth="1" strokeDasharray="3 10"/>
       <path d="M0 110 L170 170 L320 130 L470 205 L650 240 L900 330" fill="none" stroke="#5ca9d3" strokeWidth="3" strokeDasharray="8 9" opacity=".8"/>
       {[["MUMBAI",130,390],["SURAT",260,420],["VADODARA",390,290],["KOTA",530,320],["NEW DELHI",660,170]].map(([n,x,y]:any)=><g key={n}><circle cx={x} cy={y} r="10" fill="#f2a34a" stroke="#ffe4bd" strokeWidth="2"/><circle cx={x} cy={y} r="20" fill="none" stroke="#f2a34a" opacity=".3"/><text x={x+15} y={y-14} fill="#eaf6ff" fontSize="12" fontWeight="700">{n}</text></g>)}
       <g transform="translate(390 290)"><circle r="17" fill="#e98a38" opacity=".2"/><circle r="7" fill="#ffd28c" stroke="#fff" strokeWidth="2"/><path d="M-4 0h8M0 -4v8" stroke="#182635" strokeWidth="2"/></g>
      </svg>
      <div className="map-legend"><span><i className="legend-amber"/> Selected train route</span><span><i className="legend-blue"/> Alternate corridor</span><span><i className="legend-dot"/> Stations</span></div>
      <div className="map-zoom"><button onClick={()=>setNotice("Map zoomed in")}>＋</button><span>100%</span><button onClick={()=>setNotice("Map zoomed out")}>－</button></div>
     </div>
     <div className="telemetry"><div><small>ACTIVE TRAINS / VOLUME</small><div className="bars">{[34,58,45,78,52,90,66,48,74,57,82,62].map((v,i)=><i key={i} style={{height:v+"%"}}/>)}</div></div><div><small>TELEMETRY / LATENCY</small><div className="bars amber">{[30,48,66,42,78,57,84,51,64,38,73,55].map((v,i)=><i key={i} style={{height:v+"%"}}/>)}</div></div><div><small>FLEET VELOCITY / KM/H</small><div className="bars blue">{[65,54,72,47,85,68,59,77,44,70,56,82].map((v,i)=><i key={i} style={{height:v+"%"}}/>)}</div></div></div>
    </div>
    <div className="surface selected-train"><div className="surface-heading"><div><small>SELECTED SERVICE</small><h2>{selected.no} · {selected.name}</h2></div><Status value={selected.status}/></div><div className="selected-grid"><div><small>ORIGIN</small><b>{selected.from}</b><strong>{selected.dep}</strong></div><div className="selected-arrow"><ArrowRight/></div><div><small>DESTINATION</small><b>{selected.to}</b><strong>{selected.arr}</strong></div><div><small>LIVE SPEED</small><b>{selected.speed} km/h</b></div><div><small>PLATFORM</small><b>{selected.platform}</b></div><div><small>DELAY</small><b>{selected.delay?selected.delay+" min":"On schedule"}</b></div></div><button className="primary-button" onClick={()=>{setFrom(selected.from);setTo(selected.to);setTab("Journey Planner")}}>Plan journey on this service <ArrowRight size={15}/></button></div>
   </section>
   <aside className="surface right-panel"><div className="surface-heading"><div><small>AI OPERATIONS ASSISTANT</small><h2>Service intelligence</h2></div><Bot size={20}/></div>
    <div className="ai-highlight"><Sparkles size={17}/><b>Recommendation engine</b><p>Comparing schedule, speed and delay indicators for the selected service.</p></div>
    <div className="detail-block"><small>ROUTE PROGRESS</small>{stations.map((s,i)=><div className={"progress-stop "+(i<3?"passed":i===3?"current":"")} key={s}><i/ ><div><b>{s}</b><small>{i===0?"Origin":i===5?"Destination":i===3?"Next major stop":"Scheduled stop"}</small></div></div>)}</div>
    <div className="detail-block"><small>LIVE TELEMETRY</small><div className="data-line"><span>Average speed</span><b>{selected.speed} km/h</b></div><div className="data-line"><span>Schedule variance</span><b>{selected.delay} min</b></div><div className="data-line"><span>Occupancy estimate</span><b>74%</b></div><div className="data-line"><span>Signal status</span><b className="green-text">CLEAR</b></div></div>
    <button className="outline-button" onClick={()=>setAiOpen(v=>!v)}><Bot size={15}/> {aiOpen?"Hide":"Show"} AI assistant</button>
   </aside>
  </main>}
  {tab==="Journey Planner"&&<main className="planner-layout">
   <section className="surface planner-main"><div className="surface-heading"><div><small>SMART JOURNEY PLANNER</small><h2>Find your train</h2><p>Compare services and intermediate stops before choosing a class.</p></div><Sparkles className="orange-text"/></div>
    <div className="journey-fields"><label>FROM STATION<select value={from} onChange={e=>setFrom(e.target.value)}>{["Mumbai Central","New Delhi","Howrah Jn","KSR Bengaluru","Yeshvantpur","SMVT Bengaluru"].map(s=><option key={s}>{s}</option>)}</select></label><button className="swap-button" onClick={()=>{setFrom(to);setTo(from)}}><ArrowDownUp size={17}/></button><label>TO STATION<select value={to} onChange={e=>setTo(e.target.value)}>{["New Delhi","Mumbai Central","Surat","Bhopal Jn","Howrah Jn","Danapur"].map(s=><option key={s}>{s}</option>)}</select></label><label>JOURNEY DATE<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><label>PASSENGERS<select value={passengers} onChange={e=>{setPassengers(Number(e.target.value));setSelectedSeats([])}}>{[1,2,3,4,5,6].map(n=><option key={n} value={n}>{n} passenger{n>1?"s":""}</option>)}</select></label></div>
    <button className="primary-button search-trains" onClick={()=>setNotice("AI compared available sample services for "+from+" → "+to)}><Search size={16}/> Find trains with AI assistance</button>
    <div className="ai-recommendation"><div className="ai-rec-title"><Sparkles size={16}/> AI RECOMMENDATION <span>BEST MATCH</span></div><h3>{recommended.name}</h3><p>{recommended.no} · {recommended.from} → {recommended.to}</p><div className="rec-stats"><span><Clock3/> {recommended.dep} – {recommended.arr}</span><span><Gauge/> {recommended.speed} km/h</span><span><ShieldCheck/> {recommended.delay===0?"On-time record":"Delay-aware option"}</span></div><p className="ai-explain">Suggested using the currently available schedule, service speed and delay fields. Verify final availability before booking.</p><button className="primary-button" onClick={plan}>Choose this service <ArrowRight size={15}/></button></div>
    <div className="surface-subheading"><h3>Alternative services</h3><span>{trains.length} sample services</span></div>
    <div className="service-table">{trains.map(t=><div className="service-row" key={t.no}><div><b>{t.no} · {t.name}</b><small>{t.from} → {t.to}</small></div><div><b>{t.dep}</b><small>Departure</small></div><div><Status value={t.status}/><small>{t.delay? t.delay+" min delay":"Scheduled"}</small></div><button onClick={()=>{setSelected(t);setTab("Seat Selection")}}>Select <ArrowRight size={13}/></button></div>)}</div>
   </section>
   <aside className="surface right-panel"><small>JOURNEY OPTIONS</small><h2>Route preferences</h2><div className="option-row"><span>Show intermediate stops</span><button className={"toggle "+(showStops?"on":"")} onClick={()=>setShowStops(v=>!v)}><i/></button></div>{showStops&&<div className="stop-chips">{stations.map(s=><span key={s}>{s}</span>)}</div>}<div className="option-row"><span>Prefer fewer changes</span><b className="green-text">ON</b></div><div className="option-row"><span>Compare fare & duration</span><b className="green-text">ON</b></div><div className="ai-highlight"><Bot size={17}/><b>AI decision support</b><p>Recommendations are based on the schedule data currently loaded in this demo. Live availability and real AI require connected services.</p></div></aside>
  </main>}
  {tab==="Seat Selection"&&<main className="booking-layout">
   <section className="surface booking-main"><div className="surface-heading"><div><small>PASSENGER RESERVATION</small><h2>Select class & seats</h2><p>{selected.no} · {selected.name} · {selected.from} to {selected.to}</p></div><Ticket className="orange-text"/></div>
    <div className="class-grid">{["1 AC","2 AC","AC 3 Tier","Sleeper","General"].map((c,i)=><button key={c} className={"class-card "+(travelClass===c?"selected":"")} onClick={()=>{setTravelClass(c);setSelectedSeats([])}}><span>{["✦","▦","▤","▥","◫"][i]}</span><b>{c}</b><strong>{money([2450,1580,1120,420,180][i])}</strong><small>{["Private cabin","2-berth coupe","Standard AC","Non-AC sleeper","Unreserved"][i]}</small></button>)}</div>
    <div className="seat-header"><div><h3>Coach seat map</h3><small>Tap seats to select · {travelClass}</small></div><div className="seat-legend"><span><i className="free"/> Available</span><span><i className="taken"/> Occupied</span><span><i className="chosen-seat"/> Selected</span></div></div>
    <div className="coach-label">COACH {travelClass==="1 AC"?"H1":travelClass==="2 AC"?"A1":travelClass==="AC 3 Tier"?"B1":travelClass==="Sleeper"?"S1":"GS"} <span>ENTRY ↑</span></div>
    <div className="seat-map"><div className="seat-grid">{seats.map(n=><button key={n} disabled={occupied.has(n)} className={(occupied.has(n)?"occupied ":reserved.has(n)?"reserved ":"available ")+(selectedSeats.includes(n)?"selected-seat":"")} onClick={()=>toggleSeat(n)}>{n}</button>)}</div><div className="seat-side"><span>WINDOW</span><span>PASSAGE</span><span>WINDOW</span></div></div>
    <div className="booking-actions"><div><small>SELECTED SEATS</small><b>{selectedSeats.length?selectedSeats.join(", "):"None selected"}</b></div><div><small>ESTIMATED TOTAL</small><b>{money(fare*passengers)}</b></div><button className="primary-button" disabled={selectedSeats.length!==passengers} onClick={()=>setNotice("Seat selection saved in this demo. No ticket or payment has been issued.")}>Confirm seats <Check size={15}/></button></div>
   </section>
   <aside className="surface right-panel"><small>FARE SUMMARY</small><h2>Journey details</h2><div className="fare-route"><b>{selected.from}</b><ArrowRight/><b>{selected.to}</b></div><div className="data-line"><span>Train</span><b>{selected.no}</b></div><div className="data-line"><span>Class</span><b>{travelClass}</b></div><div className="data-line"><span>Passengers</span><b>{passengers}</b></div><div className="data-line"><span>Base fare / person</span><b>{money(fare)}</b></div><div className="fare-total"><small>ESTIMATED TOTAL</small><strong>{money(fare*passengers)}</strong></div><div className="ai-highlight"><Sparkles size={16}/><b>Seat suggestion</b><p>Choose adjacent available seats where possible. Seat status shown here is illustrative, not a live reservation feed.</p></div></aside>
  </main>}
  {tab==="Signal Control"&&<main className="signal-layout"><section className="surface signal-main"><div className="surface-heading"><div><small>RAILWAY INTERLOCKING & DISPATCH</small><h2>Signal control overview</h2></div><Signal className="orange-text"/></div><div className="signal-track">{["MUMBAI CENTRAL","DADAR","THANE","SURAT","VADODARA","RATLAM","KOTA","NEW DELHI"].map((s,i)=><div className="signal-station" key={s}><div className={"signal-light "+(i===3?"amber-light":i===6?"red-light":"green-light")}/><b>{s}</b><small>LINE {i+1} · {i===6?"CAUTION":i===3?"RESTRICTED":"CLEAR"}</small></div>)}</div><div className="signal-table"><div className="signal-row header"><span>TRAIN</span><span>SECTION</span><span>ASPECT</span><span>CONTROL</span></div>{trains.slice(0,5).map((t,i)=><div className="signal-row" key={t.no}><b>{t.no}</b><span>{stations[i%stations.length]}</span><span className={i===2?"amber-text":"green-text"}>{i===2?"CAUTION":"CLEAR"}</span><button onClick={()=>setNotice("Signal request for "+t.no+" logged in simulation only.")}>View log</button></div>)}</div><div className="ai-highlight"><AlertTriangle size={17}/><b>Safety notice</b><p>This is a visual training/simulation interface. It is not connected to railway signalling equipment and cannot issue real movement authorities.</p></div></section><aside className="surface right-panel"><small>CONTROL ROOM</small><h2>System status</h2><Metric label="SIGNALS" value="24" sub="Sample signal assets" icon={Signal}/><Metric label="TRACK SECTIONS" value="08" sub="Schematic route sections" icon={Activity}/><Metric label="ALERTS" value="01" sub="Illustrative caution state" icon={AlertTriangle}/></aside></main>}
  {tab==="Legacy Tools"&&<main className="legacy-wrap"><div className="surface legacy-intro"><small>COMPATIBILITY WORKSPACE</small><h2>Existing railway tools</h2><p>The original train directory, search, booking and analytics implementation is preserved below.</p></div><iframe title="Original Railway Desk tools" src="../railway-desk-legacy.html" className="legacy-frame"/></main>}
  {aiOpen&&<div className="ai-float"><div className="ai-float-head"><span><Bot size={16}/> RAIL AI ASSISTANT</span><button onClick={()=>setAiOpen(false)}><X size={15}/></button></div><p>{notice}</p><button onClick={()=>setTab("Journey Planner")}><Sparkles size={13}/> Get journey recommendation</button></div>}
  <footer className="rail-footer"><span>RAILWAY DESK · INDEPENDENT SIMULATION</span><span><Wifi size={12}/> DEMO DATA · NOT AN OFFICIAL BOOKING OR SIGNALLING SERVICE</span></footer>
 </div>
}
export default App;
