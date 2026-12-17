"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
export default function ScrollMotion(){const pathname=usePathname();useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;gsap.registerPlugin(ScrollTrigger);const lenis=new Lenis({duration:1.15,smoothWheel:true});let raf;function tick(t){lenis.raf(t);raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick);lenis.on("scroll",ScrollTrigger.update);const ctx=gsap.context(()=>{gsap.utils.toArray("[data-reveal]").forEach(el=>gsap.from(el,{y:34,opacity:0.25,duration:0.85,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 92%",once:true}}));gsap.utils.toArray("[data-parallax]").forEach(el=>gsap.fromTo(el,{yPercent:-3},{yPercent:3,ease:"none",scrollTrigger:{trigger:el.parentElement,start:"top bottom",end:"bottom top",scrub:true}}));gsap.to("#scroll-progress",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:0.2}});});return()=>{cancelAnimationFrame(raf);ctx.revert();lenis.destroy()}},[pathname]);return <div id="scroll-progress" className="fixed top-0 z-[60] h-[3px] w-full origin-left scale-x-0 bg-[#FFB703]"/>}
