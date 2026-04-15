import teamBouw from "@/assets/team-bouw.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ZoBouwtDennis = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-[linear-gradient(135deg,rgba(27,34,41,0.97)_0%,rgba(36,44,52,0.97)_100%)] text-primary-foreground">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className={isVisible ? "animate-fade-in-left" : "opacity-0"}>
            <p className="eyebrow text-accent mb-4">Onze aanpak</p>
            <h2 className="heading-lg text-primary-foreground mb-6">
              Zo bouwt Dennis
            </h2>
            <p className="body-lg text-primary-foreground/80 mb-6">
              Verbouwen, aanbouwen, nieuwbouw. Je kunt het zo gek maken als je zelf wil. We kunnen eigenlijk overal mee helpen en mee denken.
            </p>
            <p className="body-md text-primary-foreground/70">
              Hoe wij te werk gaan: we komen bij je langs voor een eerste gesprek en meten dan alles meteen op. Je ontvangt daarna een offerte met de kosten en een uitleg hiervan. Je beslist daarna of dit bij jullie past. Mogen wij het maken, dan sturen we de laatste afspraken via de mail en kiezen we een startdatum.
            </p>
          </div>

          <div
            className={`aspect-[16/10] overflow-hidden shadow-2xl ${
              isVisible ? "animate-fade-in-right" : "opacity-0"
            }`}
            style={{ animationDelay: "0.15s" }}
          >
            <img
              src={teamBouw}
              alt="Team aan het werk met blauwdruk op tafel"
              className="w-full h-full object-cover"
              loading="lazy"
              width={1024}
              height={512}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ZoBouwtDennis;
