import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";
import CTASection from "@/components/CTASection";

const projects = [
  { image: project1, title: "Badkamer renovatie", category: "Renovatie" },
  { image: project2, title: "Keuken uitbouw", category: "Verbouwing" },
  { image: project3, title: "Aanbouw woning", category: "Nieuwbouw" },
  { image: project4, title: "Maatwerk timmerwerk", category: "Timmerwerk" },
  { image: project5, title: "Woonkamer renovatie", category: "Renovatie" },
  { image: project6, title: "Dakrenovatie", category: "Onderhoud" },
];

const Projecten = () => {
  return (
    <main className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-muted-foreground text-sm font-body font-medium tracking-widest uppercase mb-4">
              Projecten
            </p>
            <h1 className="heading-xl text-foreground mb-6">
              Ons werk spreekt voor zich
            </h1>
            <p className="body-lg text-muted-foreground">
              Een selectie van onze gerealiseerde projecten. Van kleine renovaties tot complete verbouwingen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.title} className="group overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width={800}
                    height={600}
                  />
                </div>
                <div className="pt-4 pb-6">
                  <p className="text-xs font-body font-medium tracking-widest uppercase text-muted-foreground mb-1">
                    {project.category}
                  </p>
                  <h3 className="heading-md text-foreground">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </main>
  );
};

export default Projecten;
