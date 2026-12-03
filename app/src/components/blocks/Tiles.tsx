import { Carousel } from '@/components/ui/Carousel';
import { Reveal, RevealGroup } from '@/components/ui/Reveal';
import { RevealLink } from '@/components/ui/RevealLink';
import { SanityImage } from '@/components/ui/SanityImage';
import { Section } from '@/components/ui/Section';
import { wrapClass } from '@/components/ui/Wrap';
import { resolveHref } from '@/lib/links';
import type { BlockProps } from './types';

/**
 * Cards with an illustration and their label. On phones a carousel showing
 * two and a half of them (the gap twice over equals the gutter it bleeds
 * through, so 40% of the track is exactly a 2.5th of the visible row).
 */
export function Tiles({ block, section }: BlockProps<'tiles'>) {
  return (
    // Untitled tiles sit right under the hero; titled ones are a section like any other.
    <Section section={section} padding={block.title ? undefined : 'pt-10 pb-24 md:pt-16 md:pb-32'}>
      <RevealGroup className={wrapClass}>
        {block.title && (
          <div className='mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:gap-x-10'>
            <Reveal as='h2' className='font-display text-h2 text-balance md:col-span-6'>
              {block.title}
            </Reveal>
            {block.intro && (
              <Reveal as='p' className='max-w-[34rem] md:col-span-5 md:col-start-8 md:pt-3'>
                {block.intro}
              </Reveal>
            )}
          </div>
        )}
        <Carousel className='gap-3 md:grid md:grid-cols-3 md:gap-5 lg:grid-cols-5 lg:gap-7'>
          {block.items?.map((tile, i) => (
            <RevealLink
              key={tile._key}
              href={resolveHref(tile) ?? '#'}
              delay={i}
              className='group flex aspect-[4/5] shrink-0 basis-[40%] snap-start flex-col overflow-hidden rounded-2xl bg-surface-alt p-4 transition-colors duration-200 hover:bg-accent md:p-6'
            >
              <div className='protect flex min-h-0 flex-1 items-center justify-center'>
                <SanityImage image={tile.illustration} className='mx-auto h-auto max-h-full w-full max-w-[10rem] object-contain' />
              </div>
              <p className='mt-3 text-center font-display text-[1.05rem] leading-tight text-balance underline-offset-[6px] group-hover:underline md:mt-4 md:text-[1.2rem]'>
                {tile.label}
              </p>
            </RevealLink>
          ))}
        </Carousel>
      </RevealGroup>
    </Section>
  );
}
