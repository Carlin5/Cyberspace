import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe2,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { Seo } from '../components/Seo'
import { services } from '../data/services'

export function Contact() {
  const query = new URLSearchParams(useLocation().search)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')

    const data = Object.fromEntries(new FormData(event.currentTarget))

    try {
      const response = await fetch('/api/contact', {
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      })

      if (!response.ok) {
        throw new Error('Please check your details and try again.')
      }

      setSent(true)
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'Something went wrong.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <Seo
        description="Start a conversation with CST in Entebbe, Uganda. Call, WhatsApp or send a project enquiry."
        title="Contact CST"
      />
      <main>
        <section className="contact-layout">
          <div>
            <Eyebrow>START A CONVERSATION</Eyebrow>
            <h1>
              Tell us what
              <br />
              <em>comes next.</em>
            </h1>
            <p className="lede">
              Whether you have a sharp brief or only a feeling that something
              should work better, we would like to hear it.
            </p>
            <div className="contact-links">
              <a href="https://wa.me/256793290808">
                <MessageCircle />
                WhatsApp us
                <ArrowUpRight />
              </a>
              <a href="tel:+256793290808">
                <Phone />
                +256 793 290 808
                <ArrowUpRight />
              </a>
              <a href="mailto:info@cyberspacetechnologiesinc.com">
                <Mail />
                info@cyberspacetechnologiesinc.com
                <ArrowUpRight />
              </a>
            </div>
            <p className="muted location-line">
              <Globe2 size={15} />
              Entebbe, Uganda · serving clients worldwide
            </p>
          </div>

          <div className="form-card">
            {sent ? (
              <div className="success">
                <div className="icon-box">
                  <Check />
                </div>
                <h2>Signal received.</h2>
                <p>
                  Thanks for reaching out. A CST specialist will be in touch
                  shortly.
                </p>
                <Button>Back home</Button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div className="form-heading">
                  <span>01</span>
                  <h2>Let&apos;s get specific.</h2>
                </div>
                <div className="form-grid">
                  <label>
                    Name
                    <input name="name" placeholder="Your name" required />
                  </label>
                  <label>
                    Email
                    <input
                      name="email"
                      placeholder="you@company.com"
                      required
                      type="email"
                    />
                  </label>
                  <label>
                    Phone
                    <input name="phone" placeholder="+256 ..." />
                  </label>
                  <label>
                    Company
                    <input name="company" placeholder="Company name" />
                  </label>
                  <label className="full">
                    Service of interest
                    <select defaultValue="" name="service">
                      <option disabled value="">
                        Select a service
                      </option>
                      {services.map((service) => (
                        <option key={service.slug}>{service.title}</option>
                      ))}
                    </select>
                  </label>
                  <label className="full">
                    Budget / plan preference
                    <select
                      defaultValue={query.get('plan') ?? ''}
                      name="plan"
                    >
                      <option value="">Not sure yet</option>
                      <option>Launch Pad</option>
                      <option>Orbit</option>
                      <option>Beyond</option>
                      <option>Full payment</option>
                      <option>Instalment plan</option>
                      <option>Monthly subscription</option>
                    </select>
                  </label>
                  <label className="full">
                    Tell us a little more
                    <textarea
                      name="message"
                      placeholder="What are you trying to make possible?"
                      required
                      rows={5}
                    />
                  </label>
                </div>
                {error && <p className="form-error">{error}</p>}
                <button
                  className="button primary"
                  disabled={busy}
                  type="submit"
                >
                  {busy ? 'Sending…' : 'Send enquiry'}
                  <ArrowRight size={17} />
                </button>
                <small>
                  By sending this form, you agree to our general terms and
                  privacy notice.
                </small>
              </form>
            )}
          </div>
        </section>
      </main>
    </>
  )
}
