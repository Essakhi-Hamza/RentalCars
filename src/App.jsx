import React, { useState } from 'react';
import { C } from './theme';
import { client, activeRental, vehicles, notifications as NOTIFS, rentalHistory, contracts, emergencyContacts, agencyPhone, agencyWhatsApp } from './data';

/* ── Shared components ─────────────────────────────────────────── */

const GoldBtn = ({ label, onClick, outline, full, icon, small }) => (
  <button onClick={onClick} style={{
    background: outline ? 'transparent' : 'linear-gradient(135deg,#C9A84C,#A07830)',
    color: outline ? C.gold : '#0A0A0A',
    border: outline ? `1.5px solid ${C.gold}` : 'none',
    borderRadius: 10, padding: small ? '8px 16px' : '13px 24px',
    fontFamily:'Inter,sans-serif', fontWeight:700, fontSize: small ? 11 : 12,
    letterSpacing:1.4, textTransform:'uppercase', cursor:'pointer',
    width: full ? '100%' : 'auto', display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8,
    boxShadow: outline ? 'none' : '0 4px 20px rgba(201,168,76,0.3)',
    transition:'opacity .2s',
  }}
    onMouseOver={e=>e.currentTarget.style.opacity='.8'}
    onMouseOut={e=>e.currentTarget.style.opacity='1'}
  >{icon&&<span>{icon}</span>}{label}</button>
);

const Badge = ({ status }) => {
  const cfg = {
    active:    { bg:'rgba(76,175,114,0.15)',  fg:C.success, lbl:'Active'    },
    available: { bg:'rgba(76,175,114,0.15)',  fg:C.success, lbl:'Available' },
    rented:    { bg:'rgba(217,79,79,0.15)',   fg:C.danger,  lbl:'Rented'    },
    completed: { bg:'rgba(160,152,128,0.15)', fg:C.textSec, lbl:'Completed' },
  };
  const c = cfg[status] || cfg.available;
  return (
    <span style={{ background:c.bg, color:c.fg, border:`1px solid ${c.fg}30`, borderRadius:99, padding:'3px 10px', fontSize:11, fontWeight:600, display:'inline-flex', alignItems:'center', gap:5 }}>
      <span style={{ width:6, height:6, borderRadius:'50%', background:c.fg, display:'inline-block' }}/>
      {c.lbl}
    </span>
  );
};

const Card = ({ children, style, onClick }) => (
  <div onClick={onClick} style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:14, padding:16, cursor: onClick ? 'pointer' : 'default', ...style }}>
    {children}
  </div>
);

const SecLabel = ({ children }) => (
  <div style={{ fontSize:10, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:C.textMut, marginBottom:10 }}>{children}</div>
);

const BackBtn = ({ onClick }) => (
  <button onClick={onClick} style={{ width:40, height:40, borderRadius:'50%', background:'rgba(0,0,0,0.5)', border:'none', color:'#fff', fontSize:22, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>‹</button>
);

const Inp = ({ label, value, onChange, type }) => (
  <div style={{ marginBottom:14 }}>
    {label && <div style={{ fontSize:11, fontWeight:600, letterSpacing:1.5, textTransform:'uppercase', color:C.textSec, marginBottom:5 }}>{label}</div>}
    <input type={type||'text'} value={value} onChange={e=>onChange(e.target.value)} style={{ width:'100%', padding:'13px 15px', background:C.surfaceHi, border:`1px solid ${C.border}`, borderRadius:10, color:C.text, fontFamily:'Inter,sans-serif', fontSize:14, outline:'none', transition:'border .2s' }}
      onFocus={e=>e.target.style.borderColor=C.gold} onBlur={e=>e.target.style.borderColor=C.border} />
  </div>
);

const daysLeft = () => Math.ceil((new Date(activeRental.returnDate)-new Date())/86400000);

/* ── LOGIN ──────────────────────────────────────────────────────── */
function Login({ onLogin }) {
  const [email,setEmail]=useState(''); const [code,setCode]=useState(''); const [err,setErr]=useState(''); const [lang,setLang]=useState('EN');
  const submit=()=>{ if(!email.trim()||!code.trim()){setErr('Enter your email and access code.');return;} onLogin(); };
  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(160deg,#0D0C07,#0A0A0A,#0D0C07)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ position:'absolute', top:20, right:20, display:'flex', gap:8 }}>
        {['EN','FR','AR'].map(l=>(
          <button key={l} onClick={()=>setLang(l)} style={{ padding:'4px 12px', borderRadius:99, border:`1px solid ${lang===l?C.gold:C.border}`, background:lang===l?'rgba(201,168,76,0.1)':'transparent', color:lang===l?C.gold:C.textSec, fontWeight:600, fontSize:11, cursor:'pointer', fontFamily:'Inter,sans-serif' }}>{l}</button>
        ))}
      </div>
      <div style={{ width:'100%', maxWidth:420 }}>
        <div style={{ textAlign:'center', marginBottom:40 }}>
          <div style={{ width:76, height:76, borderRadius:'50%', border:`1.5px solid ${C.gold}`, background:'rgba(201,168,76,0.08)', display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:20 }}>
            <span style={{ fontSize:36, color:C.gold, fontFamily:'Cormorant Garamond,serif', fontWeight:300 }}>L</span>
          </div>
          <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:28, fontWeight:300, color:C.text }}>Welcome to LuxRent</div>
          <div style={{ fontSize:11, letterSpacing:3, textTransform:'uppercase', color:C.textSec, marginTop:6 }}>Premium Car Rental Experience</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:24 }}>
          <div style={{ flex:1, height:1, background:C.border }}/><span style={{ color:C.gold }}>◆</span><div style={{ flex:1, height:1, background:C.border }}/>
        </div>
        <div style={{ display:'flex', gap:10, background:'rgba(201,168,76,0.07)', border:'1px solid rgba(201,168,76,0.2)', borderRadius:10, padding:'12px 16px', marginBottom:24 }}>
          <span style={{ fontSize:18 }}>📱</span>
          <span style={{ fontSize:12, color:C.textSec, lineHeight:1.6 }}>Scan the QR code at our reception to get started.</span>
        </div>
        <Card>
          <Inp label="Email Address" value={email} onChange={setEmail} type="email"/>
          <Inp label="Access Code"   value={code}  onChange={setCode}  type="password"/>
          {err && <div style={{ color:C.danger, fontSize:12, marginBottom:12 }}>⚠ {err}</div>}
          <GoldBtn label="Sign In" onClick={submit} full icon="→"/>
          <div style={{ textAlign:'center', marginTop:16, fontSize:12, color:C.textMut }}>Forgot your code? Contact the agency.</div>
        </Card>
      </div>
    </div>
  );
}

