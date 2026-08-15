"use client";

import { useEffect, useMemo, useState } from "react";

type Project = { name: string; summary: string; tags: string[]; source: string; demo?: string; category: "iOS & product" | "Intelligence" | "Systems" };

const experience = [
  { company: "Sprouts AI", role: "Software Engineer (Generative AI and iOS Services)", meta: "Chicago, IL · Mar 2025 — Present", bullets: [
    "Shipped generative AI-powered features on a production hiring platform by integrating LLM inference and RAG workflows into user-facing surfaces, serving 1K+ daily users at sub-second latency.",
    "Partnered with backend and ML teams to define RESTful APIs and client-server contracts consumed by mobile clients, cutting integration rework 30% via clear versioning and documentation.",
    "Rapidly prototyped GenAI concepts (agent-based scheduling, candidate Q&A) to validate ideas and inform product direction, accelerating validation cycles 40%.",
    "Improved recommendation accuracy 35% by designing embedding-based retrieval and prompt engineering pipelines for production GenAI workloads.",
    "Drove architectural decisions balancing performance, scalability, and maintainability, raising code quality through code reviews, testing, and CI/CD automation.",
  ]},
  { company: "Resilience Inc", role: "Software Engineer (iOS and Mobile)", meta: "Chicago, IL · Aug 2023 — Mar 2025", bullets: [
    "Shipped Selena, a consumer-facing iOS learning app built with Swift, SwiftUI, and UIKit, through Agile delivery with designers and product managers, boosting student engagement 40% across 10K+ users.",
    "Built reusable, responsive SwiftUI interfaces using declarative View composition, Lists, LazyVStack, and animations under MVVM, reducing feature build time 30% through shared custom components.",
    "Connected SwiftUI views to RESTful APIs using Combine and async/await with ObservableObject ViewModels, @Published state, and MainActor-safe UI updates, cutting load time 30% while handling loading, empty, and error states.",
    "Led incremental UIKit to SwiftUI modernization using UIHostingController and UIViewRepresentable, keeping existing production functionality stable while reducing migration risk.",
    "Improved app stability and rendering performance by diagnosing retain cycles, view recomputation, and thread-safety issues with Xcode, Instruments, and XCTest, raising crash-free sessions above 99%.",
  ]},
  { company: "Tata Steel", role: "Software Engineer (Mobile and Cloud Services)", meta: "Apr 2018 — Aug 2023", bullets: [
    "Built and supported enterprise mobile applications and the cloud services behind them, integrating Swift clients with RESTful APIs, authentication, and background processing at 99.99% uptime.",
    "Architected cloud-native microservices powering mobile experiences for L&D, IRIS, and Coaching workflows, improving API response times 40% and cutting manual processing time 60%.",
    "Led a cross-functional engineering team partnering with design and product stakeholders to deliver intuitive, user-facing workflows at enterprise scale.",
    "Drove system design and architectural decisions balancing performance, scalability, and maintainability across distributed services and mobile API contracts.",
    "Championed engineering excellence through code reviews, automated test pipelines, technical documentation, and post-deployment incident triage.",
  ]},
];

