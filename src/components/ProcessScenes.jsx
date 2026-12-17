/*
 * The eight visuals inside the Process preview window, one per stage.
 *
 * Each scene reads --lp (its own progress, 0..1) from its root, which
 * Process.jsx sets from the scroll position. Elements with the `x` class
 * reveal when --lp passes their --at threshold, so the build is scrubbed by
 * the scroll: lines type, boxes fill, checks tick. Numbers with data-count
 * are counted by Process.jsx; they render at their final value so the
 * static (reduced-motion) layout needs no script.
 */
import Icon from './Icon';

const at = (v, rest) => ({ '--at': v, ...rest });

/** A line of code split into coloured tokens: [className, text]. */
function Code({ lines, start = 0.05, span = 0.8 }) {
  return (
    <ol className="cd">
      {lines.map((tokens, i) => (
        <li key={i} className="cd-l" style={at(start + (i / lines.length) * span)}>
          {tokens.length ? tokens.map(([c, t], k) => <span key={k} className={c}>{t}</span>) : ' '}
        </li>
      ))}
    </ol>
  );
}

const Tick = () => (
  <svg className="pj-tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg>
);

/* 01 · Discovery & Strategy: the idea branches into goals, then a plan. */
function Discovery() {
  const center = [46, 50];
  const nodes = [
    { t: 'Goals', s: 'Grow online sales', p: [20, 17], a: 0.06 },
    { t: 'Audience', s: 'Mobile-first', p: [76, 17], a: 0.16 },
    { t: 'Catalogue', s: '240 products', p: [20, 83], a: 0.26 },
    { t: 'Timeline', s: '6 weeks', p: [76, 83], a: 0.36 },
  ];
  const plan = ['Map page types', 'Define sections', 'Plan integrations', 'Agree milestones'];
  return (
    <div className="sc-disc">
      <div className="map">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {nodes.map((n) => (
            <line key={n.t} className="x ln" style={at(n.a)} pathLength="1"
              x1={center[0]} y1={center[1]} x2={n.p[0]} y2={n.p[1]} />
          ))}
        </svg>
        <div className="idea"><Icon name="compass" /><span>Your idea</span></div>
        {nodes.map((n) => (
          <div key={n.t} className="x node" style={at(n.a + 0.08, { left: `${n.p[0]}%`, top: `${n.p[1]}%` })}>
            <b>{n.t}</b><span>{n.s}</span>
          </div>
        ))}
      </div>
      <div className="plan-card">
        <h5>Project plan</h5>
        <ul>
          {plan.map((p, i) => (
            <li key={p} className="x" style={at(0.48 + i * 0.09)}><Tick />{p}</li>
          ))}
        </ul>
        <span className="x stamp" style={at(0.86)}>Scope approved</span>
      </div>
    </div>
  );
}

/* 02 · UI/UX Design: a wireframe that fills into a visual design. */
function Artboard({ phone }) {
  const tiles = phone ? 2 : 3;
  return (
    <div className={`art${phone ? ' phone' : ''}`}>
      <div className="wf w-ann" />
      <div className="w-nav"><i className="wf" /><span><i className="wf" /><i className="wf" />{!phone && <i className="wf" />}</span></div>
      <div className="wf w-hero"><i /><i /><b /></div>
      <div className="w-row">
        {Array.from({ length: tiles }, (_, i) => <div key={i} className="w-tile"><b className="wf" /><i className="wf" /><i className="wf" /></div>)}
      </div>
    </div>
  );
}

function Design() {
  return (
    <div className="sc-design">
      <div className="boards">
        <Artboard />
        <Artboard phone />
      </div>
      <div className="swatches">
        {['#2f6f4f', '#1c1c1c', '#F3EFE7', '#C9A86A'].map((c, i) => (
          <i key={c} className="x" style={at(0.5 + i * 0.07, { background: c })} />
        ))}
        <span className="x" style={at(0.78)}>Desktop · Tablet · Mobile</span>
      </div>
      <div className="dcur" aria-hidden="true">
        <svg viewBox="0 0 16 16"><path d="M2 1.5 13.5 8 8 9.2 5.4 14.5z" /></svg>
        <em>Designing</em>
      </div>
    </div>
  );
}

