import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type Props = {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  light?: boolean;
  align?: "left" | "split";
  className?: string;
};

export function SectionHeading({ index, eyebrow, title, intro, light, align = "left", className }: Props) {
  return (
    <Reveal className={cn(align === "split" ? "grid gap-6 md:grid-cols-12 md:items-end" : "max-w-3xl", className)}>
      <div className={align === "split" ? "md:col-span-7" : ""}>
        <p className={cn("eyebrow", light && "eyebrow-light")}>
          {index && <span className="font-serif text-sm normal-case tracking-normal opacity-80">{index}</span>}
          {eyebrow}
        </p>
        <h2 className={cn("mt-5 font-serif text-title font-semibold", light ? "text-white" : "text-royal")}>{title}</h2>
      </div>
      {intro && (
        <div className={cn(align === "split" ? "md:col-span-5" : "mt-6", "text-lg leading-relaxed", light ? "text-white/75" : "text-stone-700")}>
          {intro}
        </div>
      )}
    </Reveal>
  );
}
