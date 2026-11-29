// A dimensioned elevation of a client's website (desktop and phone). Each scope
// module plots in when it is switched on; the base sheet plots once on load.

export const SCOPE_MODULES = [
  { id: "website", n: 1, name: "Business website", desc: "Pages, enquiry form, WhatsApp", service: "Business website" },
  { id: "store", n: 2, name: "Online store", desc: "Catalogue, cart, payments, orders", service: "E-commerce website" },
  { id: "software", n: 3, name: "Custom software", desc: "Bookings, dashboards, portals", service: "Custom software development" },
  { id: "redesign", n: 4, name: "Redesign of a current site", desc: "Structure, speed, mobile layout", service: "Website redesign" },
];

function cloud(x, y, w, h, r = 6) {
  const nx = Math.max(2, Math.round(w / (2 * r)));
  const ny = Math.max(1, Math.round(h / (2 * r)));
  const sx = w / nx;
  const sy = h / ny;
  let d = `M${x} ${y}`;
  for (let i = 0; i < nx; i += 1) d += ` a${sx / 2} ${sx / 2} 0 0 1 ${sx} 0`;
  for (let i = 0; i < ny; i += 1) d += ` a${sy / 2} ${sy / 2} 0 0 1 0 ${sy}`;
  for (let i = 0; i < nx; i += 1) d += ` a${sx / 2} ${sx / 2} 0 0 1 ${-sx} 0`;
  for (let i = 0; i < ny; i += 1) d += ` a${sy / 2} ${sy / 2} 0 0 1 0 ${-sy}`;
  return `${d}Z`;
}

const P = { pathLength: 1 };
const s = (i) => ({ "--i": i });

function Balloon({ x, y, n, lx, ly }) {
  return (
    <g className="balloon-g">
      <line className="ln ln-thin" x1={lx} y1={ly} x2={x} y2={y - 11} {...P} style={s(6)} />
      <circle className="fill-paper" cx={x} cy={y} r="11" />
      <circle className="ln" cx={x} cy={y} r="11" {...P} style={s(7)} />
      <text className="txt txt-c" x={x} y={y + 0.5}>{n}</text>
    </g>
  );
}

function Xbox({ x, y, w, h, i = 0 }) {
  return (
    <>
      <rect className="ln" x={x} y={y} width={w} height={h} {...P} style={s(i)} />
      <path className="ln ln-con" d={`M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}`} {...P} style={s(i + 1)} />
    </>
  );
}

