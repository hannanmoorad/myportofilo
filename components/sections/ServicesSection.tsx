import { SectionHeader } from "@/components/Layout";
import { process, services } from "@/utils/profile";

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 py-16">
      <SectionHeader label="Services" title="What I Build" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.title}
            className="rounded-xl bg-[#c1bebe2d] p-4 dark:bg-[#a8a29e12]"
          >
            <h3 className="text-sm font-semibold">{service.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {service.description}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[13px] text-muted-foreground">
        Pricing is quoted per project, typically <span className="text-foreground">PKR 3,000 – 150,000</span> depending on scope.
      </p>
      <div className="mt-10 border-t border-border pt-8">
        <h3 className="font-serif text-lg font-semibold">How I Work</h3>
        <ol className="mt-6 space-y-5">
          {process.map((item, index) => (
            <li key={item.step} className="flex gap-4">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[#c1bebe2d] text-xs font-medium text-muted-foreground dark:bg-[#a8a29e12]">
                {index + 1}
              </span>
              <div>
                <h4 className="text-sm font-medium">{item.step}</h4>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
