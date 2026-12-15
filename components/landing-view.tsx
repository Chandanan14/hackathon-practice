import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Heart, Leaf, MapPin, Recycle, Sprout } from 'lucide-react'
import { previewItems } from '@/lib/pantry-data'
import { ListingCard } from '@/components/listing-card'

export function LandingView() {
  return <main>
    <section className="hero-section page-width">
      <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot" /> FOOD SHARING, CLOSE TO HOME</span><h1 className="hero-title">A little less waste.<br /><span>A lot more good.</span></h1><p className="hero-description">PantryLoop connects neighbors, local food businesses, and community organizations to make sure good food finds a good home.</p><div className="hero-actions"><Link href="/marketplace" className="button button-primary">Find food nearby <ArrowRight size={17} /></Link><Link href="/listings/new" className="button button-outline">Share what you have</Link></div><div className="hero-note"><span className="avatar-stack"><i>M</i><i>J</i><i>A</i></span><span>Neighbors making a difference,<br /><strong>one share at a time.</strong></span></div></div>
      <div className="hero-image-wrap"><Image src="/market-bag.png" alt="A paper bag filled with fresh seasonal vegetables" fill priority className="hero-image" sizes="(max-width: 768px) 100vw, 52vw" /><div className="hero-image-note"><span className="note-leaf"><Leaf size={17} /></span><div><strong>Good things grow here</strong><span>Share food, strengthen community</span></div></div></div>
    </section>
    <section className="impact-strip page-width" aria-label="PantryLoop impact"><div className="impact-intro"><span className="eyebrow">SMALL ACTS, REAL IMPACT</span><p>Sharing is the simplest way<br />to nourish your neighborhood.</p><span className="impact-disclaimer">Illustrative community preview metrics</span></div><div className="impact-stat"><Sprout /><strong>1,240<span>+</span></strong><span>neighbors connected</span></div><div className="impact-stat"><Recycle /><strong>860<span>kg</span></strong><span>food kept in the loop</span></div><div className="impact-stat"><Heart /><strong>38</strong><span>local partners</span></div></section>
    <section className="section-block page-width"><div className="section-heading"><div><span className="eyebrow">FRESH FROM YOUR NEIGHBORS</span><h2>Good food, just around the corner.</h2><p>These local finds are ready for a new home.</p></div><Link href="/marketplace" className="inline-link">Explore the marketplace <ArrowUpRight size={16} /></Link></div><div className="listing-grid">{previewItems.slice(0, 3).map((item) => <ListingCard key={item.id} item={item} />)}</div></section>
    <section className="community-banner page-width"><div className="community-icon"><MapPin /></div><div><span className="eyebrow">YOUR NEIGHBORHOOD, IN THE LOOP</span><h2>There’s plenty to share.</h2><p>Join your local food-sharing community and turn what’s extra into something meaningful.</p></div><Link className="button button-white" href="/auth">Join the community <ArrowRight size={17} /></Link></section>
  </main>
}
