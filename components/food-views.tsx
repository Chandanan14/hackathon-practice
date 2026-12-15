'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, Bell, Check, Filter, Leaf, Search, ShieldCheck, Sprout, Users, UtensilsCrossed } from 'lucide-react'
import { ClaimDialog, ListingCard } from '@/components/listing-card'
import { expiryLabel, pantryInventory, previewItems, type PantryItem } from '@/lib/pantry-data'

export function MarketplaceView() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All food')
  const [selected, setSelected] = useState<PantryItem | null>(null)
  const categories = ['All food', ...Array.from(new Set(previewItems.map((item) => item.category)))]
  const items = useMemo(() => previewItems.filter((item) => (category === 'All food' || item.category === category) && `${item.name} ${item.location} ${item.donor}`.toLowerCase().includes(query.toLowerCase())), [category, query])
  return <main className="page-width app-page"><div className="page-heading"><div><span className="eyebrow">YOUR NEIGHBORHOOD PANTRY</span><h1>Find something good.</h1><p>Local food shared by neighbors and businesses near you.</p></div><Link className="button button-primary" href="/listings/new">Share food <ArrowRight size={16} /></Link></div>
    <div className="market-tools"><label className="search-box"><Search size={18} /><input aria-label="Search food listings" placeholder="Search food or neighborhood" value={query} onChange={(event) => setQuery(event.target.value)} /></label><div className="category-filter" role="group" aria-label="Filter by food category"><Filter size={16} />{categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={category === item ? 'filter-chip active' : 'filter-chip'} aria-pressed={category === item}>{item}</button>)}</div></div>
    <div className="results-note"><span>{items.length} things to share</span><span><span className="online-dot" /> Within 2 miles of Mission District</span></div>
    {items.length ? <div className="listing-grid">{items.map((item) => <ListingCard key={item.id} item={item} onClaim={setSelected} />)}</div> : <div className="empty-state"><div className="empty-icon"><Search /></div><h2>No matches just yet</h2><p>Try another food or neighborhood, or check back soon.</p><button className="button button-outline" onClick={() => { setQuery(''); setCategory('All food') }}>Clear filters</button></div>}
    <ClaimDialog key={selected?.id ?? 'closed'} item={selected} onClose={() => setSelected(null)} />
  </main>
}

export function InventoryView() {
  const [filter, setFilter] = useState('Everything')
  const urgency = pantryInventory.filter((item) => item.expiresInDays <= 2).length
  const filtered = pantryInventory.filter((item) => filter === 'Everything' || (filter === 'Use soon' ? item.expiresInDays <= 2 : item.expiresInDays > 2))
  return <main className="page-width app-page"><div className="page-heading"><div><span className="eyebrow">YOUR PERSONAL PANTRY</span><h1>Make the most of what you have.</h1><p>A little heads-up today can save good food tomorrow.</p></div><Link href="/listings/new" className="button button-primary"><Leaf size={16} /> Share an extra</Link></div>
    <div className="pantry-summary"><div className="pantry-summary-icon"><Sprout /></div><div className="summary-copy"><strong>{pantryInventory.length} items in your pantry</strong><span>{urgency} {urgency === 1 ? 'item is' : 'items are'} ready to use soon</span></div><div className="summary-tip"><Bell size={17} /><span>We’ll remind you when something needs love.<br /><small>Reminder notifications connect with your account service.</small></span></div></div>
    <div className="subnav-row"><div><button className={`tab-button ${filter === 'Everything' ? 'selected' : ''}`} onClick={() => setFilter('Everything')}>Everything <span>{pantryInventory.length}</span></button><button className={`tab-button ${filter === 'Use soon' ? 'selected' : ''}`} onClick={() => setFilter('Use soon')}>Use soon <span>{urgency}</span></button><button className={`tab-button ${filter === 'Plenty of time' ? 'selected' : ''}`} onClick={() => setFilter('Plenty of time')}>Plenty of time</button></div><span className="demo-label">SAMPLE PANTRY</span></div>
    <div className="inventory-list">{filtered.map((item) => { const expiry = expiryLabel(item.expiresInDays); return <article className="inventory-row" key={item.id}><div className={`inventory-thumb food-${item.image}`} aria-hidden="true"><UtensilsCrossed size={20} /></div><div className="inventory-item"><h3>{item.name}</h3><span>{item.quantity} · {item.category}</span></div><div className="inventory-expiry"><span className={`expiry-badge ${expiry.tone}`}>{expiry.label}</span><small>{item.expiresInDays <= 0 ? 'Past its best today' : `Added 2 days ago`}</small></div><Link className="inline-link inventory-action" href="/listings/new">Share <ArrowRight size={15} /></Link></article> })}</div>
    <div className="info-note"><ShieldCheck size={18} /><p>Your pantry is private to you. This sample data is only shown in the preview and isn’t saved.</p></div>
  </main>
}

const partners = [{ name: 'Mission Community Fridge', type: 'Community fridge', distance: '0.6 mi', slots: 'Accepting donations today', initials: 'MC' }, { name: 'The Daily Bread Project', type: 'Food rescue nonprofit', distance: '1.1 mi', slots: 'Pickup window · 2–5 pm', initials: 'DB' }, { name: 'Sunrise Family Center', type: 'Community pantry', distance: '1.8 mi', slots: 'Accepting donations tomorrow', initials: 'SF' }]

export function RescueHubView() {
  const [joined, setJoined] = useState<string[]>([])
  return <main className="page-width app-page"><div className="page-heading"><div><span className="eyebrow">COMMUNITY RESCUE NETWORK</span><h1>Good food does more together.</h1><p>Connect with local organizations turning surplus into support.</p></div><Link className="button button-primary" href="/listings/new">Offer a donation <ArrowRight size={16} /></Link></div>
    <section className="hub-feature"><div className="hub-feature-mark"><Users /></div><div className="hub-feature-copy"><span className="eyebrow">FOR COMMUNITY ORGANIZATIONS</span><h2>Make every pickup count.</h2><p>Coordinate with nearby food donors and keep more fresh food moving to the people who need it.</p><Link href="/auth" className="inline-link">Register your organization <ArrowRight size={15} /></Link></div><div className="hub-feature-stat"><strong>12</strong><span>sample pickups<br />looking for partners</span></div></section>
    <div className="section-heading hub-heading"><div><span className="eyebrow">NEARBY ORGANIZATIONS</span><h2>Meet your local food heroes.</h2></div><span className="location-pill">Mission District · 2 mi</span></div>
    <div className="partner-grid">{partners.map((partner) => { const isJoined = joined.includes(partner.name); return <article className="partner-card" key={partner.name}><div className="partner-top"><div className="partner-avatar">{partner.initials}</div><span className="partner-distance">{partner.distance}</span></div><h3>{partner.name}</h3><span className="partner-type">{partner.type}</span><div className="partner-status"><span className="online-dot" />{partner.slots}</div><button className={isJoined ? 'button button-confirmed' : 'button button-outline partner-join'} type="button" onClick={() => setJoined((current) => isJoined ? current.filter((name) => name !== partner.name) : [...current, partner.name])}>{isJoined ? <><Check size={15} /> Connected in preview</> : 'Connect with them'}</button></article> })}</div>
    <div className="info-note"><ShieldCheck size={18} /><p>Organization connections shown here are preview interactions only; no requests are sent.</p></div>
  </main>
}