/* ── HOME ───────────────────────────────────────────────────────── */
function Home({ go, notifs, setNotifs }) {
  const d=daysLeft(), pc=d<=1?C.danger:d<=3?C.warning:C.success, unread=notifs.filter(n=>!n.read).length;
  return (
    <div style={{ padding:16, paddingBottom:40 }}>
      <div style={{ background:'linear-gradient(160deg,#141208,#0A0A0A)', borderRadius:16, padding:'20px 16px', marginBottom:20 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
          <div>
            <div style={{ fontSize:10, letterSpacing:2, textTransform:'uppercase', color:C.textSec }}>Welcome back,</div>
            <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:28, fontWeight:300, color:C.text, marginTop:4 }}>{client.fullName.split(' ')[0]}</div>
          </div>
          <button onClick={()=>go('notifications')} style={{ width:42, height:42, borderRadius:'50%', background:C.surface, border:`1px solid ${C.border}`, cursor:'pointer', position:'relative', fontSize:18, display:'flex', alignItems:'center', justifyContent:'center' }}>
            🔔{unread>0&&<span style={{ position:'absolute', top:-2, right:-2, minWidth:18, height:18, borderRadius:9, background:C.danger, fontSize:9, fontWeight:700, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center' }}>{unread}</span>}
          </button>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:16 }}>
          <div style={{ flex:1, height:1, background:C.goldDark||'#A07830' }}/><span style={{ color:C.gold, fontSize:9 }}>◆</span><div style={{ flex:3, height:1, background:C.border }}/>
        </div>
      </div>

      <SecLabel>Your Current Rental</SecLabel>
      <div onClick={()=>go('rentalDetail')} style={{ position:'relative', borderRadius:16, overflow:'hidden', height:230, cursor:'pointer', marginBottom:20, boxShadow:'0 8px 32px rgba(0,0,0,0.5)' }}>
        <img src={activeRental.vehicleImage} alt="" style={{ width:'100%', height:'100%', objectFit:'cover', position:'absolute' }}/>
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(0,0,0,0.9),transparent 55%)' }}/>
        <div style={{ position:'absolute', top:14, right:14, background:pc+'DD', borderRadius:10, padding:'6px 12px', textAlign:'center' }}>
          <div style={{ fontSize:20, fontWeight:700, color:'#fff', lineHeight:1 }}>{Math.max(0,d)}</div>
          <div style={{ fontSize:10, color:'rgba(255,255,255,0.85)' }}>days left</div>
        </div>
        <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:16 }}>
          <Badge status="active"/>
          <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:22, color:'#fff', marginTop:6 }}>{activeRental.vehicleName}</div>
          <div style={{ fontSize:12, color:C.textSec, marginTop:4 }}>📅 Return: {activeRental.returnDate}</div>
        </div>
      </div>

      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
        <SecLabel>Notifications</SecLabel>
        <button onClick={()=>go('notifications')} style={{ background:'none', border:'none', color:C.gold, fontSize:12, fontWeight:600, cursor:'pointer', paddingBottom:10 }}>See All</button>
      </div>
      {notifs.slice(0,3).map(n=>(
        <Card key={n.id} style={{ marginBottom:8, borderColor:!n.read?'rgba(201,168,76,0.3)':C.border, background:!n.read?'rgba(201,168,76,0.03)':C.surface }}>
          <div style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
            <div style={{ width:36, height:36, borderRadius:'50%', background:'rgba(201,168,76,0.1)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0 }}>{n.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:600, color:C.text }}>{n.title}</div>
              <div style={{ fontSize:12, color:C.textSec, marginTop:3, lineHeight:1.5 }}>{n.message}</div>
              <div style={{ fontSize:11, color:C.textMut, marginTop:4 }}>{n.date}</div>
            </div>
            {!n.read&&<div style={{ width:8, height:8, borderRadius:'50%', background:C.gold, flexShrink:0, marginTop:4 }}/>}
          </div>
        </Card>
      ))}

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginTop:20 }}>
        {[{icon:'🚗',label:'Our Cars',sc:'cars',color:C.gold},{icon:'🗺️',label:'Map',sc:'map',color:C.info},{icon:'🆘',label:'Emergency',sc:'emergency',color:C.danger}].map(a=>(
          <button key={a.sc} onClick={()=>go(a.sc)} style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:12, padding:'16px 8px', cursor:'pointer', textAlign:'center', transition:'border .2s', fontFamily:'Inter,sans-serif' }}
            onMouseOver={e=>e.currentTarget.style.borderColor=a.color} onMouseOut={e=>e.currentTarget.style.borderColor=C.border}>
            <div style={{ width:48, height:48, borderRadius:'50%', background:a.color+'18', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 8px', fontSize:22 }}>{a.icon}</div>
            <div style={{ fontSize:11, fontWeight:600, color:C.textSec }}>{a.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── RENTAL DETAIL ──────────────────────────────────────────────── */
function RentalDetail({ go }) {
  const r=activeRental, d=daysLeft(), sc=d<=1?C.danger:d<=3?C.warning:C.success, sb=d<=1?'rgba(217,79,79,0.1)':d<=3?'rgba(232,169,58,0.1)':'rgba(76,175,114,0.1)';
  const days=Math.ceil((new Date(r.returnDate)-new Date(r.startDate))/86400000), total=days*r.dailyRate;
  const SR=({l,v})=>(<div style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:`1px solid ${C.border}` }}><span style={{ fontSize:13, color:C.textSec }}>{l}</span><span style={{ fontSize:13, fontWeight:600, color:C.text }}>{v}</span></div>);
  return (
    <div style={{ paddingBottom:40 }}>
      <div style={{ position:'relative', height:300 }}>
        <img src={r.vehicleImage} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(10,10,10,0.95),transparent 55%)' }}/>
        <button onClick={()=>go('home')} style={{ position:'absolute', top:16, left:16, width:40, height:40, borderRadius:'50%', background:'rgba(0,0,0,0.5)', border:'none', color:'#fff', fontSize:22, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>‹</button>
        <div style={{ position:'absolute', bottom:16, left:16, right:16 }}>
          <Badge status="active"/>
          <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:26, color:'#fff', marginTop:6 }}>{r.vehicleName}</div>
          <div style={{ fontSize:16, fontWeight:700, color:C.gold, marginTop:4 }}>{r.dailyRate.toLocaleString()} {r.currency} <span style={{ fontSize:12, fontWeight:400, color:C.textSec }}>/day</span></div>
        </div>
      </div>
      <div style={{ padding:16 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, background:sb, border:`1px solid ${sc}30`, borderRadius:10, padding:'12px 16px', marginBottom:16 }}>
          <span style={{ fontSize:18 }}>⏱</span><span style={{ fontWeight:600, color:sc }}>{d<=0?'Return due today':`${d} days remaining`}</span>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:10, alignItems:'center', marginBottom:16 }}>
          <Card style={{ padding:12 }}><div style={{ fontSize:10, color:C.textSec, marginBottom:4 }}>Start Date</div><div style={{ fontWeight:600, color:C.text }}>{r.startDate}</div></Card>
          <div style={{ color:C.gold, fontSize:20 }}>→</div>
          <Card style={{ padding:12 }}><div style={{ fontSize:10, color:C.textSec, marginBottom:4 }}>Return Date</div><div style={{ fontWeight:600, color:C.text }}>{r.returnDate}</div></Card>
        </div>
        <Card style={{ display:'grid', gridTemplateColumns:'1fr 1px 1fr 1px 1fr', marginBottom:16 }}>
          <div style={{ textAlign:'center', padding:'8px 0' }}><div style={{ fontWeight:700, fontSize:16, color:C.text }}>{days}</div><div style={{ fontSize:10, color:C.textSec, marginTop:2 }}>Days</div></div>
          <div style={{ background:C.border }}/>
          <div style={{ textAlign:'center', padding:'8px 0' }}><div style={{ fontWeight:700, fontSize:14, color:C.text }}>{r.dailyRate.toLocaleString()}</div><div style={{ fontSize:10, color:C.textSec, marginTop:2 }}>{r.currency}/day</div></div>
          <div style={{ background:C.border }}/>
          <div style={{ textAlign:'center', padding:'8px 0' }}><div style={{ fontWeight:700, fontSize:14, color:C.gold }}>{total.toLocaleString()}</div><div style={{ fontSize:10, color:C.textSec, marginTop:2 }}>Total</div></div>
        </Card>
        <Card style={{ marginBottom:16 }}>
          <div style={{ fontWeight:600, color:C.text, marginBottom:8 }}>Vehicle Specifications</div>
          <SR l="Transmission" v={r.transmission}/><SR l="Fuel" v={r.fuel}/><SR l="Seats" v={r.seats}/><SR l="Year" v={r.year}/><SR l="Color" v={r.color}/><SR l="Plate" v={r.plate}/>
        </Card>
        <Card style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16, border:'1px solid rgba(201,168,76,0.25)', background:'rgba(201,168,76,0.03)', cursor:'pointer' }}>
          <span style={{ fontSize:22 }}>📄</span><span style={{ fontWeight:600, color:C.text, flex:1 }}>View Contract</span><span style={{ color:C.textSec }}>›</span>
        </Card>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
          <GoldBtn label="Call Agency" onClick={()=>window.open(`tel:${agencyPhone}`)} icon="📞" full/>
          <GoldBtn label="WhatsApp"    onClick={()=>window.open(`https://wa.me/${agencyWhatsApp}`)} outline icon="💬" full/>
        </div>
      </div>
    </div>
  );
}

