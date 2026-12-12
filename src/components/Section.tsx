import { Reveal } from "./Reveal";
import { cn } from "@/lib/cn";

export function Section({
  id,
  kicker,
  title,
  children,
  className,
  kickerClassName,
  hideKicker = false,
  hideTitle = false,
}: {
  id: string;
  kicker?: string;
  title?: string;
  children: React.ReactNode;
  tone?: "ivory" | "cream";
  className?: string;
  kickerClassName?: string;
  hideKicker?: boolean;
  hideTitle?: boolean;
  hideDivider?: boolean;
}) {
  const showHeader = (!hideKicker && !!kicker) || (!hideTitle && !!title);

  return (
    <section id={id} aria-labelledby={!hideTitle && title ? `${id}-title` : undefined} className={cn("px-10 py-10 md:py-12", className)}>
      <div className="mx-auto max-w-lg">
        {showHeader && (
          <Reveal className="text-center">
            {!hideKicker && kicker && <p className={cn("font-body text-sm text-gold-deep", kickerClassName)}>{kicker}</p>}
            {!hideTitle && title && (
              <h2 id={`${id}-title`} className="mt-3 font-display text-4xl leading-[1.5] text-ink md:text-5xl">
                {title}
              </h2>
            )}
          </Reveal>
        )}
        <div className={showHeader ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}
