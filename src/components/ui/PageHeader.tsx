import { Container } from "@/components/ui/Container";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { Eyebrow } from "@/components/ui/SectionHeading";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  backgroundImage = "/images/hero/hero-solar-field.png",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  backgroundImage?: string;
}) {
  return (
    <header data-theme-keep-night className="relative isolate min-h-screen flex flex-col justify-center overflow-hidden bg-brand-black text-white pt-32 pb-16 lg:pb-24">
      {/* Cinematic Local Video Background (poster = per-page fallback image) */}
      <VideoBackground poster={backgroundImage} />

      <Container className="relative z-10 max-w-[90rem]">
        {eyebrow && <Eyebrow className="mb-6">{eyebrow}</Eyebrow>}

        <h1 className="site-hero-title max-w-5xl [text-shadow:0_2px_30px_rgba(5,8,12,0.65)]">
          {title}
        </h1>

        {description && (
          <p className="site-hero-copy max-w-2xl [text-shadow:0_1px_16px_rgba(5,8,12,0.75)]">
            {description}
          </p>
        )}

        {children && <div className="mt-10">{children}</div>}
      </Container>

      {/* Subtle bottom accent hairline */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </header>
  );
}