/* ── NOTIFICATIONS ──────────────────────────────────────────────── */
function Notifications({ go, notifs, setNotifs }) {
  return (
    <div style={{ padding:16, paddingBottom:40 }}>
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20 }}>
        <BackBtn onClick={()=>go('home')}/><div style={{ fontSize:18, fontWeight:600, color:C.text }}>Notifications</div>
      </div>
      {notifs.map(n=>(
        <Card key={n.id} style={{ marginBottom:10, borderColor:!n.read?'rgba(201,168,76,0.3)':C.border, background:!n.read?'rgba(201,168,76,0.03)':C.surface, cursor:'pointer' }} onClick={()=>setNotifs(p=>p.map(x=>x.id===n.id?{...x,read:true}:x))}>
          <div style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
            <div style={{ width:40, height:40, borderRadius:'50%', background:'rgba(201,168,76,0.1)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 }}>{n.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:600, color:C.text }}>{n.title}</div>
              <div style={{ fontSize:12, color:C.textSec, marginTop:3, lineHeight:1.6 }}>{n.message}</div>
              <div style={{ fontSize:11, color:C.textMut, marginTop:5 }}>{n.date}</div>
            </div>
            {!n.read&&<div style={{ width:8, height:8, borderRadius:'50%', background:C.gold, flexShrink:0, marginTop:4 }}/>}
          </div>
        </Card>
      ))}
    </div>
  );
}

