import Image from "next/image";
import Link from "next/link";
export const Wrap=({children,className=""})=><div className={'mx-auto w-full max-w-[1320px] px-6 md:px-12 '+className}>{children}</div>;
export const Eyebrow=({children})=><p className="text-[13px] leading-relaxed font-bold uppercase tracking-[.18em] text-[#C62828]">{children}</p>;
export const Heading=({children,className=""})=><h2 className={'font-serif text-[clamp(2.4rem,5vw,4.8rem)] font-medium leading-[1.02] tracking-[-.045em] '+className}>{children}</h2>;
export function Photo({name,alt,priority=false,className=""}){return <div className={'relative overflow-hidden bg-[#F0DFC7] '+className}><Image src={'/images/'+name+'.webp'} alt={alt} fill priority={priority} sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105"/></div>}
export function Cta({href="/request-quote/",children,light=false}){return <Link href={href} className={'inline-flex items-center justify-center rounded-full px-7 py-4 font-semibold transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 '+(light?'bg-[#FFB703] text-[#242424] hover:bg-[#FFD166]':'bg-[#C62828] text-white hover:bg-[#8E1515]')}>{children}</Link>}
