import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="section-padding bg-primary text-primary-foreground text-center">
      <div className="max-w-2xl mx-auto">
        <p className="eyebrow text-primary-foreground/75 mb-4">Vrijblijvend contact</p>
        <h2 className="heading-lg mb-6">
          Bespreek uw project met Bouwservice Dennis
        </h2>
        <p className="body-lg text-primary-foreground/75 mb-10">
          Van eerste idee tot uitvoering: wij denken praktisch mee en geven helder advies.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center px-8 h-12 bg-accent text-accent-foreground text-xs font-semibold tracking-[0.14em] uppercase hover:opacity-90 transition-opacity"
        >
          Contact opnemen
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
