export default function BrandStory() {
  return (
    <section className="story" id="story">
      <div className="story-inner">
        <div>
          <span className="eyebrow">Our Promise</span>
          <h2>
            Sri Lanka's home for
            <br />
            furniture built to last.
          </h2>
          <p style={{ fontSize: 14.5, opacity: 0.85, maxWidth: 340 }}>
            We work only in solid teak and mahogany, built in our own workshop, so every
            piece that reaches you is honestly made and built for everyday life.
          </p>
        </div>
        <div className="story-stat">
          <span className="num mono">500+</span>
          <span className="lbl">Pieces Handcrafted</span>
        </div>
        <div className="story-stat">
          <span className="num mono">8k+</span>
          <span className="lbl">Orders Delivered Islandwide</span>
        </div>
      </div>
    </section>
  );
}
