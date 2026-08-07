import { PageIntro } from '../components/PageIntro'
import { Seo } from '../components/Seo'

type LegalProps = {
  type: 'privacy' | 'terms'
}

export function Legal({ type }: LegalProps) {
  const privacy = type === 'privacy'

  return (
    <>
      <Seo
        description={`${privacy ? 'Privacy notice' : 'General terms'} for Cyberspace Technologies.`}
        title={privacy ? 'Privacy notice' : 'General terms'}
      />
      <main>
        <PageIntro
          copy={
            privacy
              ? 'This general privacy notice explains how CST handles information shared through this website and during an engagement.'
              : 'These general terms are a starting point for professional conversations and do not replace a signed agreement for a specific engagement.'
          }
          kicker="CST / LEGAL"
          title={
            privacy ? (
              <>
                Privacy,
                <br />
                <em>in plain language.</em>
              </>
            ) : (
              <>
                A clear way
                <br />
                <em>to work together.</em>
              </>
            )
          }
        />
        <article className="legal">
          <h2>{privacy ? 'What we collect' : 'Working together'}</h2>
          <p>
            We may receive information you choose to share, such as your name,
            contact details, company and project brief. We use it to respond,
            scope work and provide requested services.
          </p>
          <h2>{privacy ? 'How we protect it' : 'Scope and delivery'}</h2>
          <p>
            We use reasonable technical and organisational safeguards, limit
            access to people who need it and retain information only as long as
            it serves a legitimate business or legal purpose. Specific projects
            may be governed by an MSA, SOW and DPA aligned with Uganda’s Data
            Protection and Privacy Act 2019.
          </p>
          <h2>{privacy ? 'Your choices' : 'Your responsibilities'}</h2>
          <p>
            You may ask what information we hold, request corrections or raise
            a concern by contacting info@cyberspacetechnologiesinc.com. We do
            not sell personal information.
          </p>
          <h2>Contact</h2>
          <p>
            For questions about this {privacy ? 'notice' : 'document'}, contact
            CST in Entebbe, Uganda. These pages are general information and
            should be reviewed with your professional advisers for your
            circumstances.
          </p>
        </article>
      </main>
    </>
  )
}
