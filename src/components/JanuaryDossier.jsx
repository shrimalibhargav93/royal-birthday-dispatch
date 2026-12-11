import { gazette } from '../data/birthdayContent'
import { Crest, Feather, FeatherArt, Vine } from './Ornaments'
import {
  GlyphColumns,
  GlyphCrown,
  GlyphFun,
  GlyphGlass,
  GlyphGlobe,
  GlyphGossip,
  GlyphMoon,
  GlyphMusic,
  GlyphQuill,
  GlyphRoll,
  GlyphKey,
} from './Glyphs'
import ObserverMark from './ObserverMark'
import featherB from '../assets/feather-b.webp'
import './Gazette.css'

// Screen 3: The Royal Gossip Gazette.
// One long editorial page (it scrolls), in four parts: masthead, the Ladyship Dossier on a
// burgundy panel, the archive and editorial remarks on ivory paper, and a short bridge to
// the next screen. All wording lives in data/birthdayContent.js.
//
// This screen does not use ScreenFrame: its heading sits in the middle of the masthead.
// It keeps the same hooks, though: the h1 has id="screen-title" (App points the screen
// label at it) and the section uses the shared "screen-enter" animation.
// A round engraved plate for the masthead's two sides: a ring of dots, a hairline ring,
// and whatever sits inside (the issue number, a feather).
function Roundel({ children }) {
  const dots = []
  for (let i = 0; i < 40; i++) {
    const a = (i * Math.PI * 2) / 40
    dots.push(<circle key={i} cx={+(30 + 26.2 * Math.cos(a)).toFixed(2)} cy={+(30 + 26.2 * Math.sin(a)).toFixed(2)} r=".8" />)
  }
  return (
    <svg className="gazette__roundel" viewBox="0 0 60 60" aria-hidden="true" focusable="false">
      <circle cx="30" cy="30" r="29" fill="none" stroke="var(--teal)" strokeWidth="1.2" />
      <circle cx="30" cy="30" r="23.5" fill="none" stroke="var(--antique)" strokeWidth=".6" />
      <g fill="var(--antique)">{dots}</g>
      {children}
    </svg>
  )
}

// One emblem for each line of the dossier, in the same order as the rows in birthdayContent.js
const ROW_GLYPHS = [<GlyphCrown key="a" />, <GlyphGossip key="b" />, <GlyphMusic key="c" />, <GlyphFun key="d" />]
// ...and one for each year in the archive
const YEAR_GLYPHS = [<GlyphCrown key="a" />, <GlyphColumns key="b" />, <GlyphGlobe key="c" />]

