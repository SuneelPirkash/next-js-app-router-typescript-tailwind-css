import PageHero from '@/components/PageHero';
import FaqAccordion from '@/components/FaqAccordion';
import CtaBanner from '@/components/CtaBanner';
import { faqs } from '@/lib/content';

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Answers to common questions"
        intro="How we work, how we communicate, how we protect your project and how engagements are priced."
      />
      <section className="mx-auto max-w-3xl px-4 py-16">
        <FaqAccordion items={faqs} />
      </section>
      <CtaBanner title="Still have a question?" />
    </>
  );
}
