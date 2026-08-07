import { useEffect } from 'react'

type SeoProps = {
  title: string
  description: string
}

export function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    document.title = `${title} — CST`

    const descriptionTag =
      document.querySelector('meta[name="description"]') ??
      document.createElement('meta')

    descriptionTag.setAttribute('name', 'description')
    descriptionTag.setAttribute('content', description)
    document.head.appendChild(descriptionTag)

    const canonical =
      document.querySelector('link[rel="canonical"]') ??
      document.createElement('link')

    canonical.setAttribute('rel', 'canonical')
    canonical.setAttribute(
      'href',
      `https://cyberspacetechnologiesinc.com${window.location.pathname}`,
    )
    document.head.appendChild(canonical)
  }, [description, title])

  return null
}
