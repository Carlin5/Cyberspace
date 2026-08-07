import type { PageIntroProps } from '../lib/types'
import { Eyebrow } from './Eyebrow'

export function PageIntro({ kicker, title, copy }: PageIntroProps) {
  return (
    <section className="page-intro">
      <div>
        <Eyebrow>{kicker}</Eyebrow>
        <h1>{title}</h1>
        <p className="lede">{copy}</p>
      </div>
      <div className="intro-orbit" aria-hidden="true">
        <img src="/cst-emblem-t.png" alt="" />
      </div>
    </section>
  )
}
