import { gazette } from '../data/birthdayContent'
import Crown from './Crown'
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
          <span>{gazette.issue}</span>
          <span>{gazette.edition}</span>
        </div>
        <div className="gazette__rule" aria-hidden="true" />
        <Crown className="gazette__crown" />
        <h1 id="screen-title" className="gazette__title">
          <span className="gazette__title-top">{gazette.titleTop}</span>{' '}
          <span className="gazette__title-main">{gazette.titleMain}</span>
        </h1>
        <p className="gazette__published">{gazette.publishedBy}</p>
        <p className="gazette__price gazette__label">{gazette.priceLine}</p>
      </header>

      {/* ---------- The Ladyship Dossier ---------- */}
      <section className="gazette__dossier" aria-labelledby="gazette-dossier-title">
        <p className="gazette__label">{dossier.label}</p>
        <h2 id="gazette-dossier-title" className="gazette__dossier-title">
          {dossier.title}
        </h2>
        <p className="gazette__dossier-intro">{dossier.intro}</p>

        <dl className="gazette__rows">
          {dossier.rows.map((row) => (
            <div className="gazette__row" key={row.label}>
              <dt className="gazette__label">{row.label}</dt>
              <dd>
                <b>{row.lead}</b> {row.text}
              </dd>
            </div>
          ))}
        </dl>

        <aside className="gazette__clip" aria-label={dossier.factCheck.label}>
          <p className="gazette__label gazette__clip-label">{dossier.factCheck.label}</p>
          <p className="gazette__clip-quote">{dossier.factCheck.quote}</p>
          <p className="gazette__clip-note">{dossier.factCheck.note}</p>
          <span className="gazette__stamp gazette__label">{dossier.factCheck.stamp}</span>
        </aside>

        <div className="gazette__evenings">
          <h3 className="gazette__evenings-title">{dossier.evenings.title}</h3>
          <p>{dossier.evenings.text}</p>
        </div>

        <figure className="gazette__pull">
          <div className="gazette__pull-rule" aria-hidden="true" />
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
            {archive.events.map((event) => (
              <li key={event.year}>
                <span className="gazette__year">{event.year}</span>
                <p>{event.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="gazette__editorial" aria-labelledby="gazette-editorial-title">
          <div className="gazette__editorial-inner">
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
