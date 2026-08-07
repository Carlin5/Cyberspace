import { Globe2, ShieldCheck, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { Feature } from '../components/Feature'
import { FlowLine } from '../components/FlowLine'
import { ScrollReveal } from '../components/ScrollReveal'
import { Seo } from '../components/Seo'
import { ServiceCard } from '../components/ServiceCard'
import { services } from '../data/services'
import { HeroScene } from '../components/three/HeroScene'

export function Home() {
  return (
    <>
      <Seo
        description="CST delivers innovative, secure and accessible technology solutions from Entebbe to the world."
        title="Innovate • Secure • Connect"
      />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <Eyebrow>CYBERSPACE TECHNOLOGIES · ENTEBBE, UGANDA</Eyebrow>
            <h1>
              Make your next
              <br />
              <span>breakthrough</span>
              <br />
              inevitable.
            </h1>
            <p>
              Technology that moves with your ambition. CST connects secure
              infrastructure, intelligent software and human support into one
              clear path forward.
            </p>
            <div className="actions">
              <Button>Start a conversation</Button>
              <Button secondary to="/services">
                Explore our capabilities
              </Button>
            </div>
            <div className="hero-proof">
              <span>
                <ShieldCheck />
                Security-minded by design
              </span>
              <span>
                <Globe2 />
                Uganda → worldwide
              </span>
            </div>
          </div>
          <HeroScene />
          <div className="hero-grid" />
          <div className="hero-tagline">INNOVATE • SECURE • CONNECT</div>
          <div className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></div>
        </section>

        <FlowLine />

        <section className="signal-section">
          <div className="section-heading">
            <div>
              <Eyebrow>THE CST SIGNAL</Eyebrow>
              <h2>
                Complex technology.
                <br />
                <em>Clear momentum.</em>
              </h2>
            </div>
            <p>
              We design the dependable digital layer behind businesses that
              refuse to stand still.
            </p>
          </div>
          <div className="signal-cards">
            <Feature
              copy="Protect the operations, data and trust you have worked hard to build."
              icon={<ShieldCheck />}
              title="Secure by design"
            />
            <Feature
              copy="Start exactly where you are. Grow into the next version without starting over."
              icon={<Sparkles />}
              title="Built to scale"
            />
            <Feature
              copy="Real people, practical advice and support that speaks your language."
              icon={<Globe2 />}
              title="Human, always"
            />
          </div>
        </section>

        <section className="services-preview">
          <div className="split-head">
            <div>
              <Eyebrow>CAPABILITIES</Eyebrow>
              <h2>
                Every layer.
                <br />
                <em>One partner.</em>
              </h2>
            </div>
            <Button secondary to="/services">
              View all services
            </Button>
          </div>
          <div className="service-grid">
            {services.slice(0, 4).map((service, index) => (
              <ServiceCard
                index={index}
                key={service.slug}
                service={service}
              />
            ))}
          </div>
        </section>

        <ScrollReveal className="stats-strip">
          <div>
            <strong>08</strong>
            <span>core capabilities</span>
          </div>
          <div>
            <strong>01</strong>
            <span>connected technology partner</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>room to grow</span>
          </div>
        </ScrollReveal>

        <section className="manifesto">
          <div className="manifesto-orbit">
            <img alt="CST orbital emblem" src="/cst-emblem-t.png" />
          </div>
          <div>
            <Eyebrow>THE LONG VIEW</Eyebrow>
            <h2>
              Limitless beyond
              <br />
              <em>space &amp; time.</em>
            </h2>
            <p>
              From a better-connected Entebbe to teams serving the world, we
              make technology feel less like a barrier and more like an unfair
              advantage.
            </p>
            <Button to="/about">Meet CST</Button>
          </div>
        </section>

        <section className="marquee">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            className="marquee-track"
            transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
          >
            <span>
              INNOVATE <b>✦</b> SECURE <b>✦</b> CONNECT <b>✦</b>
            </span>
            <span>
              INNOVATE <b>✦</b> SECURE <b>✦</b> CONNECT <b>✦</b>
            </span>
          </motion.div>
        </section>
      </main>
    </>
  )
}
