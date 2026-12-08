import { useState } from 'react'

const categories = ['All', 'Business Cards', 'Brochures', 'Banners', 'Branding', 'Advertising', 'Printing', 'Web Development']

const projects = [
  {
    id: 1,
    title: 'Premium Business Card Set',
    category: 'Business Cards',
    img: '/images/business-card-design.svg',
    tag: 'Matte Finish',
  },
  {
    id: 2,
    title: 'Real Estate Brochure Design',
    category: 'Brochures',
    img: '/images/real-estate-brochure.jpg',
    tag: 'Property Listing',
  },
  {
    id: 3,
    title: 'Outdoor Billboard Signage',
    category: 'Banners',
    img: '/images/banner.jpg',
    tag: 'Street Signage',
  },
  {
    id: 4,
    title: 'Beauty Brand Identity System',
    category: 'Branding',
    img: '/images/branding.jpg',
    tag: 'Brand Strategy',
  },
  {
    id: 5,
    title: 'Social Media Ad Campaign',
    category: 'Advertising',
    img: '/images/social-ad-campaign.svg',
    tag: 'Digital Ad',
  },
  {
    id: 6,
    title: 'Corporate Business Cards',
    category: 'Business Cards',
    img: '/images/corporate-business-card.svg',
    tag: 'Corporate Identity',
  },
  {
    id: 7,
    title: 'Poster Art Collection',
    category: 'Advertising',
    img: '/images/poster.jpg',
    tag: 'Printed Posters',
  },
  {
    id: 8,
    title: 'Health Education Brochure',
    category: 'Brochures',
    img: '/images/pharma-brochure.jpg',
    tag: 'Patient Information',
  },
  {
    id: 9,
    title: 'Digital Campaign Design',
    category: 'Advertising',
    img: '/images/graphic-design.jpg',
    tag: 'Creative Layout',
  },
  {
    id: 10,
    title: 'Offset Print Production',
    category: 'Printing',
    img: '/images/printing.jpg',
    tag: 'Press Production',
  },
  {
    id: 11,
    title: 'Product Packaging Design',
    category: 'Branding',
    img: '/images/packaging.jpg',
    tag: 'Box Packaging',
  },
  {
    id: 12,
    title: 'School Admissions Flyer',
    category: 'Brochures',
    img: '/images/education-institute-flyer.svg',
    tag: 'Education',
  },
  {
    id: 13,
    title: 'Full-Stack Web Application Development',
    category: 'Web Development',
    img: '/images/graphic-design.jpg',
    tag: 'React.js & API Integration',
  },
]

export default function Portfolio() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#f97316]" />
            <span className="text-[#f97316] text-sm font-semibold tracking-widest uppercase">Our Work</span>
            <div className="h-px w-10 bg-[#f97316]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1c1c1e] mb-4">
            Our <span className="text-[#f97316]">Portfolio</span>
          </h2>
          <p className="text-gray-500 text-base">
            A showcase of our recent printing, branding, and advertising projects delivered with precision and creativity.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                active === cat
                  ? 'bg-[#f97316] text-white shadow-md shadow-orange-400/30'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1e]/90 via-[#1c1c1e]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="inline-block bg-[#f97316] text-white text-xs font-semibold px-2.5 py-1 rounded-full mb-2 w-fit">
                  {project.tag}
                </span>
                <h3 className="text-white font-bold text-sm leading-tight">{project.title}</h3>
                <p className="text-gray-400 text-xs mt-0.5">{project.category}</p>
              </div>

              {/* Category chip (always visible) */}
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#1c1c1e] text-xs font-semibold px-2.5 py-1 rounded-full">
                {project.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

