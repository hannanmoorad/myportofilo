import Link from "next/link";
import { SectionHeader } from "@/components/Layout";
import { Badge } from "@/components/Badge";
import { skills } from "@/utils/profile";
import { projects } from "@/utils/projects";
import { siteConfig } from "@/utils/site";

export function AboutSection() {
  const project = projects[0];

  return (
    <section className="py-12">
      <SectionHeader label="About" title="About Me" />
      <div className="space-y-4 text-[14.5px] leading-[1.9] text-muted-foreground">
        <p>
          I&apos;m {siteConfig.name}, a 16-year-old self-taught web developer based in {siteConfig.location} and the founder of HM/DEV. I started with HTML, CSS, and JavaScript, then learned React, Next.js, TypeScript, Python, and backend work by shipping real projects instead of following tutorials.
        </p>
        <p>
          I build websites, online stores, and web apps for small businesses, startups, and personal brands — and I build my own products too, like iCafe Manager for gaming zones. Recent work includes{" "}
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            {project.title}
          </a>
          , Sanayah Travels, ZZ Accessories, homiely.pk, LinguaLearn, and Orion.
        </p>
        <p>
          I previously ran Pixorhost.com and a portfolio of SMM panels; that chapter is now closed, and my focus is HM/DEV and my own products. I care about transparent pricing, direct communication, and support after launch — you talk to me, not a support queue.{" "}
          <Link
            href="/#contact"
            className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            Let&apos;s talk
          </Link>
          .
        </p>
      </div>
      <div className="mt-10 border-t border-border pt-8 sm:mt-12 sm:pt-10">
        <h3 className="font-serif text-lg font-semibold">Tech Stack</h3>
        <dl className="mt-6 space-y-6 text-sm">
          {skills.map((skill) => (
            <div key={skill.category}>
              <dt className="text-xs font-medium">{skill.category}</dt>
              <dd className="mt-2.5 flex flex-wrap gap-2">
                {skill.tools.map((tool) => (
                  <Badge key={tool}>{tool}</Badge>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
