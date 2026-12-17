import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollMotion from "../components/ScrollMotion";
import {site} from "../data/site";
export const metadata={title:{default:"Saffron & Feast | Corporate, Hostel & Event Catering",template:"%s | Saffron & Feast"},description:site.description, ...(site.url?{metadataBase:new URL(site.url)}:{}) ,openGraph:{title:site.name,description:site.description,type:"website"},robots:site.url?{index:true,follow:true}:{index:false,follow:false}};
export default function Layout({children}){return <html lang="en"><body className="bg-[#FFFCF5] text-[#242424] antialiased font-sans selection:bg-[#FFB703] selection:text-[#242424]"><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:top-2 focus:left-2 focus:bg-white focus:p-4">Skip to content</a><ScrollMotion/><Header/><main id="main">{children}</main><Footer/></body></html>}
