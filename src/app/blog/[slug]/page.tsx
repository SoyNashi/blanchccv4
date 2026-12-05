import Link from "next/link";
import posts from "@/data/posts";
import {notFound} from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SiteNav from "@/components/blanch/site-nav";
import SiteFooter from "@/components/blanch/site-footer";
import CopyArticleLink from "@/components/blog/copy-article-link";
import ReferenceToc from "@/components/blog/reference-toc";
function slugify(s:string){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s-]/g,"").trim().replace(/\s+/g,"-").replace(/-+/g,"-")}
function plain(children:React.ReactNode):string{return Array.isArray(children)?children.map(plain).join(""):typeof children==="string"||typeof children==="number"?String(children):null!==children&&typeof children==="object"&&"props" in children?plain((children as React.ReactElement<any>).props.children):""}
function extractHeadings(markdown:string){return Array.from(markdown.matchAll(/^#{1,3}\s+(.+)$/gm)).map(m=>({text:m[1].trim(),id:slugify(m[1].trim()),level:m[0].match(/^#+/)?.[0].length||1}))}
type PageProps={params:Promise<{slug:string}>};
export const dynamic="force-static";
export async function generateStaticParams(){return posts.filter(p=>p.published).map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:PageProps){const {slug}=await params;const post=posts.find(p=>p.slug===slug&&p.published);return post?{title:post.title,description:post.description,alternates:{canonical:`https://blanch.cc/blog/${slug}`},openGraph:{title:post.title,description:post.description,type:"article",publishedTime:post.createdAt,images:[{url:"/og.jpg",width:1200,height:630}]}}:{title:"Artículo no encontrado"}}
export default async function BlogPostPage({params}:PageProps){
 const {slug}=await params;const post=posts.find(p=>p.slug===slug&&p.published);if(!post)notFound();
 const all=posts.filter(p=>p.published).sort((a,b)=>new Date(b.createdAt).getTime()-new Date(a.createdAt).getTime());
 const series=post.series?all.filter(p=>p.series===post.series).sort((a,b)=>(a.seriesOrder||0)-(b.seriesOrder||0)):[],seriesIndex=series.findIndex(p=>p.slug===slug),prev=seriesIndex>0?series[seriesIndex-1]:null,nextSeries=seriesIndex>=0?series[seriesIndex+1]:null;
 const position=all.findIndex(p=>p.slug===slug),next=all[position+1]||all[0],headings=extractHeadings(post.content);
 const fmt=(o:Intl.DateTimeFormatOptions)=>new Date(post.createdAt).toLocaleDateString("es-ES",o);
 const url=`https://blanch.cc/blog/${post.slug}`;
 const jsonLd={"@context":"https://schema.org","@graph":[
  {"@type":"BlogPosting","@id":`${url}#article`,headline:post.title,description:post.description,url,mainEntityOfPage:url,inLanguage:"es-ES",
   datePublished:post.createdAt,dateModified:post.createdAt,image:"https://blanch.cc/og.jpg",articleSection:post.category,
   ...(post.keywords?.length?{keywords:post.keywords.join(", ")}:{}),...(post.wordCount?{wordCount:post.wordCount}:{}),
   author:{"@type":"Person","@id":"https://blanch.cc/#nil",name:"Nil Blanch",url:"https://blanch.cc"},
   publisher:{"@type":"Person","@id":"https://blanch.cc/#nil",name:"Nil Blanch",url:"https://blanch.cc"},
   isPartOf:{"@type":"Blog","@id":"https://blanch.cc/blog#blog",name:"Blog de Nil Blanch",url:"https://blanch.cc/blog"}},
  {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Inicio",item:"https://blanch.cc"},{"@type":"ListItem",position:2,name:"Blog",item:"https://blanch.cc/blog"},{"@type":"ListItem",position:3,name:post.title,item:url}]}]};
 return <div className="page bl" data-page="post"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/><a className="skip" href="#contenido">Saltar al contenido</a><SiteNav tone="night"/>
 <main id="contenido">
 <header className="post-head"><Link href="/blog" className="back">← Volver al blog</Link><div className="post-head__meta"><span>{post.category}</span><span>{fmt({day:"numeric",month:"long",year:"numeric"})}</span><span>{post.readingTime||1} min de lectura</span></div><h1>{post.title}</h1><p className="lede">{post.description}</p></header>
 <div className="post-layout">{headings.length>0?<ReferenceToc headings={headings}/>:<span/>}<article className="prose"><ReactMarkdown remarkPlugins={[remarkGfm]} components={{h1:({children})=><h2 id={slugify(plain(children))}>{children}</h2>,h2:({children})=><h2 id={slugify(plain(children))}>{children}</h2>,h3:({children})=><h3 id={slugify(plain(children))}>{children}</h3>,h4:({children})=><h4 id={slugify(plain(children))}>{children}</h4>,img:({src,alt})=><img src={typeof src==="string"?src:""} alt={alt||""} loading="lazy" decoding="async"/>,a:({href,children})=><a href={href} target={href?.startsWith("http")?"_blank":undefined} rel={href?.startsWith("http")?"noreferrer":undefined}>{children}</a>}}>{post.content}</ReactMarkdown><div className="byline"><div className="byline__av" aria-hidden="true">NB</div><p><b>Nil Blanch</b><br/>Desarrollador de aplicaciones y web</p><CopyArticleLink/></div></article><aside className="post-info"><section><h3>Información</h3><p>{post.readingTime||1} min de lectura</p><p>{post.wordCount||0} palabras</p><p>{fmt({})}</p>{post.featured&&<b>Destacado</b>}</section>{(post.keywords||[]).length>0&&<section><h3>Palabras clave</h3><div className="kw">{(post.keywords||[]).map(k=><span key={k}>#{k}</span>)}</div></section>}</aside></div>
 {series.length>1&&<nav className="series-nav" aria-label="Serie"><span>Serie · {post.series} — parte {seriesIndex+1} de {series.length}</span><div>{prev&&<Link href={`/blog/${prev.slug}`}>← Anterior</Link>}{series.map((p,i)=><Link key={p.id} href={`/blog/${p.slug}`} aria-current={p.slug===slug?"page":undefined}>{String(i+1).padStart(2,"0")}</Link>)}{nextSeries&&<Link href={`/blog/${nextSeries.slug}`}>Siguiente →</Link>}</div></nav>}
 {next&&next.slug!==slug&&<Link href={`/blog/${next.slug}`} className="next-post"><span>Siguiente artículo →</span><h2>{next.title}</h2></Link>}
 <section className="about"><p className="label">Sobre quien escribe</p><h2>Nil Blanch</h2><p>Desarrollo páginas web y aplicaciones a medida. Me interesa el diseño brutalista, el software propio y que cada persona pueda entender y controlar las herramientas que utiliza.</p><Link href="/#contacto">Hablemos →</Link></section>
 </main><SiteFooter/></div>;
}
