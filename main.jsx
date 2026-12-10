import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, AlertTriangle, ArrowDownToLine, ArrowUpRight, Bell, BookOpen,
  Check, ChevronDown, ChevronRight, CircleHelp, ClipboardList, CloudUpload,
  FileCheck2, FileText, Fingerprint, FolderLock, Globe2, Home, Image,
  LayoutDashboard, Link2, LockKeyhole, Menu, Music2, Plus, Search,
  Settings, Shield, ShieldCheck, SlidersHorizontal, Users, Video, X
} from "lucide-react";
import "./style.css";

const CATEGORIES = [
  "Music / Audio", "Film / Video", "Photography", "Art / Illustration",
  "Graphic Design", "Literary Work / Writing", "Software / Source Code",
  "Website / Digital Product", "Traditional Knowledge / Cultural Expression",
  "Other"
];
const ROLES = [
  "Author", "Songwriter", "Composer", "Lyricist", "Vocalist", "Featured Artist",
  "Music Producer", "Beat Producer", "Recording Engineer", "Mixing Engineer",
  "Mastering Engineer", "Instrumentalist", "Arranger", "Music Director",
  "Film Director", "Producer", "Executive Producer", "Screenwriter",
  "Cinematographer", "Camera Operator", "Video Editor", "Colourist",
  "Animator", "Photographer", "Illustrator", "Graphic Designer",
  "Art Director", "Creative Director", "Publisher", "Translator",
  "Researcher", "Developer", "Programmer", "UI/UX Designer",
  "3D Artist", "Sound Designer", "Voice Actor", "Performer",
  "Choreographer", "Costume Designer", "Set Designer", "Other"
];
const NAV = [
  ["Overview", LayoutDashboard], ["My Works", FolderLock], ["Add a Work", Plus],
  ["IP Guardian", ShieldCheck], ["Documents", FileText], ["Settings", Settings]
];
const STORE = "ipvault_bhutan_v1";

