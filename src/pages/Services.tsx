import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { PageIntro } from '../components/PageIntro'
import { Seo } from '../components/Seo'
import { ServiceCard } from '../components/ServiceCard'
import { services } from '../data/services'

export function Services() {
  return (
    <>
      <Seo
        description="Explore CST's complete technology capabilities: support, cybersecurity, cloud, software, networking and more."
        title="Capabilities"
      />
      <main>
        <PageIntro
          copy="The right technology partner should see the whole system. CST brings the specialists, perspective and flexibility to make every layer work better together."
          kicker="CAPABILITIES / 08"
          title={
            <>
              A complete orbit
              <br />
              <em>of capability.</em>
            </>
          }
        />
        <section className="content-section">
          <div className="service-grid full">
            {services.map((service, index) => (
              <ServiceCard
                index={index}
                key={service.slug}
                service={service}
              />
            ))}
          </div>
        </section>
        <section className="dark-callout">
          <Eyebrow>NOT SURE WHERE TO START?</Eyebrow>
          <h2>
            Bring us the messy
            <br />
            <em>version of the brief.</em>
          </h2>
          <p>
            We will help you turn it into a clear, achievable technology plan.
          </p>
          <Button>Talk to a specialist</Button>
        </section>
      </main>
    </>
  )
}
