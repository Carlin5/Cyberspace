import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'

export function NotFound() {
  return (
    <main className="not-found">
      <img alt="" src="/cst-emblem-t.png" />
      <Eyebrow>TRANSMISSION LOST / 404</Eyebrow>
      <h1>Out of orbit.</h1>
      <p>The page you’re looking for drifted beyond the map.</p>
      <Button>Return to base</Button>
    </main>
  )
}
