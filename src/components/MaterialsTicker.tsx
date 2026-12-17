import { MATERIALS } from "../data/categories";

export default function MaterialsTicker() {
  return (
    <div className="ticker">
      <div className="ticker-track">
        {[...Array(6)].flatMap((_, loop) =>
          MATERIALS.map((word, i) => (
            <span key={`${loop}-${i}`}>{word}</span>
          ))
        )}
      </div>
    </div>
  );
}