const projects: Project[] = [
  { name:"Pitch Perfect", summary:"A native audio recording and playback experience built with UIKit navigation, AVFoundation, and careful interaction feedback.", tags:["Swift","UIKit","AVFoundation"], source:"https://github.com/devthedevil/Pitch_Perfect", category:"iOS & product" },
  { name:"STRANGERS", summary:"A responsive social experience focused on expressive interaction, reusable components, and a polished React interface.", tags:["React","Web","UX"], source:"https://github.com/devthedevil/Strangers", demo:"https://strangers-react.vercel.app/", category:"iOS & product" },
  { name:"Hire Loop", summary:"A hiring workflow product that turns complex candidate decisions into a focused, approachable user journey.", tags:["Full stack","Product","Workflow"], source:"https://github.com/devthedevil/hireloop", category:"iOS & product" },
  { name:"Tic Tac Toe", summary:"A native Android game centered on explicit state transitions, deterministic rules, and clean touch interaction.", tags:["Android","Java","Mobile"], source:"https://github.com/devthedevil/TicTacToe-Game", category:"iOS & product" },
  { name:"TradeSentinel", summary:"An AI risk analytics product pairing monitored Python services with a clear, responsive decision interface.", tags:["AI","FastAPI","Product"], source:"https://github.com/devthedevil/tradesentinel", demo:"https://tradesentinel.vercel.app/", category:"Intelligence" },
  { name:"AskMyStore", summary:"A LangGraph-orchestrated assistant routing intent through tools and grounded catalogue context.", tags:["LangGraph","Agents","RAG"], source:"https://github.com/devthedevil/AskMyStore", demo:"https://ask-my-store.vercel.app/", category:"Intelligence" },
  { name:"LangChain Chat with Search", summary:"A retrieval-aware conversational application combining model reasoning with current search context.", tags:["LangChain","Python","Search"], source:"https://github.com/devthedevil/LangChain-Chat-with-Search", category:"Intelligence" },
  { name:"AgentFlow", summary:"A composable orchestration workspace built around explicit model, tool, evaluation, and execution flows.", tags:["Agents","SDK","Evaluation"], source:"https://github.com/devthedevil/openAI-Agent-SDK", category:"Intelligence" },
  { name:"MCP", summary:"Experiments connecting intelligent experiences to tools and structured context through Model Context Protocol.", tags:["MCP","AI","Tools"], source:"https://github.com/devthedevil/MCP", category:"Intelligence" },
  { name:"Real-Time Stock Market Analysis", summary:"A streaming pipeline for resilient ingestion, transformation, anomaly signals, and live analytics.", tags:["Streaming","Kafka","Data"], source:"https://github.com/devthedevil/Realtime-Stock-Market-Analysis", category:"Systems" },
  { name:"CME MDP 3.0 Feed Handler", summary:"A modern C++ multicast engine designed for high-throughput UDP packet processing and deterministic handling.", tags:["C++","Networking","Concurrency"], source:"https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-", category:"Systems" },
  { name:"Experimental Operating System", summary:"A bootable operating system implementing scheduling, memory management, system calls, and a file system.", tags:["C","OS","Systems"], source:"https://github.com/devthedevil/EXPOS", category:"Systems" },
  { name:"Character Device Driver", summary:"A Linux character driver exploring kernel interfaces, memory boundaries, and user-space communication.", tags:["C","Linux","Kernel"], source:"https://github.com/devthedevil/Character-Device-Driver", category:"Systems" },
  { name:"16-Bit RISC Processor", summary:"A designed processor datapath, control unit, and instruction execution model connecting software to hardware.", tags:["Verilog","Hardware","Architecture"], source:"https://github.com/devthedevil/Hardware-lab", category:"Systems" },
  { name:"Voting App on Kubernetes", summary:"A multi-service voting application deployed with orchestration, scaling, and service discovery.", tags:["Kubernetes","DevOps","Distributed"], source:"https://github.com/devthedevil/Kubernetes-K8", category:"Systems" },
  { name:"oxide-hv", summary:"A Rust hypervisor experiment focused on safe systems programming and low-level execution boundaries.", tags:["Rust","Virtualization","Systems"], source:"https://github.com/devthedevil/oxide-hv", demo:"https://oxide-hv.vercel.app/", category:"Systems" },
];

const layers = [
  { n:"01", title:"Intent", sub:"purpose · context", detail:"Begin with the human moment and the outcome that matters." },
  { n:"02", title:"State", sub:"MVVM · Observation", detail:"Make change explicit, predictable, and easy to reason about." },
  { n:"03", title:"Interface", sub:"SwiftUI · UIKit", detail:"Compose adaptable views from familiar, reusable parts." },
  { n:"04", title:"Motion", sub:"feedback · continuity", detail:"Use transition and response to preserve context—not distract." },
  { n:"05", title:"Trust", sub:"a11y · privacy · quality", detail:"Measure performance, support every person, and protect boundaries." },
];

const screenData = [
  { label:"LEARN", title:"Continue your path", accent:"blue", cards:["Concurrency in practice","Designing clear states","Ship with confidence"] },
  { label:"COACH", title:"A thoughtful next step", accent:"violet", cards:["Reflect on the goal","Explore two approaches","Choose what fits"] },
  { label:"CREATE", title:"Turn an idea into flow", accent:"orange", cards:["Frame the moment","Prototype quickly","Learn from use"] },
];
const changing = ["feel immediate", "respect context", "include everyone", "stay dependable"];

function Arrow(){return <span aria-hidden="true">↗</span>}
function SectionHead({index,label,title,note}:{index:string;label:string;title:string;note:string}){return <header className="section-head reveal"><div><span>{index}</span><p>{label}</p></div><h2>{title}</h2><p className="section-note">{note}</p></header>}

