import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "../data/content";

const IMAGES = [
  "/images/hero/modern-wood-trim-sofa.jpg",
  "/images/hero/channel-tufted-bed.jpg",
  "/images/hero/oval-dining-set.jpg",
];

interface HeroProps {
  slide: number;
  setSlide: (i: number) => void;
}

export default function Hero({ slide, setSlide }: HeroProps) {
  const data = HERO_SLIDES[slide];
  const cta = (
    <>
      {data.cta} <ChevronRight size={15} />
    </>
  );

  return (
    <section className="hero" id="top">
      <img className="hero-media" src={IMAGES[slide % IMAGES.length]} alt="" />
      <div className="hero-inner">
        <div>
          <span className="hero-eyebrow">{data.eyebrow}</span>
          <h1>{data.title}</h1>
          <p>{data.sub}</p>
          <div className="hero-actions">
            {data.href ? (
              <a href={data.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {cta}
              </a>
            ) : (
              <Link to="/shop" className="btn btn-primary">
                {cta}
              </Link>
            )}
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => document.getElementById("story")?.scrollIntoView({ behavior: "smooth" })}
            >
              Our Story
            </button>
          </div>
          <div className="hero-dots">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                className={i === slide ? "active" : ""}
                onClick={() => setSlide(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}