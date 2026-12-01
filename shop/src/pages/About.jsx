import { useState } from "react";
// Save the founder photo as src/assets/about.jpg (or change this path).
import aboutImg from "../assets/img3.jpg";

const BRAND = [
  "Tiarael is a fashion brand built on the desire to celebrate life’s special moments with women through fashion.",
  "Through thoughtfully crafted pieces, we aim to be part of the moments that matter, creating garments that allow women to express themselves, embrace their beauty, and celebrate life’s special occasions with confidence and elegance.",
  "At Tiarael, we believe fashion is more than what we wear; it is an expression of who we are. Every woman has a story worth celebrating, and we want our designs to be part of the moments that make those stories special.",
  "Life brings its share of challenges, making the moments we have to celebrate all the more meaningful. We believe it takes strength not only to navigate life’s challenges but also to embrace joy, celebrate milestones, and honour how far we have come.",
  "Our tagline, “Clothed with Strength,” reflects this belief. It is a reminder that clothing can be more than an expression of beauty; it can be a source of confidence and a reflection of the strength within every woman. Through Tiarael, we want women to feel beautiful, confident, and comfortable in their own skin as they celebrate the moments that matter to them.",
];

const FOUNDER = [
  "Tomiwa Adewale is a Nigerian fashion designer based in the United Kingdom and the founder and lead creator of Tiarael Fashion.",
  "My journey into fashion began in 2020, as an undergraduate student. Honestly, my love for fashion started long before then, even though I never imagined I would fully commit to it. Then, on a random afternoon, I took a step into a journey that would go on to change my life. After dedicating myself to learning and understanding garment construction and design, I officially launched my business in 2023.",
  "Through my brand, @tiaraelfashion, I explore contemporary femininity, elegant occasionwear and silhouettes that celebrate the women who wear them.",
  "Behind every design is a mind that imagines it, hands that stitch it to life, and a story that gives it meaning.",
  "I have always been drawn to the idea that clothing can become part of a woman’s story. Life comes with its share of challenges, and sometimes, choosing to celebrate a milestone, embrace a new beginning or simply show up for a moment that matters is an act of strength in itself. I want my designs to be part of those moments, creating pieces that allow women to feel beautiful, confident and comfortable as they celebrate themselves and the lives they are building.",
  "Of course, I love making beautiful women feel even more beautiful. 🤍 But beyond the beauty of a piece, I want every woman who wears my designs to feel that she has every reason to embrace her moment, honour her journey and celebrate how far she has come.",
  "At the heart of Tiarael is a simple but important message: Clothed with Strength.",
  "I believe clothing is more than what we wear; it is an expression of who we are and how we show up in the world. Through Tiarael, I hope to create more than garments. I hope to be part of the stories, milestones and celebrations that make life meaningful.",
  "As I continue to grow as a designer, I look forward to exploring new ideas, refining my craft and sharing more of my creative journey with you.",
];

const css = `
.about{background:var(--cream);padding:72px 20px 96px;min-height:calc(100svh - var(--nav-h))}
.about__inner{max-width:1280px;margin:0 auto;display:grid;gap:32px}
.about__photo{border-radius:24px;overflow:hidden;background:#b8aea2}
.about__photo img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 25%}
.about__title{margin:0 0 24px;font-family:var(--font-serif);font-weight:500;font-size:clamp(40px,11vw,56px);line-height:1.15}
.about__sub{margin:32px 0 16px;font-family:var(--font-serif);font-weight:500;font-size:clamp(28px,7vw,36px)}
.about p{margin:0 0 18px;font-size:18px;line-height:1.7;color:#6f6a66}
.about p.about__sign{color:var(--ink)}
.about__more{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s ease}
.about__more>div{overflow:hidden}
.about__more.is-open{grid-template-rows:1fr}
.about__btn{margin-top:12px;padding:18px 36px;border:1.5px solid var(--ink);background:transparent;color:var(--ink);font-size:18px;font-weight:500;cursor:pointer;transition:background .2s,color .2s}
.about__btn:hover{background:var(--ink);color:#fff}
@media (min-width:900px){
  .about{padding:112px 40px}
  .about__inner{grid-template-columns:5fr 6fr;gap:72px;align-items:start}
  .about__photo{position:sticky;top:calc(var(--nav-h) + 24px)}
}
@media (prefers-reduced-motion:reduce){.about__more{transition:none}}
`;

export default function About() {
  const [more, setMore] = useState(false);

  return (
    <section className="about">
      <style>{css}</style>
      <div className="about__inner">
        <div className="about__photo">
          <img src={aboutImg} alt="Tomiwa Adewale, founder of Tiarael" />
        </div>

        <div>
          <h1 className="about__title">About Tiarael</h1>
          {BRAND.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <div
            id="about-founder"
            className={`about__more${more ? " is-open" : ""}`}
            aria-hidden={!more}
          >
            <div>
              <h2 className="about__sub">Meet the founder</h2>
              {FOUNDER.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="about__sign">
                <strong>Tomiwa Adewale</strong>
                <br />
                Founder &amp; Fashion Designer, Tiarael Fashion
              </p>
            </div>
          </div>

          <button
            type="button"
            className="about__btn"
            aria-expanded={more}
            aria-controls="about-founder"
            onClick={() => setMore((v) => !v)}
          >
            {more ? "Read Less" : "Read More"}
          </button>
        </div>
      </div>
    </section>
  );
}
