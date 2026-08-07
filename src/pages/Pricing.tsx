import { ArrowRight, Check, Clock3, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { Seo } from '../components/Seo'
import { pricingPlans } from '../data/company'

export function Pricing() {
  const navigate = useNavigate()

  return (
    <>
      <Seo
        description="Flexible CST plans and payment options. Get a custom quote designed around your goals and cash flow."
        title="Pricing"
      />
      <main>
        <PageIntro
          copy="No mystery price tags. Tell us what you need and we will shape a transparent proposal around your goals, timeline and cash flow."
          kicker="INVEST IN MOMENTUM"
          title={
            <>
              Clarity before
              <br />
              <em>commitment.</em>
            </>
          }
        />
        <section className="pricing-grid">
          {pricingPlans.map((plan) => (
            <article className="price-card" key={plan.name}>
              <span className="eyebrow">{plan.name}</span>
              <h2>{plan.description}</h2>
              <strong>{plan.price}</strong>
              <p className="muted">Tailored to scope, team and timeline.</p>
              <div>
                {plan.features.map((feature) => (
                  <span key={feature}>
                    <Check />
                    {feature}
                  </span>
                ))}
              </div>
              <button
                className="button primary"
                onClick={() => navigate(`/contact?plan=${plan.name}`)}
                type="button"
              >
                Explore {plan.name}
                <ArrowRight size={17} />
              </button>
            </article>
          ))}
        </section>
        <section className="payment-strip">
          <div>
            <Clock3 />
            <h3>Flexible by design</h3>
            <p>
              Choose full payment, an instalment plan with a deposit and
              milestones, or a monthly subscription for eligible services.
            </p>
          </div>
          <div>
            <ShieldCheck />
            <h3>Professional by default</h3>
            <p>
              Every engagement is anchored by a clear scope of work, quotation
              and handover plan.
            </p>
          </div>
        </section>
      </main>
    </>
  )
}
