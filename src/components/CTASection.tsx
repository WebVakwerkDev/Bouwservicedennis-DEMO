import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="section-padding bg-primary text-primary-foreground text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="heading-lg mb-6">
          Heeft u een bouwvraag?
        </h2>
        <p className="body-lg text-primary-foreground/70 mb-10">
          Neem vrijblijvend contact met ons op. We bespreken graag de mogelijkheden voor uw project.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center px-8 py-4 bg-accent text-accent-foreground font-body font-medium text-sm tracking-wide hover:opacity-90 transition-opacity"
        >
          Contact opnemen
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