/* 03 · Design to Code: the approved design becomes HTML, CSS and JS. */
const HTML = [
  [['t', '<section'], ['a', ' class'], ['p', '='], ['s', '"hero"'], ['t', '>']],
  [['p', '  '], ['t', '<h1>'], ['p', 'New season'], ['t', '</h1>']],
  [['p', '  '], ['t', '<a'], ['a', ' class'], ['p', '='], ['s', '"btn"'], ['a', ' href'], ['p', '='], ['s', '"/shop"'], ['t', '>'], ['p', 'Shop now'], ['t', '</a>']],
  [['t', '</section>']],
  [['t', '<ul'], ['a', ' class'], ['p', '='], ['s', '"grid"'], ['t', '>'], ['c', ' <!-- product cards --> '], ['t', '</ul>']],
  [],
  [['a', '.grid'], ['p', ' { '], ['k', 'display'], ['p', ': grid; '], ['k', 'gap'], ['p', ': 1rem;']],
  [['p', '  '], ['k', 'grid-template-columns'], ['p', ': '], ['s', 'repeat(3, 1fr)'], ['p', '; }']],
  [['k', '@media'], ['p', ' (max-width: 600px) { '], ['a', '.grid'], ['p', ' { '], ['k', 'grid-template-columns'], ['p', ': 1fr; } }']],
];

function DesignToCode() {
  return (
    <div className="sc-code">
      <div className="ed">
        <div className="tabs"><span className="on">index.html</span><span>styles.css</span><span>app.js</span></div>
        <Code lines={HTML} />
      </div>
      <div className="x mini" style={at(0.45)}>
        <span className="mini-t">Preview</span>
        <div className="mini-b">
          <b className="x" style={at(0.5)} />
          <span>{[0, 1, 2].map((i) => <i key={i} className="x" style={at(0.62 + i * 0.06)} />)}</span>
        </div>
      </div>
    </div>
  );
}

/* 04 · Shopify Theme Development: files, sections and a schema. */
const TREE = [
  ['dir', 'layout/', 0], ['f', 'theme.liquid', 1],
  ['dir', 'templates/', 0], ['f', 'product.json', 1],
  ['dir', 'sections/', 0], ['f on', 'featured-product.liquid', 1],
  ['dir', 'snippets/', 0], ['f', 'product-card.liquid', 1],
  ['dir', 'blocks/', 0], ['f', 'price.liquid', 1],
];
const LIQUID = [
  [['k', '{% for block in section.blocks %}']],
  [['p', '  '], ['k', "{% render "], ['s', "'product-card'"], ['k', ', product: block.settings.product %}']],
  [['k', '{% endfor %}']],
  [],
  [['k', '{% schema %}']],
  [['p', '{ '], ['s', '"name"'], ['p', ': '], ['s', '"Featured product"'], ['p', ',']],
  [['p', '  '], ['s', '"blocks"'], ['p', ': [{ '], ['s', '"type"'], ['p', ': '], ['s', '"product"'], ['p', ' }],']],
  [['p', '  '], ['s', '"presets"'], ['p', ': [{ '], ['s', '"name"'], ['p', ': '], ['s', '"Featured product"'], ['p', ' }] }']],
  [['k', '{% endschema %}']],
];

function Theme() {
  return (
    <div className="sc-theme">
      <ul className="tree">
        <li className="root">theme/</li>
        {TREE.map(([c, name, depth], i) => (
          <li key={name} className={`x ${c}`} style={at(i * 0.045, { paddingLeft: `${0.8 + depth}em` })}>{name}</li>
        ))}
      </ul>
      <div className="ed">
        <div className="tabs"><span className="on">featured-product.liquid</span><span>product.json</span></div>
        <Code lines={LIQUID} start={0.25} span={0.65} />
      </div>
    </div>
  );
}

/* 05 · Feature Development: a product card comes alive, the cart API answers. */
function Features() {
  const chips = ['Variant picker', 'Quick add', 'Cart drawer', 'Cart API'];
  return (
    <div className="sc-feat">
      <div className="chips-row">
        {chips.map((c, i) => <span key={c} className="x" style={at(0.04 + i * 0.12)}><Tick />{c}</span>)}
      </div>
      <div className="shop">
        <div className="pcard">
          <b className="pimg" />
          <div className="pinfo">
            <strong>Linen overshirt</strong><span>$68.00</span>
            <div className="sw-row"><i /><i /><i /><em className="sel" /></div>
            <div className="sizes"><i>S</i><i className="x" style={at(0.28)}>M</i><i>L</i></div>
            <div className="atc"><span>Add to cart</span><span className="x done" style={at(0.48)}>Added <Tick /></span></div>
          </div>
        </div>
        <div className="drawer">
          <h6>Your cart (1)</h6>
          <div className="line"><b /><span><strong>Linen overshirt</strong><em>Sage / M</em></span><span>$68</span></div>
          <div className="sub"><span>Subtotal</span><span>$68.00</span></div>
          <div className="chk">Checkout</div>
        </div>
      </div>
      <div className="x toast" style={at(0.66)}><i className="get">POST</i>/cart/add.js <b>200 OK</b></div>
    </div>
  );
}

