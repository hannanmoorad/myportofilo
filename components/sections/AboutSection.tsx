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
          I&apos;m {siteConfig.name}, a self-taught web developer based in {siteConfig.location} and the founder of HM/DEV. I learned HTML, CSS, and JavaScript by building real projects instead of following tutorials, then moved into React, Node, and backend integrations.
        </p>
        <p>
          I build websites for small businesses, startups, and personal brands. My recent client project,{" "}
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            {project.title}
          </a>
          , is a licensed travel agency site built to turn visitors into inquiries.
        </p>
        <p>
          I care about transparent pricing, direct communication, and support after launch. You talk to me, not a support queue.{" "}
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
