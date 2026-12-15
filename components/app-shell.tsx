'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Leaf, Menu, Plus, X } from 'lucide-react'
import { useState } from 'react'
import { AppProvider, useAppContext } from '@/components/app-context'

const navItems = [
  { href: '/inventory', label: 'My pantry' },
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/rescue-hub', label: 'Rescue hub' },
]

function Header() {
  const pathname = usePathname()
  const { role, setRole } = useAppContext()
  const [menuOpen, setMenuOpen] = useState(false)
  const active = (href: string) => pathname === href

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="PantryLoop home"><span className="brand-mark"><Leaf size={19} /></span><span>pantry<span className="brand-light">loop</span></span></Link>
        <button type="button" className="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => <Link key={item.href} href={item.href} className={`nav-link${active(item.href) ? ' active' : ''}`} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
          <Link href="/listings/new" className="nav-list-link" onClick={() => setMenuOpen(false)}><Plus size={16} /> Share food</Link>
          <Link href="/auth" className="nav-signin" onClick={() => setMenuOpen(false)}>Sign in</Link>
          <label className="role-control"><span>Preview as</span><select aria-label="Demo role switcher" value={role} onChange={(event) => setRole(event.target.value as typeof role)}><option value="neighbor">Neighbor</option><option value="ngo">Community org</option><option value="partner">Food partner</option></select></label>
        </nav>
      </div>
    </header>
  )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return <AppProvider><Header />{children}<footer className="site-footer"><Link className="brand footer-brand" href="/"><span className="brand-mark"><Leaf size={17} /></span><span>pantry<span className="brand-light">loop</span></span></Link><p>Good food belongs on a table, not in a bin.</p><span className="footer-note">A neighborhood preview · San Francisco</span></footer></AppProvider>
}
