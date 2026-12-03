'use client';

import { useTransform, motion, useScroll, type MotionValue } from 'framer-motion';
import { useRef, forwardRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { OptimizedImage } from '@/components/shared/OptimizedImage';
import { cn } from '@/lib/utils';

export interface ProjectData {
  title: string;
  description?: string;
  paragraphs?: string[];
  number?: string | number;
  link?: string;
  linkText?: string;
  url?: string;
  image?: string;
  color?: string;
  textColor?: string;
}

export interface CardProps {
  i: number;
  title: string;
  description?: string;
  paragraphs?: string[];
  number?: string | number;
  url?: string;
  image?: string;
  link?: string;
  linkText?: string;
  color?: string;
  textColor?: string;
  cardClassName?: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  totalCards?: number;
}

export const Card = ({
  i,
  title,
  description,
  paragraphs,
  number,
  url,
  image,
  link = '#',
  linkText = 'See more',
  color = '#FFFFFF',
  textColor,
  cardClassName,
  progress,
  range,
  targetScale,
  totalCards = 3,
}: CardProps) => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  const imageUrl = url || image || link || '';
  const paragraphList =
    paragraphs && paragraphs.length > 0
      ? paragraphs
      : description
        ? [description]
        : [];

  const isDark =
    textColor === '#F5F2EB' ||
    textColor === '#FFFFFF' ||
    color === '#231F20' ||
    color === '#000000' ||
    color === '#111827' ||
    color === '#13006c';

  const effectiveTextColor = textColor || (isDark ? '#F5F2EB' : '#231F20');
  const subtextColor = isDark
    ? 'rgba(245, 242, 235, 0.75)'
    : 'rgba(26, 26, 26, 0.75)';
  const borderColor = isDark
    ? 'rgba(255, 255, 255, 0.12)'
    : 'rgba(26, 26, 26, 0.08)';

  return (
    <div
      ref={container}
      className="h-[88svh] sm:h-[92svh] md:h-screen flex items-start md:items-center justify-center sticky top-0 pt-[88px] sm:pt-[96px] md:pt-0 pb-6 md:pb-0 px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 pointer-events-none"
    >
      <motion.div
        style={
          {
            backgroundColor: color,
            color: effectiveTextColor,
            borderColor: borderColor,
            scale,
            top: `calc(var(--stack-base, 0px) + ${i} * var(--stack-step, 12px))`,
          } as CSSProperties
        }
        className={cn(
          'pointer-events-auto flex flex-col md:flex-row relative w-full max-w-[1380px] 2xl:max-w-[1500px] rounded-2xl md:rounded-3xl p-5 sm:p-7 md:p-12 lg:p-14 origin-top shadow-[0_12px_32px_rgba(0,0,0,0.10)] md:shadow-[0_25px_60px_rgba(0,0,0,0.14)] border isolate will-change-transform transform-gpu [backface-visibility:hidden] md:[--stack-base:-2vh] md:[--stack-step:24px]',
          'h-auto md:h-[540px] lg:h-[580px] gap-4 sm:gap-6 md:gap-12 lg:gap-16 items-stretch justify-between overflow-hidden',
          cardClassName
        )}
      >
        {/* Left Content Column */}
        <div className="flex flex-col justify-between w-full md:w-[48%] lg:w-[45%] md:h-full z-10">
          <div>
            {number && (
              <span
                aria-hidden="true"
                className="font-serif italic text-3xl sm:text-5xl md:text-6xl lg:text-7xl block mb-1.5 sm:mb-2 font-normal opacity-25 select-none tracking-tight"
                style={{ color: effectiveTextColor }}
              >
                {number}
              </span>
            )}
            <h3
              className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-medium leading-[1.12] tracking-tight mb-2.5 sm:mb-4"
              style={{ color: effectiveTextColor }}
            >
              {title}
            </h3>
            <div className="space-y-2.5 sm:space-y-3.5 mt-1.5 sm:mt-2">
              {paragraphList.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed font-sans"
                  style={{ color: subtextColor }}
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="pt-3 sm:pt-5 md:pt-6 mt-auto">
            {link.startsWith('/') ? (
              <Link
                to={link}
                className="inline-flex items-center gap-2 text-sm sm:text-base lg:text-lg font-medium group transition-colors duration-200 underline underline-offset-4 cursor-pointer"
                style={{ color: effectiveTextColor }}
              >
                <span>{linkText}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1.5 transition-transform" />
              </Link>
            ) : (
              <a
                href={link}
                className="inline-flex items-center gap-2 text-sm sm:text-base lg:text-lg font-medium group transition-colors duration-200 underline underline-offset-4 cursor-pointer"
                style={{ color: effectiveTextColor }}
              >
                <span>{linkText}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1.5 transition-transform" />
              </a>
            )}
          </div>
        </div>

        {/* Right Media Column */}
        <div className="relative w-full md:w-[52%] lg:w-[55%] h-[170px] sm:h-[240px] md:h-full rounded-xl md:rounded-2xl overflow-hidden shrink-0 border border-black/5 dark:border-white/10 shadow-inner">
          <motion.div
            className="w-full h-full relative will-change-transform transform-gpu"
            style={{ scale: imageScale }}
          >
            <OptimizedImage
              src={imageUrl}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: isDark
                  ? 'linear-gradient(to top, rgba(26,26,26,0.35) 0%, transparent 60%)'
                  : 'linear-gradient(to top, rgba(0,0,0,0.12) 0%, transparent 50%)',
              }}
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export interface ComponentRootProps {
  projects: ProjectData[];
  title?: string;
  subtitle?: string;
  withLenis?: boolean;
  className?: string;
  cardClassName?: string;
  headerClassName?: string;
  showDemoHero?: boolean;
  showDemoFooter?: boolean;
}

export const StackingCards = forwardRef<HTMLDivElement, ComponentRootProps>(
  (
    {
      projects,
      title,
      subtitle,
      withLenis = false,
      className = '',
      cardClassName,
      headerClassName = '',
      showDemoHero = false,
      showDemoFooter = false,
    },
    _ref
  ) => {
    const container = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
      target: container,
      offset: ['start start', 'end end'],
    });

    const content = (
      <div ref={container} className={cn('w-full relative', className)}>
        {showDemoHero && (
          <section className="text-white h-[70vh] w-full bg-slate-950 grid place-content-center relative overflow-hidden">
            <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
            <h1 className="2xl:text-7xl text-5xl px-8 font-semibold text-center tracking-tight leading-[120%] relative z-10">
              Stacking Cards Using <br /> Motion. Scroll down! 👇
            </h1>
          </section>
        )}

        {title && (
          <div
            className={cn(
              'container-editorial mx-auto pt-24 md:pt-32 pb-8',
              headerClassName
            )}
          >
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif text-ink mb-6 leading-[1.1]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xl md:text-2xl text-ink-light max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}

        <div className="w-full relative">
          {projects.map((project, i) => {
            const targetScale = 1 - (projects.length - i) * 0.05;
            const step = 1 / projects.length;
            const rangeStart = i * step * 0.75;
            return (
              <Card
                key={`stack_card_${i}`}
                i={i}
                url={project.url || project.image || project.link}
                image={project.image}
                link={project.link || '#'}
                linkText={project.linkText || 'See more'}
                title={project.title}
                color={project.color || '#FFFFFF'}
                textColor={project.textColor}
                number={project.number}
                description={project.description}
                paragraphs={project.paragraphs}
                cardClassName={cardClassName}
                progress={scrollYProgress}
                range={[rangeStart, 1]}
                targetScale={targetScale}
                totalCards={projects.length}
              />
            );
          })}
        </div>

        {showDemoFooter && (
          <footer className="group bg-slate-950 text-white">
            <h1 className="text-[16vw] translate-y-20 leading-[100%] uppercase font-semibold text-center bg-gradient-to-r from-gray-400 to-gray-800 bg-clip-text text-transparent transition-all ease-linear">
              ui-layout
            </h1>
            <div className="bg-black h-40 relative z-10 grid place-content-center text-2xl rounded-tr-full rounded-tl-full"></div>
          </footer>
        )}
      </div>
    );

    if (withLenis) {
      return <ReactLenis root>{content}</ReactLenis>;
    }

    return content;
  }
);

StackingCards.displayName = 'StackingCards';

export const Component = StackingCards;

export default StackingCards;