export default function Portfolio(){
  const [screen,setScreen]=useState(0); const [phrase,setPhrase]=useState(0); const [active,setActive]=useState(2); const [filter,setFilter]=useState("All");
  useEffect(()=>{const id=window.setInterval(()=>setScreen(v=>(v+1)%screenData.length),3800);return()=>window.clearInterval(id)},[]);
  useEffect(()=>{const id=window.setInterval(()=>setPhrase(v=>(v+1)%changing.length),2300);return()=>window.clearInterval(id)},[]);
  useEffect(()=>{const observer=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("visible")),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));return()=>observer.disconnect()},[filter]);
  const visible=useMemo(()=>filter==="All"?projects:projects.filter(p=>p.category===filter),[filter]);
  const filters=["All","iOS & product","Intelligence","Systems"];
  const current=screenData[screen];
  return <main id="top">
    <a className="skip" href="#work">Skip to selected work</a>
    <nav className="nav" aria-label="Primary navigation"><a className="mark" href="#top">DK<span/></a><div className="nav-center"><a href="#craft">Craft</a><a href="#experience">Experience</a><a href="#work">Work</a></div><a className="nav-contact" href="mailto:devkumar.dklv@gmail.com">Connect <Arrow/></a></nav>

    <section className="hero">
      <div className="halo h1"/><div className="halo h2"/>
      <div className="hero-copy reveal visible"><p className="kicker"><i/> SOFTWARE ENGINEER · MOBILE EXPERIENCES</p><h1>Technology fades.<br/><em>The feeling remains.</em></h1><p className="hero-intro">I build production iOS experiences where SwiftUI craft, UIKit depth, reliable state, responsive services, accessibility, and thoughtful intelligence work together—so the software feels clear, fast, and human.</p><div className="hero-actions"><a className="pill primary" href="#work">Explore the work <Arrow/></a><a className="quiet-link" href="Dev-Kumar-Resume.docx" download>Resume ↓</a></div></div>
      <div className="experience-lab reveal visible" aria-label="Animated mobile experience prototype">
        <div className="lab-label"><span>EXPERIENCE PROTOTYPE</span><span><i/> LIVE</span></div>
        <div className="phone"><div className="phone-island"/><div className={`phone-screen ${current.accent}`} key={current.label}><div className="status"><b>9:41</b><span>● ● ▰</span></div><div className="screen-head"><span>{current.label}</span><button aria-label="Open profile">DK</button></div><h2>{current.title}</h2><div className="feature-card"><div className="feature-orb"><i/><i/><b>↗</b></div><p>Today’s focus</p><strong>{current.cards[0]}</strong><small>12 min · guided</small></div><div className="mini-list">{current.cards.slice(1).map((item,i)=><div key={item}><i>{i===0?"◫":"◇"}</i><span><b>{item}</b><small>{i===0?"Ready to continue":"Suggested for you"}</small></span><em>›</em></div>)}</div><div className="tabbar"><i className="active">⌂</i><i>◎</i><i>✦</i><i>☰</i></div></div></div>
        <div className="state-card"><span>STATE</span><b>@MainActor</b><p>content · ready</p><i/></div><div className="performance-card"><span>FRAME HEALTH</span><b>60</b><small>fps</small><div><i/><i/><i/><i/><i/></div></div>
        <div className="screen-dots">{screenData.map((s,i)=><button key={s.label} onClick={()=>setScreen(i)} className={screen===i?"active":""} aria-label={`Show ${s.label.toLowerCase()} screen`}/>)}</div>
      </div>
      <div className="hero-bottom reveal visible"><span>I CARE THAT SOFTWARE</span><strong key={changing[phrase]}>{changing[phrase]}.</strong><div><a href="https://github.com/devthedevil" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://leetcode.com/u/dev_kumar_dklv/" target="_blank" rel="noreferrer">LeetCode ↗</a></div></div>
    </section>

    <section className="metrics"><div className="metric reveal"><strong>40%</strong><span>more engagement</span></div><div className="metric reveal"><strong>30%</strong><span>faster feature delivery</span></div><div className="metric reveal"><strong>&gt;99%</strong><span>crash-free sessions</span></div><div className="metric reveal"><strong>10K+</strong><span>people supported</span></div></section>

    <section className="section craft" id="craft"><SectionHead index="01" label="Experience craft" title="Every detail carries context." note="A great mobile experience is a continuous system: intention becomes state, state becomes interface, motion preserves meaning, and quality earns trust."/>
      <div className="layer-map reveal"><div className="layer-line"><i style={{width:`${active*25}%`}}/></div>{layers.map((layer,i)=><button key={layer.n} className={active===i?"active":""} onClick={()=>setActive(i)} aria-pressed={active===i}><span>{layer.n}</span><b>{layer.title}</b><small>{layer.sub}</small><em>{layer.detail}</em></button>)}</div>
      <div className="values"><article className="reveal"><span>01 / ADAPT</span><h3>One experience.<br/>Many contexts.</h3><p>Dynamic Type, appearance, orientation, connectivity, and assistive technologies are inputs to the design—not exceptions.</p><div className="type-scale"><i>A</i><i>A</i><i>A</i></div></article><article className="reveal"><span>02 / COMPOSE</span><h3>Small parts.<br/>Clear ownership.</h3><p>Reusable views, explicit state, protocol boundaries, and dependency injection make fast iteration safer.</p><div className="blocks"><i/><i/><i/><i/></div></article><article className="reveal"><span>03 / OBSERVE</span><h3>Polish is<br/>measured.</h3><p>Profile the frame, watch view updates, trace the network, test behavior, and fix what people actually feel.</p><div className="frame-chart"><i/><i/><i/><i/><i/><i/><i/></div></article></div>
    </section>

    <section className="section experience" id="experience"><SectionHead index="02" label="Experience" title="From prototype to production." note="Fifteen measured outcomes across SwiftUI and UIKit, mobile architecture, concurrency, client-server contracts, performance, generative AI, cloud services, and engineering leadership."/>
      <div className="timeline">{experience.map((job,ji)=><article className="job reveal" key={job.company}><div className="job-index"><span>0{ji+1}</span><i/></div><div className="job-content"><div className="job-head"><div><h3>{job.company}</h3><p>{job.role}</p></div><time>{job.meta}</time></div><ol>{job.bullets.map((bullet,i)=><li key={bullet}><span>{String(i+1).padStart(2,"0")}</span><p>{bullet}</p></li>)}</ol></div></article>)}</div>
    </section>

    <section className="section work" id="work"><SectionHead index="03" label="Selected builds" title="Learning through making." note="Sixteen projects across native mobile, intelligent products, agent orchestration, real-time data, operating systems, hardware, networking, and cloud infrastructure."/>
      <div className="filters" aria-label="Project filters">{filters.map(item=><button key={item} className={filter===item?"active":""} onClick={()=>setFilter(item)}>{item}{item==="All"&&<span>{projects.length}</span>}</button>)}</div><div className="project-grid">{visible.map((p,i)=><article className="project reveal" key={p.name}><div className="project-top"><span>{String(i+1).padStart(2,"0")}</span><i/><small>{p.category}</small></div><h3>{p.name}</h3><p>{p.summary}</p><div className="tags">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="project-links"><a href={p.source} target="_blank" rel="noreferrer">SourceCode <Arrow/></a>{p.demo&&<a href={p.demo} target="_blank" rel="noreferrer">Technical Demo <Arrow/></a>}</div></article>)}</div>
    </section>

    <section className="section research"><SectionHead index="04" label="Research & practice" title="Stay curious. Stay exact." note="Research sharpens the question. Implementation exposes the trade-offs. Repeated practice keeps the fundamentals close."/><div className="evidence-grid"><article className="paper reveal"><div className="paper-visual" aria-hidden="true"><div className="wave"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><span>35%</span><small>lift</small></div><div><span>PUBLISHED / IEEE</span><h3>Comparative Study of Movie Recommendation Systems</h3><p>Feature engineering, quantitative evaluation, and recommendation trade-offs explored in Python.</p><div><a href="https://ieeexplore.ieee.org/document/10094480" target="_blank" rel="noreferrer">Paper ↗</a><a href="https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb" target="_blank" rel="noreferrer">SourceCode ↗</a><a href="https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view" target="_blank" rel="noreferrer">Certificate ↗</a></div></div></article><article className="practice reveal"><span>DAILY PRACTICE</span><h3>Fundamentals compound.</h3><div className="rings"><i/><i/><i/><b>DSA</b></div><a href="https://leetcode.com/u/dev_kumar_dklv/" target="_blank" rel="noreferrer">View LeetCode <Arrow/></a></article></div></section>

    <section className="section closing"><div className="closing-device" aria-hidden="true"><i/><i/><i/><span>DK</span></div><p className="kicker"><i/> READY FOR THE NEXT MEANINGFUL EXPERIENCE</p><h2>Make it intuitive.<br/><em>Earn the simplicity.</em></h2><p>I care about the work beneath the gesture: architecture that stays understandable, motion that carries meaning, performance that feels immediate, and details that welcome more people.</p><div className="closing-actions"><a className="pill light" href="mailto:devkumar.dklv@gmail.com">devkumar.dklv@gmail.com <Arrow/></a><a className="quiet-link" href="https://github.com/devthedevil" target="_blank" rel="noreferrer">GitHub ↗</a></div></section>
  </main>
}