/* ── CARS ───────────────────────────────────────────────────────── */
function Cars({ go, setVehicle }) {
  const [filter,setFilter]=useState('all');
  const list=filter==='all'?vehicles:vehicles.filter(v=>v.status===filter);
  return (
    <div style={{ padding:16, paddingBottom:40 }}>
      <div style={{ marginBottom:16 }}>
        <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:28, fontWeight:300, color:C.text }}>Our Fleet</div>
        <div style={{ fontSize:12, color:C.textSec, marginTop:2 }}>Discover our collection</div>
        <div style={{ display:'flex', gap:8, marginTop:12 }}>
          {[['all','All'],['available','Available'],['rented','Rented']].map(([k,l])=>(
            <button key={k} onClick={()=>setFilter(k)} style={{ padding:'5px 14px', borderRadius:99, border:`1px solid ${filter===k?C.gold:C.border}`, background:filter===k?'rgba(201,168,76,0.1)':'transparent', color:filter===k?C.gold:C.textSec, fontSize:11, fontWeight:600, cursor:'pointer', fontFamily:'Inter,sans-serif' }}>{l}</button>
          ))}
        </div>
      </div>
      {list.map(v=>(
        <div key={v.id} onClick={()=>{setVehicle(v);go('carDetail');}} style={{ position:'relative', borderRadius:14, overflow:'hidden', height:230, cursor:'pointer', marginBottom:16, boxShadow:'0 6px 24px rgba(0,0,0,0.4)' }}>
          <img src={v.image} alt="" style={{ width:'100%', height:'100%', objectFit:'cover', position:'absolute' }}/>
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(0,0,0,0.88),transparent 55%)' }}/>
          <div style={{ position:'absolute', top:12, left:12 }}><Badge status={v.status}/></div>
          <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:14 }}>
            <div style={{ fontSize:10, letterSpacing:2, textTransform:'uppercase', color:C.goldLight }}>{v.brand}</div>
            <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:20, color:'#fff', marginTop:2 }}>{v.model}</div>
            <div style={{ display:'flex', gap:16, marginTop:4 }}>
              <span style={{ fontSize:11, color:C.textSec }}>⚙ {v.transmission}</span>
              <span style={{ fontSize:11, color:C.textSec }}>👥 {v.seats}</span>
              <span style={{ fontSize:11, color:C.textSec }}>⛽ {v.fuel}</span>
            </div>
            <div style={{ marginTop:6 }}><span style={{ fontSize:16, fontWeight:700, color:C.gold }}>{v.dailyRate.toLocaleString()} {v.currency}</span><span style={{ fontSize:11, color:C.textSec }}> / day</span></div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── CAR DETAIL ─────────────────────────────────────────────────── */