export default function ScopeDrawing({ modules = ["website"], focus = null, label = "Your project", className = "" }) {
  const on = (id) => modules.includes(id);
  const cls = (id) => `dwg-mod${on(id) ? " is-on" : ""}${focus === id ? " is-focus" : ""}`;
  const count = modules.length;

  return (
    <figure className={`drawing ${className}`} data-focus={focus || undefined} style={{ margin: 0 }}>
      <svg className="dwg" viewBox="0 0 560 372" role="img" aria-label={`Drawing of ${label.toLowerCase()}: ${count ? SCOPE_MODULES.filter((m) => on(m.id)).map((m) => m.name.toLowerCase()).join(", ") : "no items ticked yet"}, shown on a desktop and a phone screen.`}>
        <g className="dwg-base">
          {/* dimensions */}
          <path className="ln ln-red" d="M24 14v20M416 14v20M24 22H416" {...P} style={s(0)} />
          <path className="ln ln-red" d="M20 26l8-8M412 26l8-8" {...P} style={s(1)} />
          <rect className="fill-paper" x="200" y="15" width="40" height="14" />
          <text className="txt txt-red txt-c" x="220" y="22.5">1440</text>
          <path className="ln ln-red" d="M2 40h18M2 308h18M10 40V308" {...P} style={s(1)} />
          <path className="ln ln-red" d="M6 44l8-8M6 312l8-8" {...P} style={s(2)} />
          <rect className="fill-paper" x="3" y="155" width="14" height="36" />
          <text className="txt txt-red txt-c" x="10" y="173" transform="rotate(-90 10 173)">900</text>
          <path className="ln ln-red" d="M448 304v18M540 304v18M448 316H540" {...P} style={s(2)} />
          <path className="ln ln-red" d="M444 320l8-8M536 320l8-8" {...P} style={s(3)} />
          <rect className="fill-paper" x="480" y="309" width="28" height="14" />
          <text className="txt txt-red txt-c" x="494" y="316.5">390</text>

          {/* desktop elevation */}
          <rect className="ln ln-mid" x="24" y="40" width="392" height="268" {...P} style={s(2)} />
          <line className="ln" x1="24" y1="62" x2="416" y2="62" {...P} style={s(3)} />
          <rect className="ln ln-thin" x="150" y="47" width="140" height="9" {...P} style={s(4)} />
          <rect className="fill-ink" x="40" y="72" width="34" height="10" />
          <path className="ln" d="M232 77h20M262 77h20M292 77h20M322 77h20" {...P} style={s(5)} />
          <line className="ln ln-bold" x1="40" y1="102" x2="214" y2="102" {...P} style={s(6)} />
          <line className="ln ln-bold" x1="40" y1="118" x2="168" y2="118" {...P} style={s(7)} />
          <path className="ln" d="M40 136h160M40 145h142" {...P} style={s(8)} />
          <rect className="ln" x="40" y="156" width="64" height="16" {...P} style={s(9)} />
          <Xbox x={262} y={88} w={140} h={86} i={9} />
          <line className="ln ln-con" x1="24" y1="190" x2="416" y2="190" {...P} style={s(10)} />

          {/* phone elevation */}
          <rect className="ln ln-mid" x="448" y="80" width="92" height="220" rx="12" {...P} style={s(4)} />
          <line className="ln" x1="482" y1="90" x2="506" y2="90" {...P} style={s(5)} />
          <line className="ln" x1="460" y1="108" x2="524" y2="108" strokeWidth="6" style={{ ...s(6), strokeLinecap: "butt" }} {...P} />
          <path className="ln" d="M460 122h68M460 130h52" {...P} style={s(7)} />
          <rect className="ln" x="460" y="138" width="34" height="11" {...P} style={s(8)} />
          <Xbox x={460} y={156} w={68} h={32} i={9} />
        </g>

        {/* placeholders shown where no module is drawn */}
        <g className={`dwg-ph${on("website") ? " is-off" : ""}`}>
          <path className="ln ln-con" d="M40 210h90M40 222h104M40 234h70M40 246h96M40 258h60" />
        </g>
        <g className={`dwg-ph${on("store") ? " is-off" : ""}`}>
          <path className="ln ln-con" d="M166 210h96M166 222h80M166 234h104M166 246h70M166 258h88" />
        </g>
        <g className={`dwg-ph${on("software") ? " is-off" : ""}`}>
          <path className="ln ln-con" d="M292 210h84M292 222h104M292 234h66M292 246h96M292 258h74" />
        </g>

        {/* 1 · business website: enquiry form, WhatsApp button */}
        <g className={cls("website")}>
          <line className="ln ln-thin" x1="40" y1="206" x2="82" y2="206" {...P} style={s(0)} />
          <rect className="ln" x="40" y="214" width="110" height="12" {...P} style={s(1)} />
          <rect className="ln" x="40" y="232" width="110" height="12" {...P} style={s(2)} />
          <rect className="ln" x="40" y="250" width="110" height="24" {...P} style={s(3)} />
          <rect className="ln ln-mid" x="40" y="282" width="46" height="12" {...P} style={s(4)} />
          <path className="ln ln-mid" d="M381 280h30v16h-20l-6 6v-6h-4z" {...P} style={s(4)} />
          <path className="ln ln-thin" d="M386 286h20M386 291h13" {...P} style={s(5)} />
          <rect className="ln" x="460" y="196" width="68" height="8" {...P} style={s(2)} />
          <rect className="ln" x="460" y="208" width="68" height="8" {...P} style={s(3)} />
          <rect className="ln ln-mid" x="460" y="220" width="30" height="8" {...P} style={s(4)} />
          <path className="ln" d="M512 282h20v11h-13l-4 4v-4h-3z" {...P} style={s(5)} />
          <Balloon x={95} y={344} n={1} lx={95} ly={298} />
        </g>

        {/* 2 · online store: product grid, cart */}
        <g className={cls("store")}>
          <Xbox x={166} y={204} w={50} h={28} i={0} />
          <Xbox x={226} y={204} w={50} h={28} i={1} />
          <Xbox x={166} y={248} w={50} h={28} i={2} />
          <Xbox x={226} y={248} w={50} h={28} i={3} />
          <path className="ln ln-mid" d="M166 238h30M226 238h30M166 282h30M226 282h30" {...P} style={s(4)} />
          <path className="ln" d="M360 71h4l3 9h11l3-7h-15" {...P} style={s(2)} />
          <circle className="fill-ink" cx="369" cy="84" r="1.6" />
          <circle className="fill-ink" cx="377" cy="84" r="1.6" />
          <circle className="ln" cx="386" cy="70" r="4" {...P} style={s(3)} />
          <Xbox x={460} y={234} w={32} h={20} i={3} />
          <Xbox x={496} y={234} w={32} h={20} i={4} />
          <Balloon x={221} y={344} n={2} lx={221} ly={298} />
        </g>

        {/* 3 · custom software: data table, bar chart */}
        <g className={cls("software")}>
          <line className="ln ln-mid" x1="292" y1="206" x2="400" y2="206" {...P} style={s(0)} />
          <path className="ln ln-thin" d="M292 218h108M292 230h108M292 242h108" {...P} style={s(1)} />
          <path className="ln ln-thin" d="M330 200v48M366 200v48" {...P} style={s(2)} />
          <line className="ln" x1="292" y1="290" x2="362" y2="290" {...P} style={s(3)} />
          <path className="ln" d="M296 290v-16h8v16M308 290v-24h8v24M320 290v-12h8v12M332 290v-30h8v30M344 290v-20h8v20" {...P} style={s(4)} />
          <path className="ln ln-thin" d="M460 262h68M460 270h68M460 278h68M494 258v24" {...P} style={s(3)} />
          <Balloon x={330} y={344} n={3} lx={330} ly={298} />
        </g>

        {/* 4 · redesign: redline revision clouds on the parts that change */}
        <g className={cls("redesign")}>
          <path className="ln ln-red" d={cloud(32, 90, 192, 38, 6)} {...P} style={{ ...s(0), strokeWidth: 1.6 }} />
          <path className="ln ln-red" d={cloud(254, 82, 156, 98, 7)} {...P} style={{ ...s(1), strokeWidth: 1.6 }} />
          <path className="ln ln-red" d={cloud(455, 100, 76, 54, 5)} {...P} style={{ ...s(2), strokeWidth: 1.4 }} />
          <g className="balloon-g">
            <line className="ln ln-thin" x1="224" y1="109" x2="236" y2="109" {...P} style={s(4)} />
            <circle className="fill-paper" cx="247" cy="109" r="11" />
            <circle className="ln" cx="247" cy="109" r="11" {...P} style={s(5)} />
            <text className="txt txt-c" x="247" y="109.5">4</text>
          </g>
        </g>
      </svg>
      <dl className="drawing__block">
        <div><dt>Drawing</dt><dd>{label}</dd></div>
        <div><dt>Studio</dt><dd>Kollam</dd></div>
        <div><dt>Scale</dt><dd>Not to scale</dd></div>
      </dl>
      <table className="revs">
        <thead>
          <tr><th scope="col">Rev</th><th scope="col">Item</th><th scope="col">Status</th></tr>
        </thead>
        <tbody>
          {count ? SCOPE_MODULES.filter((m) => on(m.id)).map((m, i) => (
            <tr key={m.id}><td>{String.fromCharCode(65 + i)}</td><td>{m.name}</td><td>To scope in writing</td></tr>
          )) : (
            <tr><td>–</td><td>Nothing ticked yet</td><td>Open</td></tr>
          )}
        </tbody>
      </table>
    </figure>
  );
}