function readStore() {
  try { return JSON.parse(localStorage.getItem(STORE)) || { works: [], alerts: [] }; }
  catch { return { works: [], alerts: [] }; }
}
function saveStore(data) { localStorage.setItem(STORE, JSON.stringify(data)); }
function makeId() { return "IPV-" + new Date().getFullYear() + "-" + Math.random().toString(36).slice(2, 8).toUpperCase(); }
function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}
async function sha256(file) {
  if (!window.crypto?.subtle) return "SHA-256 unavailable in this browser context";
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function Icon({ icon: I, size = 18 }) { return <I size={size} strokeWidth={1.8} />; }

function App() {
  const [data, setData] = useState(readStore);
  const [page, setPage] = useState("Overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [query, setQuery] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => saveStore(data), [data]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const works = data.works || [];
  const alerts = data.alerts || [];
  const filtered = works.filter(w => (w.title + " " + w.category + " " + w.reference).toLowerCase().includes(query.toLowerCase()));

  function addWork(work) {
    setData(old => ({ ...old, works: [work, ...old.works] }));
    setShowAdd(false);
    setPage("My Works");
    setToast("Your work has been saved in this browser.");
  }
  function addAlert(alert) {
    setData(old => ({ ...old, alerts: [alert, ...old.alerts] }));
    setToast("Link added for review. This does not mean a match was detected.");
  }
  function updateWork(id, patch) {
    setData(old => ({ ...old, works: old.works.map(w => w.id === id ? { ...w, ...patch } : w) }));
  }
  function removeAll() {
    if (!confirm("Delete all locally saved demo data from this browser? This cannot be undone.")) return;
    setData({ works: [], alerts: [] });
    setToast("Local demo data cleared.");
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Shield size={22} /></div>
          <div><strong>IP VAULT</strong><span>BHUTAN</span></div>
          <button className="icon-btn mobile-close" onClick={() => setMobileNav(false)}><X size={18}/></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>
          {NAV.map(([label, I]) => (
            <button key={label} className={`nav-item ${page === label ? "active" : ""}`}
              onClick={() => { setPage(label); setMobileNav(false); setShowAdd(false); }}>
              <Icon icon={I}/><span>{label}</span>{label === "IP Guardian" && alerts.length > 0 && <b className="nav-count">{alerts.length}</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-card">
            <div className="secure-icon"><LockKeyhole size={17}/></div>
            <strong>Your creative work matters.</strong>
            <p>Keep your records organised and your rights information accessible.</p>
          </div>
          <div className="profile">
            <div className="avatar">ND</div>
            <div><strong>Creator Account</strong><span>Demo workspace</span></div>
            <ChevronDown size={16}/>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="icon-btn mobile-menu" onClick={() => setMobileNav(true)}><Menu/></button>
          <div className="crumb">Workspace <ChevronRight size={14}/> <strong>{page}</strong></div>
          <div className="top-actions">
            <span className="demo-tag"><span/> DEMO MODE</span>
            <button className="icon-btn" title="Notifications" onClick={() => setPage("IP Guardian")}><Bell size={18}/>{alerts.length > 0 && <i className="notification-dot"/>}</button>
            <div className="avatar small">ND</div>
          </div>
        </header>

        <div className="content">
          {page === "Overview" && <Overview works={works} alerts={alerts} onAdd={() => setShowAdd(true)} onNavigate={setPage}/>}
          {page === "My Works" && <Works works={filtered} query={query} setQuery={setQuery} onAdd={() => setShowAdd(true)} onUpdate={updateWork}/>}
          {page === "Add a Work" && <AddWork onSave={addWork} onCancel={() => setPage("My Works")}/>}
          {page === "IP Guardian" && <Guardian works={works} alerts={alerts} onAddAlert={addAlert}/>}
          {page === "Documents" && <Documents works={works}/>}
          {page === "Settings" && <SettingsPage onClear={removeAll}/>}
        </div>
      </main>

      {showAdd && <AddWorkModal onSave={addWork} onClose={() => setShowAdd(false)}/>}
      {toast && <div className="toast"><Check size={17}/>{toast}</div>}
    </div>
  );
}

function PageHeading({ eyebrow, title, description, action }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}
function Overview({ works, alerts, onAdd, onNavigate }) {
  const recent = works.slice(0, 4);
  return <>
    <PageHeading eyebrow="YOUR CREATOR WORKSPACE" title="Good to see you." description="Manage your creative works, ownership records and monitoring activity."
      action={<button className="btn primary" onClick={onAdd}><Plus size={17}/> Add a work</button>}/>
    <div className="welcome-banner">
      <div className="welcome-copy"><div className="banner-kicker"><ShieldCheck size={15}/> YOUR CREATIVE WORK, IN ONE PLACE</div>
        <h2>Protect your work.<br/><em>Keep your story yours.</em></h2>
        <p>Register your creative works, keep contributor details together and review potential uses across supported platforms.</p>
        <button className="btn light" onClick={onAdd}>Register your first work <ArrowUpRight size={16}/></button>
      </div>
      <div className="banner-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-shield"><ShieldCheck size={76}/></div><div className="art-chip chip-a"><Fingerprint size={17}/> Digital fingerprint</div><div className="art-chip chip-b"><FileCheck2 size={17}/> Ownership record</div></div>
    </div>
    <div className="stats-grid">
      <Stat icon={FolderLock} label="Registered works" value={works.length} note="Saved in this browser"/>
      <Stat icon={Users} label="Contributors" value={works.reduce((n,w)=>n+(w.contributors?.length||0),0)} note="Across your works"/>
      <Stat icon={ShieldCheck} label="Guardian cases" value={alerts.length} note="Submitted for review"/>
      <Stat icon={FileCheck2} label="Documents" value={works.length} note="Records available"/>
    </div>
    <div className="section-row"><div><h2>Recently added works</h2><p>Your latest registration records.</p></div><button className="text-btn" onClick={()=>onNavigate("My Works")}>View all <ArrowUpRight size={15}/></button></div>
    {recent.length ? <div className="work-list">{recent.map(w=><WorkRow key={w.id} work={w}/>)}</div> : <Empty icon={Music2} title="Your vault is waiting" text="Add your first song, photograph, film, design or other creative work." action={<button className="btn primary" onClick={onAdd}><Plus size={16}/> Add a work</button>}/>}
    <div className="notice"><AlertTriangle size={18}/><div><strong>Important</strong><p>IP Vault demo records are not official government registrations or legal certificates. Platform monitoring is not connected in this starter version.</p></div></div>
  </>;
}
function Stat({icon,label,value,note}) { return <div className="stat-card"><div className="stat-top"><span className="stat-icon"><Icon icon={icon}/></span><span className="stat-note">{note}</span></div><strong className="stat-value">{value}</strong><span className="stat-label">{label}</span></div>; }
function WorkRow({work}) {
  const I = work.category?.includes("Music") ? Music2 : work.category?.includes("Video") || work.category?.includes("Film") ? Video : Image;
  return <div className="work-row"><div className="work-type"><Icon icon={I} size={20}/></div><div className="work-main"><strong>{work.title}</strong><span>{work.category} · {work.reference}</span></div><span className={`status ${work.status?.toLowerCase().replaceAll(" ","-")}`}>{work.status || "Submitted"}</span><span className="work-date">{formatDate(work.createdAt)}</span><ChevronRight size={17} className="muted"/></div>;
}
function Empty({icon: I=FolderLock,title,text,action}) { return <div className="empty"><div className="empty-icon"><I size={25}/></div><h3>{title}</h3><p>{text}</p>{action}</div>; }

function Works({works,query,setQuery,onAdd,onUpdate}) {
  return <>
    <PageHeading eyebrow="YOUR LIBRARY" title="My works" description="A central place for your registered creative works and contributor records." action={<button className="btn primary" onClick={onAdd}><Plus size={17}/> Add a work</button>}/>
    <div className="toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by title, category or reference"/></div><div className="filter-label"><SlidersHorizontal size={16}/> All records</div></div>
    {works.length ? <div className="panel"><div className="table-head"><span>WORK</span><span>REFERENCE</span><span>STATUS</span><span>DATE ADDED</span><span></span></div>{works.map(w=><div className="table-row" key={w.id}><div className="table-work"><div className="work-type mini"><Music2 size={17}/></div><div><strong>{w.title}</strong><span>{w.category}</span></div></div><span className="mono">{w.reference}</span><span className={`status ${w.status?.toLowerCase().replaceAll(" ","-")}`}>{w.status}</span><span>{formatDate(w.createdAt)}</span><button className="icon-btn" title="View document" onClick={()=>onUpdate(w.id,{status:"Under Review"})}><ChevronRight size={17}/></button></div>)}</div> : <Empty icon={FolderLock} title="No works found" text={query ? "Try another search term." : "Your registered works will appear here."} action={!query && <button className="btn primary" onClick={onAdd}><Plus size={16}/> Add a work</button>}/>}
  </>;
}

function AddWork({onSave,onCancel}) { return <><PageHeading eyebrow="NEW REGISTRATION" title="Add a work" description="Enter the details of your creative work and its contributors."/><WorkForm onSave={onSave} onCancel={onCancel}/></>; }
function AddWorkModal({onSave,onClose}) { return <div className="modal-backdrop"><div className="modal large"><div className="modal-head"><div><div className="eyebrow">NEW REGISTRATION</div><h2>Add a creative work</h2></div><button className="icon-btn" onClick={onClose}><X/></button></div><WorkForm onSave={onSave} onCancel={onClose}/></div></div>; }

function WorkForm({onSave,onCancel}) {
  const [title,setTitle] = useState("");
  const [category,setCategory] = useState(CATEGORIES[0]);
  const [description,setDescription] = useState("");
  const [created,setCreated] = useState("");
  const [file,setFile] = useState(null);
  const [hash,setHash] = useState("");
  const [hashing,setHashing] = useState(false);
  const [contributors,setContributors] = useState([{name:"",role:"Songwriter",share:"100",email:""}]);
  const [error,setError] = useState("");

  async function chooseFile(f) {
    setFile(f || null); setHash("");
    if (!f) return;
    setHashing(true);
    try { setHash(await sha256(f)); } catch { setHash("Could not calculate hash"); }
    setHashing(false);
  }
  function changeContributor(i,key,value) { setContributors(old=>old.map((c,n)=>n===i?{...c,[key]:value}:c)); }
  function addContributor() { setContributors(old=>[...old,{name:"",role:"Other",share:"0",email:""}]); }
  function submit(e) {
    e.preventDefault();
    const total = contributors.reduce((n,c)=>n+(Number(c.share)||0),0);
    if (!title.trim()) return setError("Please enter the work title.");
    if (contributors.some(c=>!c.name.trim())) return setError("Please enter a name for every contributor.");
    if (contributors.some(c=>Number(c.share)<0 || Number(c.share)>100)) return setError("Ownership shares must be between 0 and 100.");
    if (Math.abs(total-100)>0.001) return setError(`Ownership shares must total 100%. Current total: ${total}%.`);
    const work = { id:makeId(), reference:makeId(), title:title.trim(), category, description, createdAt:new Date().toISOString(), dateCreated:created, fileName:file?.name||"", fileSize:file?.size||0, sha256:hash, status:"Submitted", contributors:contributors.map(c=>({...c,share:Number(c.share)})) };
    onSave(work);
  }
  const total = contributors.reduce((n,c)=>n+(Number(c.share)||0),0);
  return <form className="form-layout" onSubmit={submit}>
    <div className="form-section"><div className="form-section-title"><span>01</span><div><h3>Work information</h3><p>Basic details about the work you created.</p></div></div>
      <div className="field"><label>Title of work <b>*</b></label><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Tshagay" required/></div>
      <div className="field-grid"><div className="field"><label>Category <b>*</b></label><select value={category} onChange={e=>setCategory(e.target.value)}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></div><div className="field"><label>Date created (optional)</label><input type="date" value={created} onChange={e=>setCreated(e.target.value)}/></div></div>
      <div className="field"><label>Description</label><textarea rows="3" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Briefly describe the work, its purpose or background."/></div>
    </div>
    <div className="form-section"><div className="form-section-title"><span>02</span><div><h3>Upload original file</h3><p>The file stays in your browser session in this demo; it is not uploaded to a secure server.</p></div></div>
      <label className="upload-zone"><input type="file" onChange={e=>chooseFile(e.target.files?.[0])}/><CloudUpload size={27}/><strong>{file ? file.name : "Choose your original work file"}</strong><span>{file ? `${(file.size/1024/1024).toFixed(2)} MB` : "Audio, video, image, document or other file"}</span><small>Click to browse files</small></label>
      {file && <div className="hash-box"><Fingerprint size={17}/><div><strong>{hashing?"Generating SHA-256 fingerprint…":"SHA-256 file hash"}</strong><code>{hashing?"Please wait":hash || "Unavailable"}</code></div></div>}
    </div>
    <div className="form-section"><div className="form-section-title"><span>03</span><div><h3>Contributors and ownership</h3><p>Add each contributor and allocate ownership shares. Shares must total 100%.</p></div></div>
      {contributors.map((c,i)=><div className="contributor-card" key={i}><div className="contributor-top"><strong>Contributor {i+1}</strong>{contributors.length>1&&<button type="button" className="remove-btn" onClick={()=>setContributors(old=>old.filter((_,n)=>n!==i))}>Remove</button>}</div>
        <div className="field-grid contributor-fields"><div className="field"><label>Full name <b>*</b></label><input value={c.name} onChange={e=>changeContributor(i,"name",e.target.value)} placeholder="Contributor name"/></div><div className="field"><label>Role</label><select value={c.role} onChange={e=>changeContributor(i,"role",e.target.value)}>{ROLES.map(r=><option key={r}>{r}</option>)}</select></div><div className="field"><label>Ownership share (%)</label><input type="number" min="0" max="100" step="0.1" value={c.share} onChange={e=>changeContributor(i,"share",e.target.value)}/></div><div className="field"><label>Email (optional)</label><input type="email" value={c.email} onChange={e=>changeContributor(i,"email",e.target.value)} placeholder="name@example.com"/></div></div>
      </div>)}
      <button type="button" className="add-contributor" onClick={addContributor}><Plus size={16}/> Add another contributor</button>
      <div className={`share-total ${Math.abs(total-100)<0.001?"valid":"invalid"}`}><span>Total ownership allocation</span><strong>{total}% {Math.abs(total-100)<0.001?<Check size={16}/>:<AlertTriangle size={16}/>}</strong></div>
      <div className="helper-note"><CircleHelp size={16}/> Contributor roles and legal ownership are different. Only allocate shares according to an agreed ownership arrangement. This demo records declarations but does not verify them.</div>
    </div>
    {error&&<div className="form-error"><AlertTriangle size={16}/>{error}</div>}
    <div className="form-footer"><span>By submitting, you confirm that the information is accurate to the best of your knowledge.</span><div><button type="button" className="btn secondary" onClick={onCancel}>Cancel</button><button type="submit" className="btn primary"><Check size={16}/> Save registration</button></div></div>
  </form>;
}

function Guardian({works,alerts,onAddAlert}) {
  const [workId,setWorkId]=useState(works[0]?.id||"");
  const [platform,setPlatform]=useState("Instagram");
  const [url,setUrl]=useState("");
  const [notes,setNotes]=useState("");
  const [error,setError]=useState("");
  function submit(e) {
    e.preventDefault();
    if (!workId) return setError("Register a work before submitting a possible match.");
    try { new URL(url); } catch { return setError("Enter a valid public content URL."); }
    onAddAlert({id:makeId(),workId,platform,url,notes,createdAt:new Date().toISOString(),status:"Submitted for review"});
    setUrl("");setNotes("");setError("");
  }
  return <>
    <PageHeading eyebrow="CONTENT MONITORING" title="IP Guardian" description="Keep track of potential unauthorised uses of your creative work."/>
    <div className="guardian-banner"><div className="guardian-symbol"><ShieldCheck size={36}/></div><div><div className="banner-kicker">IP GUARDIAN · EARLY ACCESS</div><h2>Your work deserves to be recognised.</h2><p>In this starter website, you can submit a public content link for manual review. Automatic Instagram, TikTok and other platform scanning is not connected.</p></div><span className="integration-status">Integrations pending</span></div>
    <div className="integration-grid">{["Instagram","Facebook","YouTube","TikTok","SoundCloud"].map((p,i)=><div className="integration-card" key={p}><div className="platform-icon">{p==="YouTube"?<Video/>:p==="SoundCloud"?<Activity/>:<Globe2/>}</div><div><strong>{p}</strong><span>Connection not configured</span></div><badge className="pending-pill">Pending</badge></div>)}</div>
    <div className="guardian-columns"><div className="panel form-panel"><div className="panel-title"><div><h3>Submit a possible match</h3><p>Paste a public post or video URL you want to review.</p></div><Link2 size={19}/></div>
      <form onSubmit={submit}><div className="field"><label>Your registered work</label><select value={workId} onChange={e=>setWorkId(e.target.value)}>{works.length?works.map(w=><option value={w.id} key={w.id}>{w.title}</option>):<option value="">No registered works</option>}</select></div>
        <div className="field"><label>Platform</label><select value={platform} onChange={e=>setPlatform(e.target.value)}>{["Instagram","Facebook","YouTube","TikTok","SoundCloud","Other website"].map(p=><option key={p}>{p}</option>)}</select></div>
        <div className="field"><label>Public content URL</label><input type="url" value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://www.instagram.com/reel/..." required/></div>
        <div className="field"><label>Additional information (optional)</label><textarea rows="3" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Where does your song appear? Add timestamps if known."/></div>
        {error&&<div className="form-error">{error}</div>}<button className="btn primary" type="submit" disabled={!works.length}><Plus size={16}/> Submit for review</button>
      </form>
    </div><div className="panel guardian-info"><div className="panel-title"><div><h3>How detection will work</h3><p>Planned monitoring workflow.</p></div><Fingerprint size={19}/></div>
      {[["01","Register","Create a digital fingerprint from your original audio or media."],["02","Monitor","Authorised platform integrations and licensed services look for matches."],["03","Compare","The matching engine checks partial audio, images, video frames or text."],["04","Review","You inspect the evidence before deciding whether to take action."]].map(([n,t,d])=><div className="step-row" key={n}><span>{n}</span><div><strong>{t}</strong><p>{d}</p></div></div>)}
      <div className="helper-note"><AlertTriangle size={16}/> A SHA-256 hash only detects identical files. Audio recognition requires a separate audio fingerprinting service. A match is not a legal finding of infringement.</div>
    </div></div>
    <div className="section-row"><div><h2>Submitted links</h2><p>Links you have submitted for follow-up.</p></div></div>
    {alerts.length?<div className="panel">{alerts.map(a=><div className="alert-row" key={a.id}><div className="alert-icon"><Link2 size={18}/></div><div className="alert-main"><strong>{works.find(w=>w.id===a.workId)?.title||"Unknown work"} · {a.platform}</strong><a href={a.url} target="_blank" rel="noreferrer">{a.url}</a><span>{formatDate(a.createdAt)} · {a.status}</span></div><badge className="pending-pill">Manual review</badge></div>)}</div>:<Empty icon={ShieldCheck} title="No submitted links yet" text="Possible matches you submit will be listed here."/>}
  </>;
}

function Documents({works}) {
  function printRecord(w) {
    const contributors=w.contributors.map(c=>`<tr><td>${escapeHtml(c.name)}</td><td>${escapeHtml(c.role)}</td><td>${c.share}%</td></tr>`).join("");
    const html=`<!doctype html><html><head><meta charset="utf-8"><title>IP Vault Ownership Record</title><style>body{font:14px Arial,sans-serif;color:#172b25;margin:48px;line-height:1.5}header{text-align:center;border-bottom:3px solid #214f40;padding-bottom:20px}h1{font-size:24px}h2{font-size:16px;margin-top:28px}table{width:100%;border-collapse:collapse}td,th{padding:10px;border:1px solid #ccd7d1;text-align:left}.notice{margin-top:30px;padding:14px;background:#f3f6f4;border:1px solid #ccd7d1;font-size:12px}.ref{font-family:monospace}</style></head><body><header><h1>IP VAULT BHUTAN</h1><p>INTELLECTUAL PROPERTY REGISTRATION AND OWNERSHIP RECORD</p></header><h2>Work details</h2><p><b>Title:</b> ${escapeHtml(w.title)}</p><p><b>Category:</b> ${escapeHtml(w.category)}</p><p><b>Reference:</b> <span class="ref">${escapeHtml(w.reference)}</span></p><p><b>Date recorded:</b> ${formatDate(w.createdAt)}</p><p><b>Description:</b> ${escapeHtml(w.description||"Not provided")}</p><h2>Contributors and declared ownership</h2><table><tr><th>Name</th><th>Role</th><th>Declared share</th></tr>${contributors}</table><h2>Digital file information</h2><p><b>File:</b> ${escapeHtml(w.fileName||"No file attached")}</p><p><b>SHA-256:</b> <span class="ref">${escapeHtml(w.sha256||"Not generated")}</span></p><div class="notice"><b>Important notice:</b> This document is a record of information submitted by the user to the IP Vault demo website. It is not an official government registration, copyright certificate, legal opinion or conclusive proof of ownership. IP Vault has not verified the declarations or contributor consent. Do not use government logos or imply government endorsement without written permission.</div><p style="margin-top:40px">Generated by IP Vault Bhutan · ${new Date().toLocaleString()}</p></body></html>`;
    const blob=new Blob([html],{type:"text/html"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`${w.reference}-ownership-record.html`;a.click();URL.revokeObjectURL(a.href);
  }
  return <><PageHeading eyebrow="DOCUMENT CENTRE" title="Ownership records" description="Generate a printable record from the information you submitted."/>
    {works.length?<div className="document-grid">{works.map(w=><div className="document-card" key={w.id}><div className="doc-preview"><div className="doc-logo"><ShieldCheck size={23}/><strong>IP VAULT BHUTAN</strong></div><div className="doc-lines"><i/><i/><i/><i/></div><div className="doc-stamp">RECORD</div></div><div className="doc-info"><strong>{w.title}</strong><span>{w.reference}</span><p>Registration and ownership record · {formatDate(w.createdAt)}</p><button className="btn secondary full" onClick={()=>printRecord(w)}><ArrowDownToLine size={16}/> Generate record</button></div></div>)}</div>:<Empty icon={FileText} title="No documents yet" text="Add a work first. Its ownership record will appear here."/>}
    <div className="notice"><AlertTriangle size={18}/><div><strong>About this document</strong><p>The generated record is issued by this demo platform only. Do not add the DoMCIIP logo or describe it as a government certificate unless formal written authorisation has been obtained.</p></div></div>
  </>;
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function SettingsPage({onClear}) {
  return <><PageHeading eyebrow="PREFERENCES" title="Settings" description="Manage this demo workspace and understand its current limitations."/>
    <div className="settings-list"><div className="settings-item"><div className="settings-icon"><Users/></div><div><strong>Account and profile</strong><p>Authentication is not enabled in this GitHub Pages demo.</p></div><badge className="pending-pill">Not configured</badge></div><div className="settings-item"><div className="settings-icon"><LockKeyhole/></div><div><strong>Data storage</strong><p>Records are stored in your browser's local storage on this device.</p></div><badge className="pending-pill">Local only</badge></div><div className="settings-item"><div className="settings-icon"><Globe2/></div><div><strong>Platform integrations</strong><p>Instagram, Meta, YouTube, TikTok and SoundCloud connectors are not connected.</p></div><badge className="pending-pill">Pending</badge></div><div className="settings-item"><div className="settings-icon"><ClipboardList/></div><div><strong>Clear demo data</strong><p>Remove all works and submitted links saved in this browser.</p></div><button className="btn danger" onClick={onClear}>Clear data</button></div></div>
    <div className="notice"><CircleHelp size={18}/><div><strong>Before launching publicly</strong><p>Connect a secure backend, user authentication, private file storage, database backups, contributor consent, privacy terms and authorised monitoring services. Never store private API keys in frontend code.</p></div></div>
  </>;
}

createRoot(document.getElementById("root")).render(<App/>);
