"use client";
import {useRef,useEffect} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Link from "next/link";
import {services} from "../data/site";
import {Photo,Cta} from "./UI";
export function ServiceRail(){const root=useRef(null);const track=useRef(null);useEffect(()=>{gsap.registerPlugin(ScrollTrigger);let mm=gsap.matchMedia();mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{const distance=()=>Math.max(0,track.current.scrollWidth-root.current.clientWidth);gsap.to(track.current,{x:()=>-distance(),ease:"none",scrollTrigger:{trigger:root.current,start:"top 100px",end:()=>"+="+distance(),pin:true,scrub:1,invalidateOnRefresh:true}})});return()=>mm.revert()},[]);return <div ref={root} className="lg:overflow-hidden"><div ref={track} className="grid gap-5 lg:flex lg:w-max">{services.map(s=><article key={s.slug} className="group rounded-2xl bg-[#3A2822] overflow-hidden lg:w-[min(77vw,830px)]"><Photo name={s.image} alt={s.name} className="aspect-[2.25]"/><div className="p-6 md:p-8"><p className="text-[#FFB703] font-semibold text-sm">{s.short}</p><h3 className="font-serif text-4xl mt-2">{s.name}</h3><p className="mt-3 text-[#EADFD0] max-w-2xl">{s.description}</p><div className="flex flex-wrap gap-2 mt-5">{s.features.map(f=><span className="rounded-full border border-white/20 px-3 py-1.5 text-sm" key={f}>{f}</span>)}</div><div className="mt-6"><Cta light href={'/'+s.slug+'/'}>Explore {s.name.toLowerCase()}</Cta></div></div></article>)}</div></div>}