export default function JanuaryDossier() {
  const { dossier, archive, editorial, signature } = gazette

  return (
    <section className="screen-enter gazette">
      {/* decorative peacock feather peeking from behind the masthead */}
      <img
        className="gazette__feather"
        src={featherB}
        width="325"
        height="520"
        alt=""
        decoding="async"
        draggable="false"
      />

      <header className="gazette__masthead">
        <div className="gazette__masthead-top gazette__label">
          {/* "Issue No. 15" is shown on the left plate below, and read out from here */}
          <span className="visually-hidden">{gazette.issue}</span>
          <i className="gazette__dia" aria-hidden="true" />
          <span>{gazette.edition}</span>
          <i className="gazette__dia" aria-hidden="true" />
        </div>
        <div className="gazette__rule" aria-hidden="true" />
        <div className="gazette__ears" aria-hidden="true">
          <Roundel>
            <text x="30" y="25" textAnchor="middle" style={{ fontFamily: 'var(--font-label)', fontSize: 9 }} fill="var(--burgundy)">
              N&ordm;
            </text>
            <text x="30" y="43" textAnchor="middle" style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 21 }} fill="var(--burgundy)">
              15
            </text>
          </Roundel>
          <Crest className="gazette__crest" />
          <Roundel>
            <g transform="translate(31 47) rotate(26) scale(.36) translate(-20 -119)">
              <FeatherArt />
            </g>
          </Roundel>
        </div>
        <h1 id="screen-title" className="gazette__title">
          <span className="gazette__title-top">{gazette.titleTop}</span>{' '}
          <span className="gazette__title-main">{gazette.titleMain}</span>
        </h1>
        <p className="gazette__published">{gazette.publishedBy}</p>
        <p className="gazette__price gazette__label">{gazette.priceLine}</p>

        {/* A garland laid along the join between the masthead and the dossier: it belongs to
            the page's structure, not to either panel */}
        <Vine className="gazette__garland" w={300} h={36} />
      </header>

      {/* ---------- The Ladyship Dossier ---------- */}
      <section className="gazette__dossier" aria-labelledby="gazette-dossier-title">
        <p className="gazette__label">{dossier.label}</p>
        <h2 id="gazette-dossier-title" className="gazette__dossier-title">
          {dossier.title}
        </h2>
        <p className="gazette__dossier-intro">{dossier.intro}</p>

        <dl className="gazette__rows">
          {dossier.rows.map((row, i) => (
            <div className="gazette__row" key={row.label}>
              <dt className="gazette__label">
                <span className="gazette__glyph" aria-hidden="true">
                  {ROW_GLYPHS[i]}
                </span>
                {row.label}
              </dt>
              <dd>
                <b>{row.lead}</b> {row.text}
              </dd>
            </div>
          ))}
        </dl>

        <div className="gazette__pair" role="group" aria-label={dossier.appointments.label}>
          <p className="gazette__pair-label gazette__label">
            <i aria-hidden="true" />
            <span>{dossier.appointments.label}</span>
            <i aria-hidden="true" />
          </p>
          {dossier.appointments.items.map((a, i) => (
            <article className={`gazette__appt gazette__appt--${i ? "obs" : "her"}`} key={a.who}>
              <span className="gazette__plate" aria-hidden="true">
                {i ? <GlyphKey /> : <GlyphRoll />}
              </span>
              <div>
                <p className="gazette__appt-who gazette__label">{a.who}</p>
                <h3 className="gazette__appt-role">{a.role}</h3>
                <p className="gazette__appt-text">{a.text}</p>
              </div>
            </article>
          ))}
        </div>

        <aside className="gazette__clip" aria-label={dossier.factCheck.label}>
          <p className="gazette__label gazette__clip-label">
            <GlyphGlass className="gazette__glass" />
            {dossier.factCheck.label}
          </p>
          <p className="gazette__clip-quote">{dossier.factCheck.quote}</p>
          <p className="gazette__clip-note">{dossier.factCheck.note}</p>
          <span className="gazette__stamp gazette__label">{dossier.factCheck.stamp}</span>
        </aside>

        <div className="gazette__evenings">
          <GlyphMoon className="gazette__moon" />
          <h3 className="gazette__evenings-title">{dossier.evenings.title}</h3>
          <p>{dossier.evenings.text}</p>
        </div>

        <figure className="gazette__pull">
          <div className="gazette__pull-rule" aria-hidden="true">
            <i />
            <Feather className="gazette__pull-feather" eye="var(--teal-hi)" core="var(--teal-deep)" barb="var(--gold)" />
            <i />
          </div>
          <span className="gazette__pull-mark" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote>{dossier.pullQuote.text}</blockquote>
          <figcaption className="gazette__label">&mdash; {dossier.pullQuote.by}</figcaption>
        </figure>
      </section>

      <div className="gazette__fold" aria-hidden="true" />

      {/* ---------- Archive + editorial, on ivory paper ---------- */}
      <div className="gazette__paper">
        <section className="gazette__archive" aria-labelledby="gazette-archive-title">
          <p className="gazette__label">{archive.label}</p>
          <h2 id="gazette-archive-title" className="gazette__archive-title">
            {archive.title}
          </h2>
          <p className="gazette__archive-intro">{archive.intro}</p>
          <ul className="gazette__events">
            {archive.events.map((event, i) => (
              <li key={event.year}>
                <span className="gazette__year">
                  <span className="gazette__year-glyph" aria-hidden="true">
                    {YEAR_GLYPHS[i]}
                  </span>
                  <span className="gazette__year-num">{event.year}</span>
                </span>
                <p>{event.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="gazette__editorial" aria-labelledby="gazette-editorial-title">
          <div className="gazette__editorial-inner">
            <div className="gazette__edcrest" aria-hidden="true">
              <i />
              <GlyphQuill />
              <i />
            </div>
            <p className="gazette__label">{editorial.label}</p>
            <h2 id="gazette-editorial-title" className="gazette__editorial-title">
              {editorial.title}
            </h2>
            <p className="gazette__editorial-intro">{editorial.intro}</p>
            <ol className="gazette__remarks">
              {editorial.remarks.map((remark, i) => (
                <li key={i}>
                  <span className="gazette__remark-number" aria-hidden="true">
                    {i + 1}
                  </span>
                  <p>{remark}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="gazette__signature">
          <p>
            <span className="gazette__label gazette__filed-by">{signature.by}</span>
            <span className="gazette__signed">{signature.name}</span>
          </p>
          <ObserverMark className="gazette__mark" />
        </div>
      </div>

      <p className="gazette__bridge">{gazette.bridge}</p>
    </section>
  )
}
