import {site} from "../data/site";
import {generateStaticParams} from "./[...slug]/page";
export const dynamic="force-static";
export default function sitemap(){return site.url?[{url:site.url+"/"},...generateStaticParams().map(p=>({url:site.url+"/"+p.slug.join("/")+"/"}))]:[]}
