import SEO from '../components/SEO'
import { PageHero, Btn } from '../components/Bits'

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found | Estus Health" description="That page does not exist." noindex />
      <PageHero title="Walked in here. No idea why." sub="This page doesn't exist, or it moved. It happens to all of us."
        photo={{ src: '/clips/kitchen.webp', alt: 'Liam standing in his kitchen with his arms folded, trying to remember what he came in for', w: 540, h: 720, style: { maxWidth: 380, marginInline: 'auto' } }}>
        <Btn to="/" big>Back to the start</Btn>
        <Btn to="/contact" variant="btn--ghost" big>Get in touch</Btn>
      </PageHero>
    </>
  )
}
