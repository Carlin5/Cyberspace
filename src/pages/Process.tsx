import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { PageIntro } from '../components/PageIntro'
import { Seo } from '../components/Seo'
import { processSteps } from '../data/company'

export function Process() {
  return (
    <>
      <Seo
        description="A clear, collaborative CST engagement process from enquiry through ongoing support."
        title="How we work"
      />
      <main>
        <PageIntro
          copy="Great work feels calm because the path is clear. Our process turns a complex brief into a series of confident, collaborative steps."
          kicker="THE CST METHOD"
          title={
            <>
              From first signal
              <br />
              <em>to full flow.</em>
            </>
          }
        />
        <section className="process-list">
          {processSteps.map((step) => (
            <div key={step.number}>
              <span>{step.number}</span>
              <h2>{step.title}</h2>
              <p>{step.description}</p>
            </div>
          ))}
        </section>
        <section className="dark-callout">
          <Eyebrow>READY WHEN YOU ARE</Eyebrow>
          <h2>
            Let&apos;s make your
            <br />
            <em>next move real.</em>
          </h2>
          <Button>Start a conversation</Button>
        </section>
      </main>
    </>
  )
}