/* 06 · Testing & Optimization: scores count up, devices and flows pass. */
function Testing() {
  const scores = [['Performance', 98], ['Accessibility', 100], ['Best practices', 100], ['SEO', 100]];
  const devices = ['Desktop', 'Tablet', 'Mobile'];
  const log = ['Cart and checkout flow', 'Variant selection', 'Mobile navigation', 'No console errors'];
  return (
    <div className="sc-test">
      <div className="rings">
        {scores.map(([name, v]) => (
          <div key={name} className="score" style={{ '--v': v }}>
            <div className="dial">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <circle cx="20" cy="20" r="16" pathLength="100" />
                <circle cx="20" cy="20" r="16" pathLength="100" className="fg" />
              </svg>
              <b data-count={v} data-from="0" data-speed="1.6">{v}</b>
            </div>
            <span>{name}</span>
          </div>
        ))}
      </div>
      <div className="t-bottom">
        <div className="devices">
          {devices.map((d, i) => (
            <span key={d} className={`dev dev-${i}`}><i /><em>{d}</em><span className="x" style={at(0.5 + i * 0.08)}><Tick /></span></span>
          ))}
        </div>
        <ul className="log">
          {log.map((l, i) => <li key={l} className="x" style={at(0.58 + i * 0.08)}><Tick />{l}<em>passed</em></li>)}
        </ul>
      </div>
    </div>
  );
}

/* 07 · Deployment: theme check, push, publish, verify. */
function Deploy() {
  const stages = ['Check', 'Push', 'Publish', 'Verify'];
  return (
    <div className="sc-deploy">
      <div className="term">
        <p className="x" style={at(0.02)}><i>$</i> shopify theme check</p>
        <p className="x tok" style={at(0.12)}>✓ 0 offenses found</p>
        <p className="x" style={at(0.22)}><i>$</i> shopify theme push --unpublished</p>
        <p className="x upl" style={at(0.28)}>
          <span className="prog"><span className="fill" /></span>
          <span className="pct"><b data-count="100" data-from="0.3" data-speed="2.6">100</b>%</span>
        </p>
        <p className="x" style={at(0.62)}><i>$</i> shopify theme publish</p>
        <p className="x tok" style={at(0.72)}>✓ Theme published to yourstore.myshopify.com</p>
      </div>
      <ol className="pipe">
        {stages.map((s, i) => (
          <li key={s} className="x" style={at(0.14 + i * 0.22)}><span><Tick /></span>{s}</li>
        ))}
      </ol>
    </div>
  );
}

/* 08 · Final Delivery: the live storefront, with the design from stage 02. */
function Live() {
  const products = [['Linen overshirt', '$68'], ['Canvas tote', '$34'], ['Wool beanie', '$22']];
  return (
    <div className="sc-live">
      <div className="browser">
        <div className="url"><span className="lock" aria-hidden="true" />yourstore.com<em className="live">Live</em></div>
        <div className="store">
          <div className="s-ann">Free shipping over $50</div>
          <div className="s-nav"><b>Maison</b><span>Shop · About · Cart (1)</span></div>
          <div className="s-hero"><div><strong>New season</strong><span>Shop now</span></div></div>
          <div className="s-row">
            {products.map(([n, p]) => <div key={n}><b /><span>{n}</span><em>{p}</em></div>)}
          </div>
        </div>
      </div>
      <span className="x kpi k1" style={at(0.15)}>LCP 1.2s</span>
      <span className="x kpi k2" style={at(0.3)}>Editable in the theme editor</span>
      <span className="x kpi k3" style={at(0.45)}>Handover notes</span>
      <div className="x order" style={at(0.62)}><span><Icon name="check" /></span><div><b>New order #1001</b><em>$124.00 · just now</em></div></div>
    </div>
  );
}

export const SCENES = [Discovery, Design, DesignToCode, Theme, Features, Testing, Deploy, Live];
