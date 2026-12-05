import type { Metadata } from "next";
import BlanchHome from "@/components/blanch/home";
import type { Certification, Post, Project, SecondaryProject, Service } from "@/components/blanch/types";
import projectsData from "@/data/projects.json";
import servicesData from "@/data/services.json";
import certificationsData from "@/data/certifications.json";
import secondaryProjects from "@/data/secondary-projects.json";
import postsData from "@/data/posts";

export const metadata: Metadata = {
  alternates: { canonical: "https://blanch.cc" },
};

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

export default function Home() {
  const posts = ([...postsData] as Post[]).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://blanch.cc/#web",
    name: "Blanch.cc",
    url: "https://blanch.cc",
    inLanguage: "es-ES",
    publisher: { "@id": "https://blanch.cc/#nil" },
  };
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://blanch.cc/#nil",
    name: "Nil Blanch",
    url: "https://blanch.cc",
    email: "mailto:nil@blanch.cc",
    jobTitle: "Desarrollador web y de aplicaciones",
    sameAs: ["https://www.linkedin.com/in/nil-blanch/", "https://github.com/SoyNashi", "https://www.reddit.com/user/soyNashi/"],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([website, person]) }} />
      <BlanchHome
        projects={([...projectsData] as Project[]).sort(byOrder)}
        services={([...servicesData] as Service[]).sort(byOrder)}
        certifications={([...certificationsData] as Certification[]).sort(byOrder)}
        secondaryProjects={secondaryProjects as Record<string, SecondaryProject[]>}
        posts={posts}
      />
    </>
  );
}
