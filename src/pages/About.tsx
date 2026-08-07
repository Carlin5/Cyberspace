import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { PageIntro } from '../components/PageIntro'
import { Seo } from '../components/Seo'
import { documents, values } from '../data/company'

export function About() {
  return (
    <>
      <Seo
        description="Meet Cyberspace Technologies, an Entebbe-based technology partner serving businesses in Uganda and worldwide."
        title="About CST"
      />
      <main>
        <PageIntro
          copy="CST delivers innovative, reliable and affordable technology solutions that help businesses grow, secure their operations and thrive digitally."
          kicker="ABOUT CST"
          title={
            <>
              Technology for a
              <br />
              <em>better tomorrow.</em>
            </>
          }
        />
        <section className="about-story">
          <div className="story-sticky">
            <Eyebrow>OUR MISSION</Eyebrow>
            <h2>
              Make world-class IT
              <br />
              <em>feel accessible.</em>
            </h2>
          </div>
          <div>
            <p className="large-copy">
              We understand that every business has a different starting point
              — and a real budget behind it. So we shape services and payment
              options around what you actually need, without compromising on
              care or security.
            </p>
            <p>
              Based in Entebbe and expanding regionally and worldwide, we are
              building a technology partner known for reliability, security and
              plain-speaking expertise.
            </p>
            <Button to="/process">See how we work</Button>
          </div>
        </section>
        <section className="values">
          <div>
            <Eyebrow>WHAT GUIDES US</Eyebrow>
            <h2>
              Our orbit is
              <br />
              <em>values-led.</em>
            </h2>
          </div>
          <div>
            {values.map((value) => (
              <div className="value-row" key={value.number}>
                <span>{value.number}</span>
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="trust">
          <div>
            <Eyebrow>HOW WE CONTRACT</Eyebrow>
            <h2>
              Clarity is
              <br />
              <em>a feature.</em>
            </h2>
            <p>
              Our document suite keeps expectations, data and decisions clear
              from first conversation to ongoing support.
            </p>
          </div>
          <div className="document-list">
            {documents.map((document) => (
              <div key={document.abbreviation}>
                <b>{document.abbreviation}</b>
                <span>{document.description}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
