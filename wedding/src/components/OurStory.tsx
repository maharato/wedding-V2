import { wedding } from "@/config/wedding";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function OurStory() {
  return (
    <Section id="story" kicker="قصتنا" title={wedding.texts.storyTitle}>
      <div className="mx-auto max-w-xl space-y-6 text-center font-quran text-xl leading-[2.3] text-ink md:text-2xl">
        {wedding.texts.story.map((p, i) => (
          <Reveal key={i} delay={i * 0.15}><p>{p}</p></Reveal>
        ))}
      </div>
    </Section>
  );
}
