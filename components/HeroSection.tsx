"use client";
import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WELCOME = ["W","E","L","C","O","M","E"];
const ITZFIZZ = ["I","T","Z","F","I","Z","Z"];

const STATS = [
  { id:"b1", value:58, suffix:"%", label:"Increase in pick up point use", bg:"#def54f", color:"#111", top:"6%", left:"25%" },
  { id:"b2", value:23, suffix:"%", label:"Decreased in customer phone calls", bg:"#6ac9ff", color:"#111", bottom:"6%", left:"28%" },
  { id:"b3", value:27, suffix:"%", label:"Increase in pick up point use", bg:"#333", color:"#fff", top:"6%", right:"12%" },
  { id:"b4", value:40, suffix:"%", label:"Decreased in customer phone calls", bg:"#fa7328", color:"#111", bottom:"6%", right:"8%" },
];

const HERO_STATS = [
  { num:"95%", label:"Success Rate" },
  { num:"10K+", label:"Active Users" },
  { num:"0.3s", label:"Load Time" },
];

/* Car dimensions — 3:1 ratio matching the SVG viewBox (600x200) */
const CAR_W = 320;
const CAR_H = 107;

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const statsRowRef = useRef<HTMLDivElement>(null);
  const scrollIndRef = useRef<HTMLDivElement>(null);

  const carRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef<HTMLDivElement>(null);
  const welcomeRefs = useRef<(HTMLSpanElement|null)[]>([]);
  const itzfizzRefs = useRef<(HTMLSpanElement|null)[]>([]);
  const boxRefs = useRef<(HTMLDivElement|null)[]>([]);
  const valRefs = useRef<(HTMLSpanElement|null)[]>([]);

  const setW = useCallback((el:HTMLSpanElement|null,i:number) => { welcomeRefs.current[i]=el; },[]);
  const setI = useCallback((el:HTMLSpanElement|null,i:number) => { itzfizzRefs.current[i]=el; },[]);
  const setB = useCallback((el:HTMLDivElement|null,i:number) => { boxRefs.current[i]=el; },[]);
  const setV = useCallback((el:HTMLSpanElement|null,i:number) => { valRefs.current[i]=el; },[]);

  /* ── PARTICLE CANVAS ── */
  useEffect(() => {
    const c = canvasRef.current;
    if(!c) return;
    const ctx = c.getContext("2d");
    if(!ctx) return;
    let w = c.width = window.innerWidth;
    let h = c.height = window.innerHeight;
    let frame:number;
    let isVisible = true;
    const isMobile = w < 768;
    const N = isMobile ? 25 : 55;
    const D = isMobile ? 100 : 140;
    type P = {x:number;y:number;vx:number;vy:number;s:number;o:number};
    const ps:P[] = Array.from({length:N},()=>({
      x:Math.random()*w, y:Math.random()*h,
      vx:(Math.random()-0.5)*0.3, vy:(Math.random()-0.5)*0.3,
      s:Math.random()*1.5+0.5, o:Math.random()*0.3+0.08,
    }));
    const draw = () => {
      if(!isVisible){ frame=requestAnimationFrame(draw); return; }
      ctx.clearRect(0,0,w,h);
      for(let i=0;i<ps.length;i++){
        const p=ps[i];
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<0)p.x=w; if(p.x>w)p.x=0;
        if(p.y<0)p.y=h; if(p.y>h)p.y=0;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.s,0,Math.PI*2);
        ctx.fillStyle=`rgba(69,219,125,${p.o})`; ctx.fill();
        for(let j=i+1;j<ps.length;j++){
          const q=ps[j];
          const dx=p.x-q.x, dy=p.y-q.y, d=dx*dx+dy*dy;
          if(d<D*D){
            const dist=Math.sqrt(d);
            ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y);
            ctx.strokeStyle=`rgba(69,219,125,${0.05*(1-dist/D)})`; ctx.lineWidth=0.5; ctx.stroke();
          }
        }
      }
      frame=requestAnimationFrame(draw);
    };
    draw();
    const observer = new IntersectionObserver(([entry])=>{ isVisible=entry.isIntersecting; },{threshold:0});
    if(c.parentElement) observer.observe(c.parentElement);
    const onR=()=>{w=c.width=window.innerWidth;h=c.height=window.innerHeight;};
    window.addEventListener("resize",onR);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener("resize",onR);observer.disconnect();};
  },[]);

  /* ── HERO INTRO ANIMATION ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(eyebrowRef.current,
        { opacity:0, clipPath:"inset(0 100% 0 0)" },
        { opacity:1, clipPath:"inset(0 0% 0 0)", duration:0.8, ease:"power3.inOut" }
      );

      const chars = headlineRef.current?.querySelectorAll(".char");
      if(chars){
        tl.fromTo(chars,
          { opacity:0, y:60, rotateX:-90, filter:"blur(8px)" },
          { opacity:1, y:0, rotateX:0, filter:"blur(0px)", duration:0.8, stagger:0.035, ease:"power4.out" },
          "-=0.4"
        );
      }

      tl.fromTo(subtitleRef.current,
        { opacity:0, y:20, filter:"blur(10px)" },
        { opacity:1, y:0, filter:"blur(0px)", duration:0.8, ease:"power3.out" },
        "-=0.4"
      );

      const items = statsRowRef.current?.querySelectorAll(".stat-item");
      if(items){
        tl.fromTo(items,
          { opacity:0, y:30, scale:0.9 },
          { opacity:1, y:0, scale:1, duration:0.7, stagger:0.15, ease:"back.out(1.4)" },
          "-=0.3"
        );
      }

      tl.fromTo(scrollIndRef.current,
        { opacity:0, y:-20 },
        { opacity:0.6, y:0, duration:1, ease:"elastic.out(1,0.5)" },
        "-=0.3"
      );
    }, sectionRef);
    return () => ctx.revert();
  },[]);

  /* ── SCROLL-DRIVEN CAR ANIMATION ── */
  useEffect(() => {
    if(!sectionRef.current||!carRef.current||!trailRef.current) return;
    const ctx = gsap.context(() => {
      const roadW=typeof window!=="undefined"?window.innerWidth:1440;
      const endX=roadW-CAR_W;

      const allLetters=[
        ...welcomeRefs.current.filter(Boolean),
        ...itzfizzRefs.current.filter(Boolean),
      ] as HTMLSpanElement[];

      let letterPos:number[]=[];
      const calcPos=()=>{
        const cont=textRef.current;
        if(!cont) return;
        const pr=cont.parentElement?.getBoundingClientRect();
        letterPos=allLetters.map(l=>{
          const r=l.getBoundingClientRect();
          return r.left-(pr?.left??0)+r.width/2;
        });
      };
      setTimeout(calcPos,300);
      window.addEventListener("resize",calcPos);

      let prevProg=0;
      let velocity=0;
      const countersStarted=new Set<number>();

      gsap.to(carRef.current,{
        scrollTrigger:{
          trigger:".scroll-section",
          start:"top top",
          end:"bottom top",
          scrub:1.5,
          pin:".scroll-track",
          anticipatePin:1,
        },
        x:endX,
        ease:"none",
        onUpdate:function(){
          if(!carRef.current||!trailRef.current) return;
          const carX=gsap.getProperty(carRef.current,"x") as number;
          const carCenter=carX+CAR_W/2;
          const progress=carX/endX;

          // Velocity tracking
          velocity=Math.abs(progress-prevProg)*50;
          prevProg=progress;

          // Car tilt based on velocity
          const tilt=Math.min(velocity*8, 3);
          gsap.set(carRef.current,{ rotateZ:-tilt, scale:1+velocity*0.2 });

          // Speed lines
          if(speedRef.current){
            if(velocity>0.02) speedRef.current.classList.add("active");
            else speedRef.current.classList.remove("active");
          }

          // Trail follows car
          gsap.set(trailRef.current,{ width:carCenter });

          // Reveal letters as car passes
          allLetters.forEach((l,i)=>{
            if(!l) return;
            const lx=letterPos[i]??0;
            if(carCenter>=lx) l.classList.add("revealed");
            else l.classList.remove("revealed");
          });

          // Stat boxes appear at thresholds
          const thresholds=[0.2,0.4,0.6,0.8];
          boxRefs.current.forEach((box,i)=>{
            if(!box) return;
            if(progress>=thresholds[i]){
              box.classList.add("visible");
              if(!countersStarted.has(i)){
                countersStarted.add(i);
                const valEl=valRefs.current[i];
                if(valEl){
                  const target=STATS[i].value;
                  const obj={v:0};
                  gsap.to(obj,{
                    v:target, duration:1.2, ease:"power2.out",
                    onUpdate:()=>{ valEl.textContent=Math.round(obj.v)+STATS[i].suffix; },
                  });
                }
              }
            } else {
              box.classList.remove("visible");
              if(countersStarted.has(i)){
                countersStarted.delete(i);
                const valEl=valRefs.current[i];
                if(valEl) valEl.textContent="0"+STATS[i].suffix;
              }
            }
          });
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  },[]);

  return (
    <div ref={sectionRef}>
      {/* ═══ HERO ABOVE FOLD ═══ */}
      <section id="hero" className="hero-section">
        <canvas ref={canvasRef} className="particle-canvas" />
        <div className="hero-gradient-orb hero-gradient-orb-1" />
        <div className="hero-gradient-orb hero-gradient-orb-2" />
        <div className="grid-bg" />

        <div className="relative z-10 section-container pt-32 pb-16">
          <div ref={eyebrowRef} className="flex items-center gap-3 mb-8 opacity-0">
            <span className="block w-8 h-px" style={{background:"var(--text-dim)"}} />
            <span className="text-xs tracking-[0.25em] uppercase" style={{color:"var(--text-muted)",fontFamily:"var(--font-mono)"}}>
              Premium Digital Experience
            </span>
            <span className="block w-8 h-px" style={{background:"var(--text-dim)"}} />
          </div>

          <h1 ref={headlineRef} className="hero-headline leading-none mb-4">
            <span className="block" style={{color:"var(--text-white)"}}>
              {"WELCOME".split("").map((c,i)=>(
                <span key={`w${i}`} className="char">{c}</span>
              ))}
            </span>
            <span className="block headline-accent">
              {"ITZFIZZ".split("").map((c,i)=>(
                <span key={`i${i}`} className="char">{c}</span>
              ))}
            </span>
          </h1>

          <p ref={subtitleRef} className="opacity-0" style={{
            maxWidth:"520px",color:"var(--text-muted)",fontFamily:"var(--font-body)",
            fontSize:"clamp(0.85rem,1.5vw,1rem)",lineHeight:1.8,letterSpacing:"0.02em",
            marginBottom:"2.5rem",
          }}>
            Where velocity meets precision — crafted for those who refuse to settle.
            We build digital experiences that drive real, measurable results.
          </p>

          <div ref={statsRowRef} className="flex items-center gap-8 flex-wrap">
            {HERO_STATS.map((s,i)=>(
              <div key={s.label} className="stat-item flex items-center gap-4">
                <div>
                  <div className="font-bold text-2xl" style={{fontFamily:"var(--font-display)",color:"var(--text-white)",letterSpacing:"0.05em"}}>{s.num}</div>
                  <div className="text-xs" style={{color:"var(--text-dim)",fontFamily:"var(--font-mono)",letterSpacing:"0.05em"}}>{s.label}</div>
                </div>
                {i<HERO_STATS.length-1 && <div className="hidden sm:block w-px h-8 ml-4" style={{background:"var(--border-subtle)"}} />}
              </div>
            ))}
          </div>
        </div>

        <div ref={scrollIndRef} className="scroll-indicator opacity-0">
          <div className="scroll-line" />
          <span className="scroll-text">SCROLL</span>
        </div>
      </section>

      {/* ═══ SCROLL ANIMATION ═══ */}
      <section className="scroll-section" style={{height:"300vh"}}>
        <div className="scroll-track" style={{background:"#c8c8c8"}}>

          {/* Road — dark strip in center */}
          <div className="road-container" style={{height:"45vh",minHeight:"250px"}}>
            <div className="road-grid" />
            <div className="road-center-line" />
            <div ref={trailRef} className="road-trail" />

            {/* Car — proper 3:1 aspect ratio */}
            <div
              ref={carRef}
              className="car-wrapper"
              style={{
                width:`${CAR_W}px`,
                height:`${CAR_H}px`,
                top:"50%",
                marginTop:`-${CAR_H/2}px`,
              }}
            >
              <div className="headlight-beam" />
              <div className="car-glow" />
              <div ref={speedRef} className="speed-lines-container">
                {[...Array(5)].map((_,i)=>(
                  <div key={i} className="speed-line" style={{top:`${15+i*17}%`,animationDelay:`${i*0.08}s`}} />
                ))}
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/car.png"
                alt="McLaren 720S"
                className="car-img"
                style={{width:"100%",height:"100%",objectFit:"contain"}}
              />
            </div>

            {/* WELCOME ITZFIZZ text */}
            <div ref={textRef} className="road-text">
              {WELCOME.map((c,i)=>(
                <span key={`rw${i}`} ref={el=>setW(el,i)} className="road-char">{c}</span>
              ))}
              <span className="road-space">&nbsp;</span>
              {ITZFIZZ.map((c,i)=>(
                <span key={`ri${i}`} ref={el=>setI(el,i)} className="road-char">{c}</span>
              ))}
            </div>
          </div>

          {/* Stat boxes — solid colored like reference */}
          {STATS.map((s,i)=>(
            <div
              key={s.id} ref={el=>setB(el,i)}
              className="scroll-stat-box"
              style={{
                ...(s.top?{top:s.top}:{}), ...(s.bottom?{bottom:s.bottom}:{}),
                ...(s.left?{left:s.left}:{}), ...(s.right?{right:s.right}:{}),
                background:s.bg,
                color:s.color,
                border:"none",
                backdropFilter:"none",
              }}
            >
              <span ref={el=>setV(el,i)} className="scroll-stat-value" style={{color:s.color}}>
                0{s.suffix}
              </span>
              <span className="scroll-stat-label" style={{color:s.color,opacity:0.8}}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
