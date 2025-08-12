import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60">
      <div className="section">
        <div className="flex items-center justify-between py-4">
          <a href="#home" className="font-semibold tracking-tight">Prem Raj Prasad</a>
          <nav className="hidden md:flex gap-6">
            {links.map(l => (
              <a key={l.href} href={l.href} className="text-neutral-300 hover:text-white transition">{l.label}</a>
            ))}
            <a href="#contact" className="px-3 py-1 rounded-full bg-brand-600 hover:bg-brand-500 transition shadow-glow text-sm">Hire Me</a>
          </nav>
          <button className="md:hidden px-3 py-2 border border-neutral-800 rounded-xl" onClick={() => setOpen(v=>!v)} aria-label="Toggle menu">
            ☰
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-neutral-800"
          >
            <div className="section py-4 flex flex-col gap-3">
              {links.map(l => (
                <a key={l.href} href={l.href} className="text-neutral-300 hover:text-white" onClick={()=>setOpen(false)}>{l.label}</a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