function CarDetail({ go, v }) {
  if(!v){go('cars');return null;}
  return (
    <div style={{ paddingBottom:40 }}>
      <div style={{ position:'relative', height:320 }}>
        <img src={v.image} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(10,10,10,0.95),transparent 55%)' }}/>
        <button onClick={()=>go('cars')} style={{ position:'absolute', top:16, left:16, width:40, height:40, borderRadius:'50%', background:'rgba(0,0,0,0.5)', border:'none', color:'#fff', fontSize:22, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>‹</button>
        <div style={{ position:'absolute', top:60, right:16 }}><Badge status={v.status}/></div>
        <div style={{ position:'absolute', bottom:16, left:16, right:16 }}>
          <div style={{ fontSize:10, letterSpacing:2, textTransform:'uppercase', color:C.goldLight }}>{v.brand}</div>
          <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:26, color:'#fff', marginTop:4 }}>{v.model} · {v.year}</div>
          <div style={{ fontSize:18, fontWeight:700, color:C.gold, marginTop:4 }}>{v.dailyRate.toLocaleString()} {v.currency} <span style={{ fontSize:12, fontWeight:400, color:C.textSec }}>/day</span></div>
        </div>
      </div>
      <div style={{ padding:16 }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:16 }}>
          {[['⚙','Transmission',v.transmission],['⛽','Fuel',v.fuel],['👥','Seats',`${v.seats}`],['🎨','Color',v.color]].map(([icon,lbl,val])=>(
            <Card key={lbl} style={{ textAlign:'center', padding:12 }}>
              <div style={{ fontSize:20, marginBottom:4 }}>{icon}</div>
              <div style={{ fontWeight:600, fontSize:14, color:C.text }}>{val}</div>
              <div style={{ fontSize:11, color:C.textSec, marginTop:2 }}>{lbl}</div>
            </Card>
          ))}
        </div>
        <Card style={{ marginBottom:12 }}>
          <div style={{ fontWeight:600, color:C.text, marginBottom:10 }}>Performance</div>
          {[['Engine',v.engine],['Power',v.power]].map(([k,val])=>(
            <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:`1px solid ${C.border}` }}>
              <span style={{ fontSize:13, color:C.textSec }}>{k}</span><span style={{ fontSize:13, fontWeight:600, color:C.text }}>{val}</span>
            </div>
          ))}
        </Card>
        <Card style={{ marginBottom:16 }}>
          <div style={{ fontWeight:600, color:C.text, marginBottom:8 }}>{v.brand} {v.model}</div>
          <div style={{ fontSize:13, color:C.textSec, lineHeight:1.7 }}>{v.desc}</div>
        </Card>
        {v.status==='available'
          ? <GoldBtn label="Call to Reserve" onClick={()=>window.open(`tel:${agencyPhone}`)} icon="📞" full/>
          : <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
              <div style={{ background:'rgba(217,79,79,0.1)', border:'1px solid rgba(217,79,79,0.2)', borderRadius:10, padding:'13px', textAlign:'center', fontSize:12, fontWeight:600, color:C.danger }}>🔒 Currently Rented</div>
              <GoldBtn label="Contact Agency" onClick={()=>window.open(`tel:${agencyPhone}`)} outline full/>
            </div>
        }
      </div>
    </div>
  );
}

/* ── MAP ────────────────────────────────────────────────────────── */
function Map() {
  const [query,setQuery]=useState(''); const [selected,setSelected]=useState(null); const [submitted,setSubmit]=useState(false);
  const CITIES=[{name:'Marrakech',km:238},{name:'Fès',km:302},{name:'Rabat',km:87},{name:'Tanger',km:339},{name:'Agadir',km:461},{name:'Meknès',km:267},{name:'Oujda',km:617},{name:'Dakhla',km:1877}];
  const RADIUS=300;
  const sugg=query.length>1?CITIES.filter(c=>c.name.toLowerCase().includes(query.toLowerCase())):[];
  const inside=selected?selected.km<=RADIUS:null;
  return (
    <div style={{ padding:16, paddingBottom:40 }}>
      <div style={{ marginBottom:16 }}>
        <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:28, fontWeight:300, color:C.text }}>Destination</div>
        <div style={{ fontSize:12, color:C.textSec, marginTop:2 }}>Plan your journey</div>
      </div>
      <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:16, height:200, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', marginBottom:16, position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(circle at 50% 50%,rgba(201,168,76,0.08) 0%,transparent 70%)' }}/>
        <span style={{ fontSize:48 }}>🗺️</span>
        <div style={{ fontSize:14, color:C.textSec, marginTop:8 }}>Interactive Map</div>
        <div style={{ fontSize:11, color:C.textMut, marginTop:4, textAlign:'center', padding:'0 24px' }}>Full map available on the mobile app</div>
        {selected&&<div style={{ marginTop:12, display:'flex', alignItems:'center', gap:8, background:inside?'rgba(76,175,114,0.15)':'rgba(232,169,58,0.15)', borderRadius:99, padding:'6px 14px', border:`1px solid ${inside?C.success:C.warning}30` }}>
          <span>{inside?'✅':'⚠️'}</span><span style={{ fontSize:12, fontWeight:600, color:inside?C.success:C.warning }}>{selected.name} — {selected.km} km</span>
        </div>}
      </div>
      <Card style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16, background:'rgba(201,168,76,0.05)', border:'1px solid rgba(201,168,76,0.2)' }}>
        <span style={{ fontSize:20 }}>📍</span>
        <div><div style={{ fontSize:13, fontWeight:600, color:C.text }}>Permitted Zone</div><div style={{ fontSize:12, color:C.textSec, marginTop:2 }}>Within {RADIUS} km from agency (Casablanca)</div></div>
      </Card>
      <div style={{ position:'relative', marginBottom:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, background:C.surface, border:`1px solid ${C.border}`, borderRadius:10, padding:'0 14px', height:48 }}>
          <span style={{ color:C.textSec }}>🔍</span>
          <input value={query} onChange={e=>{setQuery(e.target.value);setSelected(null);setSubmit(false);}} placeholder="Search Moroccan city..." style={{ flex:1, background:'transparent', border:'none', outline:'none', color:C.text, fontFamily:'Inter,sans-serif', fontSize:14 }}/>
          {query&&<button onClick={()=>{setQuery('');setSelected(null);}} style={{ background:'none', border:'none', color:C.textMut, cursor:'pointer', fontSize:16 }}>✕</button>}
        </div>
        {sugg.length>0&&<div style={{ position:'absolute', top:'100%', left:0, right:0, background:C.surface, border:`1px solid ${C.border}`, borderRadius:10, zIndex:10, marginTop:4 }}>
          {sugg.map(c=>(
            <div key={c.name} onClick={()=>{setSelected(c);setQuery(c.name);setSubmit(false);}} style={{ padding:'12px 16px', display:'flex', alignItems:'center', gap:10, cursor:'pointer', borderBottom:`1px solid ${C.border}` }}
              onMouseOver={e=>e.currentTarget.style.background=C.surfaceHi} onMouseOut={e=>e.currentTarget.style.background='transparent'}>
              <span style={{ color:C.gold }}>📍</span><span style={{ fontSize:14, color:C.text }}>{c.name}</span>
              <span style={{ marginLeft:'auto', fontSize:12, color:c.km<=RADIUS?C.success:C.warning }}>{c.km} km</span>
            </div>
          ))}
        </div>}
      </div>
      {selected&&!submitted&&<div>
        <div style={{ display:'flex', gap:10, background:inside?'rgba(76,175,114,0.1)':'rgba(232,169,58,0.1)', border:`1px solid ${inside?C.success:C.warning}30`, borderRadius:10, padding:'12px 16px', marginBottom:12, alignItems:'flex-start' }}>
          <span style={{ fontSize:18 }}>{inside?'✅':'⚠️'}</span>
          <span style={{ fontSize:13, color:inside?C.success:C.warning, fontWeight:500 }}>{inside?'Destination is within the permitted zone.':'This destination may be outside your permitted zone. The agency will be notified.'}</span>
        </div>
        <GoldBtn label="Submit Destination" onClick={()=>setSubmit(true)} full icon="→"/>
      </div>}
      {submitted&&<Card style={{ display:'flex', alignItems:'center', gap:12, background:'rgba(201,168,76,0.05)', border:'1px solid rgba(201,168,76,0.25)' }}>
        <span style={{ fontSize:24 }}>✅</span><span style={{ fontSize:14, fontWeight:600, color:C.text }}>Destination submitted. Awaiting agency review.</span>
      </Card>}
    </div>
  );
}

