import { Check } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { PageIntro } from '../components/PageIntro'
import { Seo } from '../components/Seo'
import { services } from '../data/services'
import { ServiceIcon } from '../components/ServiceCard'

export function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug) ?? services[0]

  return (
    <>
      <Seo description={service.description} title={service.title} />
      <main>
        <PageIntro
          copy={service.description}
          kicker={`SERVICE / ${service.slug.toUpperCase()}`}
          title={
            <>
              {service.title}
              <br />
              <em>that moves.</em>
            </>
          }
        />
        <section className="detail-layout">
          <div>
            <h2>
              Make the next move
              <br />
              <em>with confidence.</em>
            </h2>
            <p>
              Technology should give your team more room to do its best work.
              We scope the right intervention, explain every decision and stay
              close through launch and beyond.
            </p>
            <div className="check-list">
              {[
                'Practical, outcome-led recommendations',
                'Clear scope, milestones and ownership',
                'Security and continuity considered from day one',
                'Support that stays after handover',
              ].map((item) => (
                <span key={item}>
                  <Check />
                  {item}
                </span>
              ))}
            </div>
            <Button>Discuss your needs</Button>
          </div>
          <div className="detail-panel">
            <div className="panel-orbit">
              <img alt="" src="/cst-emblem-t.png" />
            </div>
            <span className="eyebrow">CST / {service.slug}</span>
            <div className="detail-service-icon">
              <ServiceIcon service={service} />
            </div>
            <h3>
              Designed around
              <br />
              your reality.
            </h3>
            <p>
              Flexible delivery for growing teams, established enterprises and
              global collaborators.
            </p>
          </div>
        </section>
      </main>
    </>
  )
}
