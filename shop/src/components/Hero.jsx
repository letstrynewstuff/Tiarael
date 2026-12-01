// import { useEffect, useState } from "react";
// import img1 from "../assets/img1.jpg";
// import img2 from "../assets/img2.jpg";
// import img3 from "../assets/img3.jpg";
// import img4 from "../assets/img4.jpg";
// import img5 from "../assets/img5.jpg";
// import img6 from "../assets/img6.jpg";

// // objectPosition keeps faces and garments in frame when the photo is cropped.
// const SLIDES = [
//   { src: img1, alt: "Beaded white gown on the runway", position: "50% 30%" },
//   { src: img2, alt: "Models walking the TIARAEL runway", position: "50% 45%" },
//   { src: img3, alt: "Red corset jumpsuit with crystal neckline", position: "50% 30%" },
//   { src: img4, alt: "White fringe mini dress", position: "50% 35%" },
//   { src: img5, alt: "Violet satin dress", position: "50% 40%" },
//   { src: img6, alt: "Backstage portrait in sequin detail", position: "50% 35%" },
// ];

// const INTERVAL_MS = 6000;

// function BagIcon() {
//   return (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
//       <path d="M7 8V7a5 5 0 0 1 10 0v1h2.2l.8 13H4l.8-13H7Zm2 0h6V7a3 3 0 0 0-6 0v1Z" />
//     </svg>
//   );
// }

// export default function Hero() {
//   const [active, setActive] = useState(0);

//   useEffect(() => {
//     const id = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
//     return () => clearInterval(id);
//   }, [active]); // restart the timer whenever the slide changes (incl. dot clicks)

//   return (
//     <section id="home" className="hero">
//       <div className="hero__slides" aria-hidden="true">
//         {SLIDES.map((s, i) => (
//           <img
//             key={s.src}
//             src={s.src}
//             alt=""
//             className={`hero__slide${i === active ? " is-active" : ""}`}
//             style={{ objectPosition: s.position }}
//             loading={i === 0 ? "eager" : "lazy"}
//             decoding="async"
//           />
//         ))}
//       </div>
//       <div className="hero__overlay" />

//       <div className="hero__content">
//         <h1 className="hero__title">
//           Tailored to be
//           <br />
//           remembered.
//         </h1>
//         <p className="hero__text">
//           Step into TIARAEL, where sculpted corsetry, hand-finished beading and
//           fearless silhouettes come together. Explore pieces designed to make
//           every entrance count.
//         </p>
//         <a href="#collections" className="btn btn--pink">
//           View Collection <BagIcon />
//         </a>
//       </div>

//       <div className="hero__dots" role="tablist" aria-label="Choose slide">
//         {SLIDES.map((s, i) => (
//           <button
//             key={s.src}
//             type="button"
//             role="tab"
//             aria-selected={i === active}
//             aria-label={`Show image ${i + 1}: ${s.alt}`}
//             className={`hero__dot${i === active ? " is-active" : ""}`}
//             onClick={() => setActive(i)}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";

// objectPosition keeps faces and garments in frame when the photo is cropped.
const SLIDES = [
  { src: img1, alt: "Beaded white gown on the runway", position: "50% 30%" },
  { src: img2, alt: "Models walking the TIARAEL runway", position: "50% 45%" },
  {
    src: img3,
    alt: "Red corset jumpsuit with crystal neckline",
    position: "50% 30%",
  },
  { src: img4, alt: "White fringe mini dress", position: "50% 35%" },
  { src: img5, alt: "Violet satin dress", position: "50% 40%" },
  {
    src: img6,
    alt: "Backstage portrait in sequin detail",
    position: "50% 35%",
  },
];

const INTERVAL_MS = 6000;

function BagIcon() {
  return (
    <svg
      className="float"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7 8V7a5 5 0 0 1 10 0v1h2.2l.8 13H4l.8-13H7Zm2 0h6V7a3 3 0 0 0-6 0v1Z" />
    </svg>
  );
}

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((i) => (i + 1) % SLIDES.length),
      INTERVAL_MS,
    );
    return () => clearInterval(id);
  }, [active]); // restart the timer whenever the slide changes (incl. dot clicks)

  return (
    <section id="home" className="hero">
      <div className="hero__slides" aria-hidden="true">
        {SLIDES.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt=""
            className={`hero__slide kb${i === active ? " is-active" : ""}`}
            style={{ objectPosition: s.position }}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        ))}
      </div>
      <div className="hero__overlay" />

      <div className="hero__content">
        <h1 className="hero__title">
          <span className="rise" style={{ display: "block", "--d": "100ms" }}>
            Tailored to be
          </span>
          <span className="rise" style={{ display: "block", "--d": "300ms" }}>
            remembered.
          </span>
        </h1>
        <p className="hero__text rise" style={{ "--d": "550ms" }}>
          Step into TIARAEL, where sculpted corsetry, hand-finished beading and
          fearless silhouettes come together. Explore pieces designed to make
          every entrance count.
        </p>
        <a
          href="#/shop"
          className="btn btn--pink rise"
          style={{ "--d": "800ms" }}
        >
          View Collection <BagIcon />
        </a>
      </div>

      <div
        className="hero__dots rise"
        style={{ "--d": "1000ms" }}
        role="tablist"
        aria-label="Choose slide"
      >
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Show image ${i + 1}: ${s.alt}`}
            className={`hero__dot${i === active ? " is-active" : ""}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}