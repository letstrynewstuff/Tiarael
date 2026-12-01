// export default function StyleCard({ style, href = "#/contact" }) {
//   return (
//     <article className="style">
//       <div className="style__media">
//         <img
//           src={style.image}
//           alt={`${style.name}, bespoke ${style.category.toLowerCase()} style`}
//           style={{ objectPosition: style.position }}
//           loading="lazy"
//           decoding="async"
//         />
//         <span className="style__tag">{style.category}</span>
//       </div>
//       <div className="style__body">
//         <h3 className="style__name">{style.name}</h3>
//         <p className="style__note">{style.note}</p>
//         <a className="style__link" href={href}>
//           Enquire about this style <span aria-hidden="true">→</span>
//         </a>
//       </div>
//     </article>
//   );
// }


// Card layout: photo, name, outlined "Make Enquiry" button.
export default function StyleCard({ style, href = "#/contact" }) {
  return (
    <article className="cat-card">
      <a href={href} className="cat-card__media" aria-label={`${style.name}, enquire`}>
        <img
          src={style.image}
          alt={`${style.name}, bespoke ${style.category.toLowerCase()} style`}
          style={{ objectPosition: style.position }}
          loading="lazy"
          decoding="async"
        />
      </a>
      <h3 className="cat-card__name">{style.name}</h3>
      <a href={href} className="cat-card__btn">
        Make Enquiry
      </a>
    </article>
  );
}