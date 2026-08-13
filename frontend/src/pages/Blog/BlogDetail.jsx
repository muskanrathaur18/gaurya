import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Mail, Calendar, User, Tag, Clock, ArrowRight, Loader2 } from 'lucide-react'
import { api } from '../../services/api.js'
import SEOMeta from '../../seomanagement/SEOMeta'

const BlogDetail = () => {
    const { slug } = useParams()
    const [article, setArticle] = useState(null)
    const [recentBlogs, setRecentBlogs] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const loadArticleAndRecent = async () => {
            try {
                setLoading(true)
                const articleData = await api.blogs.getBySlug(slug)
                setArticle(articleData)

                const allBlogs = await api.blogs.getAll()
                setRecentBlogs(allBlogs.filter(item => item.slug !== slug).slice(0, 3))
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        loadArticleAndRecent()
    }, [slug])

    if (loading) {
        return (
            <div className="min-h-screen bg-[#f7f8fa] flex flex-col items-center justify-center py-20 px-6 font-montserrat">
                <Loader2 className="w-8 h-8 text-[#ff5a1f] animate-spin" />
                <p className="font-extrabold text-sm mt-3 text-slate-500">Loading article details...</p>
            </div>
        )
    }

    if (error || !article) {
        return (
            <div className="min-h-screen bg-[#f7f8fa] flex flex-col items-center justify-center py-20 px-6 font-montserrat">
                <h2 className="text-2xl font-black text-[#0f223d] mb-4">
                    {error ? 'Error Loading Article' : 'Article Not Found'}
                </h2>
                {error && <p className="text-slate-500 text-xs mb-6 max-w-sm text-center">{error}</p>}
                <Link to="/blog" className="text-[#ff5a1f] font-extrabold flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to Journal
                </Link>
            </div>
        )
    }

    const subheading = article.subheading || 'FinTech Engineering Insights & Updates'
    const paragraphs = article.paragraphs || [
        'Gaurya Technologies consistently tracks service launches, system engineering upgrades, compliance checklists, and digital payment growth. We aim to offer reliable micro-banking solutions.',
        'For more details regarding our services, technical specs, or to schedule a demo of our customized payment system, please reach out to our corporate headquarters.'
    ]
    const highlight = article.highlight || 'Delivering secure, scalable, and future-proof digital payment workflows.'

    return (
        <div className="min-h-screen bg-[#f7f8fa] text-[#0f223d] selection:bg-[#ff5a1f]/20 font-montserrat">
            <SEOMeta
                title={`${article.title} | Gaurya Technologies`}
                description={article.desc.length > 155 ? article.desc.slice(0, 152) + '...' : article.desc}
                keywords={`${article.category}, fintech blog India, ${article.title.split(' ').slice(0, 4).join(' ')}, Gaurya Technologies, B2B payment insights`}
                ogTitle={article.title}
                ogDescription={article.desc}
                ogImage={article.image}
                ogType="article"
                schema={{
                    "@context": "https://schema.org",
                    "@type": "BlogPosting",
                    "headline": article.title,
                    "description": article.desc,
                    "image": article.image,
                    "datePublished": article.date,
                    "dateModified": article.date,
                    "author": {
                        "@type": "Organization",
                        "name": article.author || "Gaurya Technologies"
                    },
                    "publisher": {
                        "@type": "Organization",
                        "name": "Gaurya Technologies",
                        "logo": { "@type": "ImageObject", "url": "https://gauryatechnologies.com/logo.png" }
                    },
                    "mainEntityOfPage": {
                        "@type": "WebPage",
                        "@id": `https://gauryatechnologies.com/blog/${article.slug}`
                    },
                    "breadcrumb": {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://gauryatechnologies.com" },
                            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://gauryatechnologies.com/blog" },
                            { "@type": "ListItem", "position": 3, "name": article.title }
                        ]
                    }
                }}
            />

            {/* ── 1. HERO BANNER SECTION ── */}
            <section className="relative pt-44 lg:pt-52 pb-36 md:pb-44 overflow-hidden text-white bg-[#0a192f]">
                {/* Background Image with Overlay */}
                <div
                    className="absolute inset-0 z-[1] bg-cover bg-center bg-no-repeat opacity-30"
                    style={{ backgroundImage: `url('${article.image}')` }}
                />
                {/* Fading Slate-to-Navy Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#3a4f66]/90 via-[#1c2e47]/94 to-[#09121f]/97 z-[2]" />

                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-[10] text-center space-y-6">
                    <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-350 select-none pb-2">
                        <Link to="/" className="hover:text-[#ff5a1f] transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/blog" className="hover:text-[#ff5a1f] transition-colors">Journal</Link>
                        <span>/</span>
                        <span className="text-white truncate max-w-[200px]">{article.title}</span>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-4 max-w-4xl mx-auto"
                    >
                        {/* Category tag */}
                        <span className="inline-block bg-[#ff5a1f]/10 border border-[#ff5a1f]/35 text-[#ff5a1f] px-3.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest">
                            {article.category}
                        </span>

                        {/* Main Title heading inside Hero */}
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mt-3">
                            {article.title}
                        </h1>

                        {/* Metadatabar inside Hero */}
                        <div className="flex flex-wrap items-center justify-center gap-5 text-slate-300 text-xs font-semibold pt-4">
                            <span className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4 text-[#ff5a1f]" /> {article.date}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <User className="w-4 h-4 text-[#ff5a1f]" /> By {article.author}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4 text-[#ff5a1f]" /> 5 Min Read
                            </span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── 2. DUAL COLUMN DETAILS VIEW ── */}
            <main className="max-w-7xl mx-auto px-6 md:px-12 py-16">
                <div className="grid lg:grid-cols-12 gap-10 items-start">

                    {/* Left Column: Rich Article Details (Span 8) */}
                    <article className="lg:col-span-8 bg-white border border-gray-150 rounded-[2.2rem] p-6 sm:p-10 shadow-sm space-y-8">

                        {/* Top Featured Detail Banner Image */}
                        <div className="rounded-[1.8rem] overflow-hidden max-h-[460px] border border-slate-100/50 shadow-sm relative z-10">
                            <img
                                src={article.image}
                                alt={article.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Description introduction */}
                        <p className="text-[#0f223d] text-base md:text-lg font-bold leading-relaxed border-l-4 border-[#ff5a1f] pl-4 md:pl-5">
                            {article.desc}
                        </p>

                        {/* Sub-header and formatted paragraphs */}
                        <div className="space-y-6">
                            <h3 className="text-xl md:text-2xl font-black text-[#0f223d] tracking-tight pt-2" style={{ fontFamily: 'Georgia, serif' }}>
                                {subheading}
                            </h3>

                            {paragraphs.map((para, i) => (
                                <p key={i} className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                                    {para}
                                </p>
                            ))}
                        </div>

                        {/* Callout/Highlight container block */}
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8 quote-block relative">
                            <span className="absolute top-4 left-4 text-4xl text-[#ff5a1f]/20 font-black font-serif shrink-0 select-none">“</span>
                            <p className="text-[#0f223d] text-xs sm:text-sm font-semibold italic pl-6 leading-relaxed">
                                {highlight}
                            </p>
                        </div>

                        {/* Footer Back navigation details */}
                        <div className="border-t border-gray-100 pt-8 flex items-center justify-between">
                            <Link
                                to="/blog"
                                className="text-[#0f223d] font-extrabold text-xs uppercase tracking-widest flex items-center gap-2 hover:text-[#ff5a1f] transition-all"
                            >
                                <ArrowLeft className="w-4 h-4 text-[#ff5a1f]" /> Back to Articles
                            </Link>

                            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">
                                Gaurya Journal Group • 2026
                            </span>
                        </div>

                    </article>

                    {/* Right Column: Widgets Sidebar (Span 4) */}
                    <aside className="lg:col-span-4 space-y-6">

                        {/* Button to go back directly */}
                        <Link
                            to="/blog"
                            className="w-full py-4.5 bg-[#ff5a1f] hover:bg-[#e04c16] text-white rounded-2xl font-extrabold uppercase text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-orange-600/10"
                        >
                            <ArrowLeft className="w-4 h-4" /> Explore All Journal
                        </Link>

                        {/* Widget 1: Newsletter Signup Form */}
                        <div className="bg-white border border-gray-150 rounded-[2rem] p-7 md:p-8 shadow-sm flex flex-col gap-4">
                            <h4 className="font-bold text-lg text-[#0f223d]" style={{ fontFamily: 'Georgia, serif' }}>
                                Expertise, Weekly.
                            </h4>
                            <p className="text-slate-500 text-xs md:text-[13px] leading-relaxed font-medium">
                                The fintech landscape changes rapidly. Our weekly newsletters analyze the industry to offer actionable code architectures and security insights.
                            </p>

                            <div className="space-y-3 mt-2">
                                <input
                                    type="email"
                                    placeholder="Your work email"
                                    className="w-full pl-10 pr-4 py-3 bg-[#f8fafc] border border-slate-100/60 rounded-2xl font-bold text-xs focus:outline-none focus:border-[#ff5a1f] focus:bg-white transition-all text-[#0f223d]"
                                />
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
                                {recentBlogs.map((post) => (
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

                    </aside>

                </div>
            </main>

        </div>
    )
}

export default BlogDetail

