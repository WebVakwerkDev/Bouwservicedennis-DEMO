import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-14 md:py-16 bg-[linear-gradient(135deg,rgba(27,34,41,0.98)_0%,rgba(36,44,52,0.98)_100%)] text-primary-foreground text-center">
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
