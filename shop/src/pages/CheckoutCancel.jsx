const css = `
.co{max-width:1100px;margin:0 auto;padding:48px 20px 96px}
.co__title{margin:0 0 40px;text-align:center;font-family:var(--font-serif);font-weight:400;
  font-size:clamp(34px,9vw,56px);color:#1d2150}
.co__done{text-align:center}
.co__done p{color:#6f6a66;font-size:18px;margin:0 auto 20px;max-width:520px}
.co__done a{display:inline-block;margin:6px}
`;

export default function CheckoutCancel() {
  return (
    <section className="co">
      <style>{css}</style>
      <h1 className="co__title">Payment cancelled</h1>
      <div className="co__done">
        <p>
          No charge was made. Your bag is still saved if you would like to try
          again.
        </p>
        <a href="#/checkout" className="btn btn--pink">
          Back to checkout
        </a>
        <a href="#/shop" className="btn btn--pink">
          Continue shopping
        </a>
      </div>
    </section>
  );
}
