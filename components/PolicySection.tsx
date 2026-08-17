import type { LucideIcon } from "lucide-react";

export default function PolicySection({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon?: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-12 scroll-mt-24">
      <div className="mb-4 flex items-center gap-3 border-b border-border pb-3">
        {Icon && <Icon className="h-5 w-5 text-accent" />}
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
      <div className="space-y-4 text-base leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}