/* ── EMERGENCY ──────────────────────────────────────────────────── */
function Emergency() {
  return (
    <div style={{ padding:16, paddingBottom:40 }}>
      <div style={{ background:'linear-gradient(160deg,#1A0808,#0A0A0A)', borderRadius:16, padding:'20px 16px', marginBottom:20 }}>
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <div style={{ width:56, height:56, borderRadius:'50%', background:C.danger, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, fontWeight:900, color:'#fff', flexShrink:0 }}>SOS</div>
          <div>
            <div style={{ fontSize:18, fontWeight:600, color:C.text }}>Emergency Contacts</div>
            <div style={{ fontSize:12, color:C.textSec, marginTop:2 }}>Tap any number to call immediately</div>
          </div>
        </div>
        <div style={{ fontSize:11, color:C.textMut, marginTop:12 }}>ℹ️ Emergency services available 24/7</div>
      </div>
      {emergencyContacts.map(e=>(
        <Card key={e.id} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
          <div style={{ display:'flex', alignItems:'center', gap:14 }}>
            <div style={{ width:52, height:52, borderRadius:'50%', background:e.color+'18', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, flexShrink:0 }}>{e.icon}</div>
            <div><div style={{ fontSize:14, fontWeight:600, color:C.text }}>{e.label}</div><div style={{ fontSize:13, color:C.textSec, marginTop:2 }}>{e.number}</div></div>
          </div>
          <button onClick={()=>window.open(`tel:${e.number.replace(/\s/g,'')}`)} style={{ background:e.color, border:'none', borderRadius:8, padding:'8px 14px', color:'#fff', fontWeight:700, fontSize:11, fontFamily:'Inter,sans-serif', cursor:'pointer', display:'flex', alignItems:'center', gap:6 }}>📞 Call</button>
        </Card>
      ))}
    </div>
  );
}

