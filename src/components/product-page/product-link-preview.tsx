/* eslint-disable @next/next/no-img-element */

// Fully AI generated.
// Drawn by next/og, which only knows inline styles and flexbox.
export function ProductLinkPreview({
  logo,
  photo,
  name,
  price,
  noPrice,
}: {
  logo: string;
  photo: string;
  name: string;
  price: {
    amount: string;
    condition: string;
    percentOff: number | null;
    when: string;
  } | null;
  noPrice: string; // shown when there is no price
}) {
  let nameSize = 42;
  if (name.length <= 55) nameSize = 52;
  if (name.length <= 32) nameSize = 64;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#f5822a",
        color: "#1e1208",
        fontFamily: "Alegreya Sans",
        lineHeight: 1,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -120,
          top: 0,
          width: 620,
          height: 630,
          background: "#fff",
          transform: "skewX(-12deg)",
        }}
      />
      <div
        style={{
          width: 500,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={photo}
          alt=""
          width={360}
          height={500}
          style={{ objectFit: "contain" }}
        />
      </div>
      <div
        style={{
          width: 700,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 60px 48px 84px",
        }}
      >
        <img src={logo} alt="" width={255} height={84} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: nameSize,
              letterSpacing: "-0.02em",
              textWrap: "balance",
            }}
          >
            {name}
          </div>
          {price ? (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginTop: 26,
                  fontSize: 34,
                }}
              >
                {price.percentOff !== null && (
                  <div
                    style={{
                      display: "flex",
                      margin: "0 26px 0 8px",
                      padding: "3px 25px 6px",
                      background: "#d0021b",
                      color: "#fff",
                      fontSize: 50,
                      transform: "skewX(-20deg)",
                    }}
                  >
                    <div style={{ transform: "skewX(20deg)" }}>
                      {`−${Math.round(price.percentOff)}%`}
                    </div>
                  </div>
                )}
                {price.condition}
              </div>
              <div
                style={{
                  fontSize: price.amount.length > 7 ? 136 : 170,
                  letterSpacing: "-0.03em",
                }}
              >
                {price.amount}
              </div>
              <div style={{ marginTop: 14, fontSize: 28 }}>{price.when}</div>
            </div>
          ) : (
            <div style={{ marginTop: 26, fontSize: 34 }}>{noPrice}</div>
          )}
        </div>
      </div>
    </div>
  );
}
