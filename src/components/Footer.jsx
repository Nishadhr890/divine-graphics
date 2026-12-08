import { Printer, MapPin, Phone, Mail, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../whatsapp.js'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
]

const serviceLinks = [
  'Business Card Printing',
  'Brochure & Flyer Design',
  'Banner & Flex Printing',
  'Logo & Brand Identity',
  'Digital & Offset Printing',
  'Social Media Advertising',
]

const socials = [
  // {
  //   label: 'Facebook',
  //   href: '#',
  //   svg: (
  //     <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
  //       <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  //     </svg>
  //   ),
  // },
  // {
  //   label: 'Instagram',
  //   href: '#',
  //   svg: (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
  //       <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
  //       <circle cx="12" cy="12" r="4" />
  //       <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
  //     </svg>
  //   ),
  // },
  // {
  //   label: 'Twitter / X',
  //   href: '#',
  //   svg: (
  //     <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
  //       <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  //     </svg>
  //   ),
  // },
  {
    label: 'LinkedIn',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  // {
  //   label: 'YouTube',
  //   href: '#',
  //   svg: (
  //     <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
  //       <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
  //       <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  //     </svg>
  //   ),
  // },
]

export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#111113] text-gray-400">
      {/* Top CTA bar */}
      <div className="bg-[#f97316]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white font-semibold text-base text-center sm:text-left">
            Ready to elevate your brand? Let&apos;s create something amazing together!
          </p>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-2.5 bg-white text-[#f97316] font-bold rounded-xl text-sm hover:bg-orange-50 transition-colors shadow"
          >
            <MessageCircle size={17} />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-[#f97316] rounded-lg flex items-center justify-center">
                <Printer size={20} className="text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-white font-bold text-base">Divine</span>
                <span className="block text-[#f97316] font-semibold text-xs tracking-widest uppercase">Graphics</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              A Gujarat-based full-service printing and advertising agency delivering premium print, branding, and creative media solutions since 2016.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-white/5 hover:bg-[#f97316] rounded-lg flex items-center justify-center transition-all duration-200 group text-gray-400 hover:text-white"
                >
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(l.href) }}
                    className="text-gray-500 hover:text-[#f97316] text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#f97316] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Our Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    onClick={(e) => { e.preventDefault(); scrollTo('#services') }}
                    className="text-gray-500 hover:text-[#f97316] text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#f97316] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#f97316] mt-0.5 shrink-0" />
                <span className="text-gray-500 text-sm">Divine Graphics, Rajratna Complex, 511, Tagore Rd, near Atul Suzuki, GIDC UdhyogNagar, Bhakti Nagar, Rajkot, Gujarat 360002</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#f97316] shrink-0" />
                <span className="text-gray-500 text-sm">+91 70162 07230</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#f97316] shrink-0" />
                <span className="text-gray-500 text-sm">divinegraphics@gmail.com</span>
              </li>
            </ul>

          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Divine Graphics. All rights reserved. &nbsp;|&nbsp; Rajkot, Gujarat, India
          </p>
         
        </div>
      </div>
    </footer>
  )
}