/* ── PROFILE ────────────────────────────────────────────────────── */
function Profile({ onLogout }) {
  const [tab,setTab]=useState('info'); const [showLang,setShowLang]=useState(false); const [showCode,setShowCode]=useState(false);
  const [lang,setLang]=useState('English'); const [curCode,setCurCode]=useState(''); const [nc1,setNc1]=useState(''); const [nc2,setNc2]=useState(''); const [msg,setMsg]=useState(''); const [err,setErr]=useState('');
  const handleCode=()=>{ setMsg('');setErr(''); if(!curCode||!nc1||!nc2){setErr('Fill all fields.');return;} if(nc1!==nc2){setErr('New codes do not match.');return;} if(curCode!==client.accessCode){setErr('Current code is incorrect.');return;} setMsg('Code updated successfully.');setCurCode('');setNc1('');setNc2(''); };
  const SR=({l,v})=>(<div style={{ display:'flex', justifyContent:'space-between', padding:'11px 0', borderBottom:`1px solid ${C.border}` }}><span style={{ fontSize:13, color:C.textSec }}>{l}</span><span style={{ fontSize:13, fontWeight:600, color:C.text }}>{v}</span></div>);
  return (
    <div style={{ padding:16, paddingBottom:40 }}>
      <div style={{ background:'linear-gradient(160deg,#141208,#0A0A0A)', borderRadius:16, padding:'28px 16px', textAlign:'center', marginBottom:16 }}>
        <div style={{ width:80, height:80, borderRadius:'50%', background:C.goldDark||'#A07830', border:`2px solid ${C.gold}`, display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:12, fontSize:28, fontWeight:700, color:'#fff' }}>
          {client.fullName.split(' ').map(w=>w[0]).join('').slice(0,2)}
        </div>
        <div style={{ fontSize:20, fontWeight:600, color:C.text }}>{client.fullName}</div>
        <div style={{ fontSize:13, color:C.textSec, marginTop:4 }}>{client.email}</div>
        <div style={{ display:'flex', justifyContent:'center', marginTop:16, background:C.surface, borderRadius:12, border:`1px solid ${C.border}`, overflow:'hidden' }}>
          <div style={{ flex:1, padding:'12px 0', textAlign:'center', borderRight:`1px solid ${C.border}` }}><div style={{ fontSize:20, fontWeight:700, color:C.gold }}>{client.totalRentals}</div><div style={{ fontSize:10, color:C.textSec, marginTop:2 }}>Total Rentals</div></div>
          <div style={{ flex:1, padding:'12px 0', textAlign:'center' }}><div style={{ fontSize:20, fontWeight:700, color:C.gold }}>{contracts.length}</div><div style={{ fontSize:10, color:C.textSec, marginTop:2 }}>Contracts</div></div>
        </div>
      </div>

      <div style={{ display:'flex', borderBottom:`1px solid ${C.border}`, marginBottom:16 }}>
        {[['info','Info'],['history','History'],['contracts','Contracts']].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{ flex:1, padding:'12px 0', background:'none', border:'none', borderBottom:tab===k?`2px solid ${C.gold}`:'2px solid transparent', color:tab===k?C.gold:C.textSec, fontWeight:600, fontSize:11, letterSpacing:1, textTransform:'uppercase', cursor:'pointer', fontFamily:'Inter,sans-serif', marginBottom:-1 }}>{l}</button>
        ))}
      </div>

      {tab==='info'&&<Card><SR l="Full Name" v={client.fullName}/><SR l="Email" v={client.email}/><SR l="Phone" v={client.phone}/></Card>}

      {tab==='history'&&rentalHistory.map(r=>(
        <Card key={r.id} style={{ marginBottom:10 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}><div style={{ fontWeight:600, color:C.text, fontSize:14 }}>{r.vehicle}</div><Badge status="completed"/></div>
          <div style={{ fontSize:12, color:C.textSec, marginTop:6 }}>📅 {r.start} → {r.end}</div>
          <div style={{ display:'flex', justifyContent:'space-between', marginTop:8 }}><span style={{ fontSize:12, color:C.textSec }}>{r.days} days</span><span style={{ fontSize:13, fontWeight:600, color:C.gold }}>{r.total.toLocaleString()} {r.currency}</span></div>
        </Card>
      ))}

      {tab==='contracts'&&contracts.map(c=>(
        <Card key={c.id} style={{ display:'flex', alignItems:'center', gap:12, marginBottom:10, cursor:'pointer' }}>
          <div style={{ width:44, height:44, borderRadius:'50%', background:'rgba(201,168,76,0.1)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0 }}>📄</div>
          <div style={{ flex:1 }}><div style={{ fontWeight:600, fontSize:13, color:C.text }}>{c.vehicle}</div><div style={{ fontSize:11, color:C.textSec, marginTop:2 }}>Date: {c.date}</div></div>
          <Badge status={c.status}/>
        </Card>
      ))}

      <div style={{ marginTop:20 }}>
        <SecLabel>Settings</SecLabel>
        <Card>
          {[{icon:'🌐',lbl:`Language: ${lang}`,action:()=>setShowLang(true)},{icon:'🔑',lbl:'Change Access Code',action:()=>setShowCode(true)},{icon:'🚪',lbl:'Sign Out',action:onLogout,danger:true}].map((item,i,arr)=>(
            <div key={i}>
              <div onClick={item.action} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'13px 0', cursor:'pointer' }}>
                <div style={{ display:'flex', alignItems:'center', gap:12 }}><span style={{ fontSize:18 }}>{item.icon}</span><span style={{ fontSize:14, color:item.danger?C.danger:C.text }}>{item.lbl}</span></div>
                <span style={{ color:C.textMut }}>›</span>
              </div>
              {i<arr.length-1&&<div style={{ height:1, background:C.border }}/>}
            </div>
          ))}
        </Card>
      </div>

      {showLang&&<div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', zIndex:100, display:'flex', alignItems:'flex-end' }} onClick={()=>setShowLang(false)}>
        <div onClick={e=>e.stopPropagation()} style={{ width:'100%', background:C.surface, borderTopLeftRadius:20, borderTopRightRadius:20, padding:'24px 20px', border:`1px solid ${C.border}` }}>
          <div style={{ fontWeight:600, fontSize:18, color:C.text, marginBottom:20 }}>Select Language</div>
          {[['English'],['Français'],['العربية']].map(([l])=>(
            <div key={l} onClick={()=>{setLang(l);setShowLang(false);}} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 0', borderBottom:`1px solid ${C.border}`, cursor:'pointer' }}>
              <span style={{ fontSize:15, color:lang===l?C.gold:C.text }}>{l}</span>{lang===l&&<span style={{ color:C.gold }}>✓</span>}
            </div>
          ))}
        </div>
      </div>}

      {showCode&&<div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', zIndex:100, display:'flex', alignItems:'flex-end' }} onClick={()=>setShowCode(false)}>
        <div onClick={e=>e.stopPropagation()} style={{ width:'100%', background:C.surface, borderTopLeftRadius:20, borderTopRightRadius:20, padding:'24px 20px', border:`1px solid ${C.border}` }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
            <div style={{ fontWeight:600, fontSize:18, color:C.text }}>Change Access Code</div>
            <button onClick={()=>setShowCode(false)} style={{ background:'none', border:'none', fontSize:22, color:C.textSec, cursor:'pointer' }}>✕</button>
          </div>
          <Inp label="Current Code" value={curCode} onChange={setCurCode} type="password"/>
          <Inp label="New Code"     value={nc1}     onChange={setNc1}     type="password"/>
          <Inp label="Confirm Code" value={nc2}     onChange={setNc2}     type="password"/>
          {err&&<div style={{ color:C.danger, fontSize:12, marginBottom:10 }}>⚠ {err}</div>}
          {msg&&<div style={{ color:C.success, fontSize:12, marginBottom:10 }}>✓ {msg}</div>}
          <GoldBtn label="Update Code" onClick={handleCode} full/>
        </div>
      </div>}
    </div>
  );
}

