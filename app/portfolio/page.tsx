import PageHero from '@/components/PageHero';
import PortfolioGrid from '@/components/PortfolioGrid';
import CtaBanner from '@/components/CtaBanner';

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Selected work across web, apps, marketing and AI"
        intro="A sample of the 59+ projects we have delivered. Filter by service to see what fits your needs."
      />
      <section className="mx-auto max-w-[1200px] px-4 py-16">
        <PortfolioGrid />
      </section>
      <CtaBanner title="Want results like these?" />
    </>
  );
}
