import { MapPin, Rocket } from 'lucide-react';
import Image from 'next/image';
import HeroActions from '@/components/HeroActions';
import { HeroGreeting } from '@/components/HeroGreeting';
import { RichText } from '@/components/RichText';
import { RotatingRoleTitle } from '@/components/RotatingRoleTitle';
import { aboutContent } from '@/data/about';
import { heroContent } from '@/data/hero';

const nameParts = heroContent.name.split(' ');
const firstName = nameParts.slice(0, -1).join(' ');
const lastName = nameParts.at(-1) ?? '';

const Hero = () => {
  return (
    <header
      id="page-top"
      className="relative flex min-h-[calc(100dvh-var(--nav-height))] items-center justify-center overflow-hidden bg-background pb-[var(--fab-offset)] [@media(max-height:600px)]:items-start lg:min-h-dvh lg:pb-0"
    >
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[42%] h-[42%] bg-accent/12 rounded-full blur-[80px] md:blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[42%] h-[42%] bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto px-6 py-6 md:py-20 [@media(max-height:600px)]:py-3">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <div className="group relative mb-5 md:mb-10 [@media(max-height:600px)]:mb-2">
            <div className="relative rounded-full border-2 border-accent p-1 bg-background shadow-xl">
              <Image
                src={heroContent.profileImage}
                alt={heroContent.name}
                width={180}
                height={180}
                className="relative z-10 h-28 w-28 rounded-full bg-background object-cover sm:h-32 sm:w-32 md:h-[180px] md:w-[180px] [@media(max-height:600px)]:h-24 [@media(max-height:600px)]:w-24"
                sizes="(max-width: 640px) 112px, (max-width: 768px) 128px, 180px"
                preload
              />
            </div>
            <div className="absolute -bottom-1 -right-1 z-20 flex h-9 w-9 items-center justify-center rounded-full border-2 border-background bg-accent text-accent-foreground shadow-md">
              <Rocket className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>

          <div className="mb-4 flex w-full flex-col items-center gap-2 pb-1 md:mb-8 md:gap-4 md:pb-3 [@media(max-height:600px)]:mb-2">
            <div className="flex w-full max-w-full flex-col items-center gap-2 text-center md:w-fit md:items-start md:gap-3 md:text-left">
              <div className="flex flex-col items-center gap-1 md:items-start">
                <HeroGreeting />
                <h1 className="text-center text-4xl font-display font-extrabold tracking-[-0.035em] leading-[1.05] text-foreground sm:text-6xl md:text-left md:text-7xl lg:text-8xl [@media(max-height:600px)]:text-4xl">
                  <span translate="no">
                    {firstName ? `${firstName} ` : null}
                    <span className="text-accent-ink">{lastName}</span>
                  </span>
                </h1>
              </div>
              <div className="flex w-full flex-col items-center gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                <div className="min-w-0">
                  <RotatingRoleTitle />
                </div>
                <p className="flex shrink-0 items-center justify-center gap-1.5 text-sm font-sans font-medium tracking-wide text-muted-foreground md:justify-start md:text-base">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-accent-ink"
                    aria-hidden="true"
                  />
                  {aboutContent.location}
                </p>
              </div>
            </div>
          </div>

          <RichText
            as="p"
            text={heroContent.tagline}
            className="mb-5 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground md:mb-12 md:text-2xl [@media(max-height:600px)]:mb-3 [@media(max-height:600px)]:text-sm"
          />

          <HeroActions />
        </div>
      </div>
    </header>
  );
};

export default Hero;
