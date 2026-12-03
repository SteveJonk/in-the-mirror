import { Reveal } from '@/components/ui/Reveal';
import { SanityImage } from '@/components/ui/SanityImage';
import { Section } from '@/components/ui/Section';
import type { BlockProps } from './types';

export function FeatureImage({ block, section }: BlockProps<'featureImage'>) {
  return (
    <Section section={section}>
      <Reveal as='figure' variant='fade' className='protect mx-auto max-w-[880px] px-6 md:px-12'>
        {/* Portrait images are capped at most of the screen's height, so they stay in view whole. */}
        <SanityImage
          image={block.image}
          sizes='(min-width: 880px) 784px, 100vw'
          className='mx-auto h-auto max-h-[70svh] w-auto max-w-full'
        />
      </Reveal>
    </Section>
  );
}
