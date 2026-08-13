import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Mail, ArrowRight, Search, Loader2 } from 'lucide-react'
import { api } from '../../services/api.js'
import SEOMeta from '../../seomanagement/SEOMeta'

const Blog = () => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        setLoading(true)
        const data = await api.blogs.getAll()
        setBlogs(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadBlogs()
  }, [])

  // Define category filter options matching the categories of Gaurya Insights
  const categories = ['All', 'Service Launch', 'Payment Gateway', 'SaaS Solutions', 'Security', 'Technical Update']

  // Filter items based on active category and search query
  const filteredItems = blogs.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Framer Motion Animation Variants
  const cardVariants = {
    initial: { opacity: 0, y: 25 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.3 } }
  }

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-[#0f223d] selection:bg-[#ff5a1f]/20 font-montserrat">
      <SEOMeta
        title="FinTech Insights & B2B Technology Blog | Gaurya Technologies"
        description="Read expert articles on AePS technology, domestic money transfer APIs, NBFC software trends, payment security, and SaaS portal engineering from Gaurya Technologies."
        keywords="fintech blog India, AePS technology insights, DMT API updates, NBFC lending software news, SaaS portal engineering, B2B payment blog, digital banking trends India, Gaurya Technologies blog"
        ogTitle="FinTech Insights & Engineering Blog | Gaurya Technologies"
        ogDescription="Stay ahead in payments and enterprise fintech with in-depth articles on AePS, DMT, SaaS engineering, cybersecurity, and API development from Gaurya Technologies."
        schema={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": "Gaurya Technologies – FinTech & Engineering Insights",
          "description": "Expert blogs on B2B payment portals, AePS infrastructure, NBFC SaaS platforms, API security, and digital banking.",
          "publisher": {
            "@type": "Organization",
            "name": "Gaurya Technologies",
            "logo": { "@type": "ImageObject", "url": "https://gauryatechnologies.com/logo.png" }
          }
        }}
      />

      {/* ── 1. HERO BANNER SECTION ── */}
      <section className="relative pt-[110px] sm:pt-44 lg:pt-52 pb-16 sm:pb-36 md:pb-44 overflow-hidden text-white bg-[#0a192f]">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 z-[1] bg-cover bg-center bg-no-repeat opacity-45"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2000')` }}
        />
        {/* Grayish-Slate to Dark Navy Gradient Overlay exactly matching the mockup */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#3a4f66]/90 via-[#1c2e47]/94 to-[#09121f]/97 z-[2]" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-[10] text-center space-y-6 w-full">
          {/* Heading Logo styled like the Mockup with vivid pumpkin orange (#ff5a1f) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-2 inline-flex items-center flex-wrap justify-center gap-3">
              Gaurya
              <span className="bg-[#ff5a1f] text-white px-5 py-2 rounded-xl font-black uppercase text-3xl sm:text-4xl md:text-5xl shadow-[0_0_25px_rgba(255,90,31,0.45)]">
                Journal
              </span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base font-normal max-w-2xl mx-auto leading-relaxed mt-4">
              Explore our latest engineering breakthroughs in payment gateway APIs, secure AEPS platforms, and enterprise fintech integrations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── 2. FILTER PILLS & SEARCH BAR ── */}
      <div className="bg-white border-b border-gray-150 py-6 px-6 relative z-[20] shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">

          {/* Filter Pills with Vivid Orange Highlights */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] font-extrabold uppercase tracking-wider px-4 py-2 rounded-full border transition-all duration-300 ${activeCategory === cat
                  ? 'bg-[#ff5a1f] text-white border-[#ff5a1f] shadow-md shadow-orange-600/10'
                  : 'bg-[#f8fafc] text-[#0f223d]/80 border-slate-100/80 hover:bg-[#ff5a1f]/5 hover:text-[#ff5a1f]'
                  }`}
              >
                {cat === 'All' ? 'All Articles' : cat}
              </button>
            ))}
          </div>

          {/* Search Box Widget */}
          <div className="relative max-w-xs w-full">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#f8fafc] border border-slate-100/80 rounded-full font-bold text-xs focus:outline-none focus:border-[#ff5a1f] focus:bg-white transition-all text-[#0f223d]"
            />
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

        </div>
      </div>

      {/* ── 3. MAIN DUAL COLUMN CONTENT AREA ── */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-start">

          {/* Left Column: Grid list of cards (Span 8) */}
          <div className="lg:col-span-8 space-y-8">
            {loading ? (
              <div className="bg-white rounded-[2rem] border border-gray-150 p-16 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-8 h-8 text-[#ff5a1f] animate-spin" />
                <p className="font-extrabold text-sm">Loading articles...</p>
              </div>
            ) : error ? (
              <div className="bg-white rounded-[2rem] border border-red-200 p-12 text-center text-red-500">
                <p className="font-extrabold text-sm mb-2">Error Loading Articles</p>
                <p className="text-xs">{error}</p>
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="bg-white rounded-[2rem] border border-gray-150 p-12 text-center text-slate-400">
                <p className="font-extrabold text-sm mb-2">No Articles Found</p>
                <p className="text-xs">Try selecting a different filter or expanding your search parameters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      variants={cardVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      layout
                      className="bg-white rounded-[2rem] overflow-hidden shadow-md shadow-slate-100/50 hover:shadow-xl border border-gray-150 p-6 md:p-7 flex flex-col justify-between group transition-all duration-300 min-h-[460px]"
                    >
                      <div>
                        {/* Curved Corner Thumbnail */}
                        <div className="aspect-[4/3] rounded-[1.6rem] overflow-hidden mb-6 relative border border-slate-100">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>

                        {/* Metadata Tag Row */}
                        <div className="flex flex-wrap items-center gap-1.5 text-[9px] uppercase tracking-widest font-black text-slate-400 mb-3">
                          <span className="text-[#ff5a1f] font-black">{item.category}</span>
                          <span>•</span>
                          <span>{item.date}</span>
                          <span>•</span>
                          <span>By {item.author}</span>
                        </div>

                        {/* Heading */}
                        <h3 className="font-bold text-base md:text-lg text-[#0f223d] leading-snug mb-3 group-hover:text-[#ff5a1f] transition-colors" style={{ fontFamily: 'Georgia, serif' }}>
                          {item.title}
                        </h3>

                        {/* Text Snippet Excerpt */}
                        <p className="text-slate-500 text-xs md:text-[13px] leading-relaxed mb-6 font-medium">
                          {item.desc}
                        </p>
                      </div>

                      {/* Read Link styled like reference (Dark link text + Orange square trailing badge) */}
                      <Link
                        to={`/blog/${item.slug || item.id}`}
                        className="text-[#0f223d] font-bold text-[11px] uppercase tracking-widest flex items-center gap-1.5 hover:text-[#ff5a1f] transition-colors group-hover:translate-x-1.5 transition-transform duration-300 w-fit"
                      >
                        Read Article <span className="text-[#ff5a1f] font-mono text-[9px] -mt-0.5">■</span>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Right Column: Widgets Sidebar (Span 4) */}
          <aside className="lg:col-span-4 space-y-6">

            {/* Widget 1: Newsletter Signup Form */}
            <div className="bg-white border border-gray-150 rounded-[2rem] p-7 md:p-8 shadow-sm flex flex-col gap-4">
              <h4 className="font-bold text-lg text-[#0f223d]" style={{ fontFamily: 'Georgia, serif' }}>
                Expertise, Weekly.
              </h4>
              <p className="text-slate-500 text-xs md:text-[13px] leading-relaxed font-medium">
                The fintech landscape changes rapidly. Our weekly newsletters analyze the industry to offer actionable code architectures and security insights.
              </p>

              <div className="space-y-3 mt-2">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Your work email"
                    className="w-full pl-10 pr-4 py-3 bg-[#f8fafc] border border-slate-100/60 rounded-2xl font-bold text-xs focus:outline-none focus:border-[#ff5a1f] focus:bg-white transition-all text-[#0f223d]"
                  />
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>

                <button className="w-full py-4.5 bg-[#0f223d] hover:bg-[#152e52] text-white rounded-2xl font-extrabold uppercase text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-[#0f223d]/10">
                  Analyze My Costs <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Widget 2: Recent Posts with Crop Thumbnails */}
            <div className="bg-white border border-gray-150 rounded-[2rem] p-7 md:p-8 shadow-sm">
              <h4 className="font-bold text-xs uppercase tracking-widest text-[#0f223d] border-b border-gray-100 pb-3 mb-5">
                RECENT POSTS
              </h4>
              <div className="space-y-4">
                {blogs.slice(0, 4).map((post) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.slug || post.id}`}
                    className="flex gap-3.5 items-center group cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-gray-100/80">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="min-w-0">
                      <h5 className="font-bold text-xs text-[#0f223d] group-hover:text-[#ff5a1f] transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h5>
                      <span className="text-[10px] text-gray-400 font-extrabold block mt-0.5">{post.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Widget 3: Popular Tags */}
            <div className="bg-white border border-gray-150 rounded-[2rem] p-7 md:p-8 shadow-sm">
              <h4 className="font-bold text-xs uppercase tracking-widest text-[#0f223d] border-b border-gray-100 pb-3 mb-4">
                POPULAR TAGS
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  '#FinTech',
                  '#PaymentGateway',
                  '#SaaSPlatform',
                  '#Cybersecurity',
                  '#CloudHosting',
                  '#APIs',
                  '#Integration',
                  '#WebDev'
                ].map((tag, idx) => (
                  <span
                    key={idx}
                    onClick={() => {
                      setSearchQuery(tag.replace('#', ''))
                      setActiveCategory('All')
                    }}
                    className="bg-slate-50 border border-slate-100/60 text-slate-500 font-extrabold text-[10px] px-3.5 py-1.5 rounded-full hover:bg-slate-100 cursor-pointer transition-all uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </aside>

        </div>
      </main>

    </div>
  )
}

export default Blog