/* ── BOTTOM NAV ─────────────────────────────────────────────────── */
function BottomNav({ screen, go, unread }) {
  const tabs=[{id:'home',icon:'🏠',lbl:'Home'},{id:'cars',icon:'🚗',lbl:'Cars'},{id:'map',icon:'🗺️',lbl:'Map'},{id:'emergency',icon:'🆘',lbl:'Emergency'},{id:'profile',icon:'👤',lbl:'Profile'}];
  const active=['home','rentalDetail','notifications'].includes(screen)?'home':['cars','carDetail'].includes(screen)?'cars':screen;
  return (
    <div style={{ position:'fixed', bottom:0, left:'50%', transform:'translateX(-50%)', width:'100%', maxWidth:430, background:C.surface, borderTop:`1px solid ${C.border}`, display:'flex', zIndex:50 }}>
      {tabs.map(t=>(
        <button key={t.id} onClick={()=>go(t.id)} style={{ flex:1, padding:'10px 0 12px', background:'none', border:'none', cursor:'pointer', display:'flex', flexDirection:'column', alignItems:'center', gap:3, fontFamily:'Inter,sans-serif' }}>
          <div style={{ position:'relative', fontSize:22 }}>
            {t.icon}
            {t.id==='home'&&unread>0&&<span style={{ position:'absolute', top:-4, right:-6, minWidth:16, height:16, borderRadius:8, background:C.danger, fontSize:9, fontWeight:700, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center' }}>{unread}</span>}
          </div>
          <span style={{ fontSize:10, fontWeight:600, color:active===t.id?C.gold:C.textMut }}>{t.lbl}</span>
          {active===t.id&&<div style={{ width:16, height:2, background:C.gold, borderRadius:1 }}/>}
        </button>
      ))}
    </div>
  );
}

/* ── ROOT ───────────────────────────────────────────────────────── */
export default function App() {
  const [loggedIn,setLoggedIn]=useState(false);
  const [screen,setScreen]=useState('home');
  const [selV,setSelV]=useState(null);
  const [notifs,setNotifs]=useState(NOTIFS);
  const unread=notifs.filter(n=>!n.read).length;

  const go = (s) => setScreen(s);

  if(!loggedIn) return <Login onLogin={()=>setLoggedIn(true)}/>;

  const render=()=>{
    switch(screen){
      case 'home':          return <Home go={go} notifs={notifs} setNotifs={setNotifs}/>;
      case 'rentalDetail':  return <RentalDetail go={go}/>;
      case 'notifications': return <Notifications go={go} notifs={notifs} setNotifs={setNotifs}/>;
      case 'cars':          return <Cars go={go} setVehicle={setSelV}/>;
      case 'carDetail':     return <CarDetail go={go} v={selV}/>;
      case 'map':           return <Map/>;
      case 'emergency':     return <Emergency/>;
      case 'profile':       return <Profile onLogout={()=>setLoggedIn(false)}/>;
      default:              return <Home go={go} notifs={notifs} setNotifs={setNotifs}/>;
    }
  };

  return (
    <div style={{ background:C.bg, minHeight:'100vh', display:'flex', justifyContent:'center' }}>
      <div style={{ width:'100%', maxWidth:430, background:C.bg, minHeight:'100vh', position:'relative' }}>
        <div style={{ paddingBottom:72 }}>{render()}</div>
        <BottomNav screen={screen} go={go} unread={unread}/>
      </div>
    </div>
  );
}
