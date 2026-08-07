import { ChevronRight, Globe2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { Eyebrow } from '../components/Eyebrow'
import { PageIntro } from '../components/PageIntro'
import { Seo } from '../components/Seo'
import { industries } from '../data/company'

export function Industries() {
  return (
    <>
      <Seo
        description="CST helps organisations across corporate, government, education, healthcare, finance, hospitality and retail."
        title="Industries"
      />
      <main>
        <PageIntro
          copy="Different industries carry different stakes. Our approach adapts to your context while keeping the fundamentals constant: clarity, resilience and progress."
          kicker="WHO WE SERVE"
          title={
            <>
              Built for the
              <br />
              <em>real world.</em>
            </>
          }
        />
        <section className="industry-list">
          {industries.map((industry, index) => (
            <motion.div key={industry} whileHover={{ x: 12 }}>
              <span>0{index + 1}</span>
              <h2>{industry}</h2>
              <ChevronRight />
            </motion.div>
          ))}
        </section>
        <section className="wide-note">
          <Globe2 />
          <div>
            <Eyebrow>WHEREVER YOU ARE</Eyebrow>
            <h2>
              Local understanding.
              <br />
              <em>Global delivery.</em>
            </h2>
            <p>
              Based in Entebbe, Uganda and equipped for remote collaboration
              across borders and time zones.
            </p>
          </div>
        </section>
      </main>
    </>
  )
}
