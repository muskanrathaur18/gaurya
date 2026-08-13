import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Plus,
    Edit2,
    Trash2,
    LogOut,
    RefreshCw,
    User,
    FileText,
    Image,
    Tag,
    Clock,
    X,
    ChevronLeft,
    Layout,
    Users,
    Search,
    Link,
    Upload,
    Loader2
} from 'lucide-react'
import { api } from '../../services/api.js'

export default function Dashboard() {
    const [blogs, setBlogs] = useState([])
    const [footerData, setFooterData] = useState({ offices: [], phones: [] })
    const [partners, setPartners] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                setLoading(true)
                const [blogsData, footerSettings, partnersData] = await Promise.all([
                    api.blogs.getAll(),
                    api.footer.get(),
                    api.partners.getAll()
                ])
                setBlogs(blogsData)
                setFooterData({
                    ...footerSettings,
                    offices: footerSettings.offices || [],
                    phones: footerSettings.phones || []
                })
                setPartners(partnersData)
            } catch (err) {
                console.error("Dashboard mount loading error", err)
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        loadDashboardData()
    }, [])

    const [footerSuccessMsg, setFooterSuccessMsg] = useState('')
    const [backupFooterData, setBackupFooterData] = useState(null)
    const [isEditingIntro, setIsEditingIntro] = useState(false)
    const [isEditingSocials, setIsEditingSocials] = useState(false)
    const [isEditingTouch, setIsEditingTouch] = useState(false)

    const startEdit = (section) => {
        setBackupFooterData({
            ...footerData,
            offices: footerData.offices ? footerData.offices.map(o => ({ ...o })) : [],
            phones: footerData.phones ? footerData.phones.map(p => ({ ...p })) : []
        })
        if (section === 'intro') setIsEditingIntro(true)
        if (section === 'socials') setIsEditingSocials(true)
        if (section === 'touch') setIsEditingTouch(true)
    }

    const cancelEdit = (section) => {
        if (backupFooterData) {
            if (section === 'intro') {
                setFooterData(prev => ({
                    ...prev,
                    description: backupFooterData.description,
                    copyright: backupFooterData.copyright
                }))
                setIsEditingIntro(false)
            }
            if (section === 'socials') {
                setFooterData(prev => ({
                    ...prev,
                    facebookUrl: backupFooterData.facebookUrl,
                    instagramUrl: backupFooterData.instagramUrl,
                    linkedinUrl: backupFooterData.linkedinUrl
                }))
                setIsEditingSocials(false)
            }
            if (section === 'touch') {
                setFooterData(prev => ({
                    ...prev,
                    address: backupFooterData.address,
                    mumbaiAddress: backupFooterData.mumbaiAddress,
                    ludhianaAddress: backupFooterData.ludhianaAddress,
                    offices: backupFooterData.offices ? [...backupFooterData.offices] : [],
                    phones: backupFooterData.phones ? [...backupFooterData.phones] : [],
                    primaryEmail: backupFooterData.primaryEmail,
                    salesEmail: backupFooterData.salesEmail,
                    primaryPhone: backupFooterData.primaryPhone,
                    landlinePhone: backupFooterData.landlinePhone
                }))
                setIsEditingTouch(false)
            }
        }
    }

    // Partners States
    const [partnersSuccessMsg, setPartnersSuccessMsg] = useState('')
    const [partnersSearchQuery, setPartnersSearchQuery] = useState('')
    const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false)
    const [partnerEditingIndex, setPartnerEditingIndex] = useState(null)
    const [partnerModalForm, setPartnerModalForm] = useState({
        name: '',
        sector: '',
        desc: '',
        logo: ''
    })

    // Tab switching: 'blogs', 'footer', or 'partners'
    const [activeTab, setActiveTab] = useState('blogs')

    // UI Layout states
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [isAdding, setIsAdding] = useState(false)
    const [editId, setEditId] = useState(null)

    // Form state
    const [formData, setFormData] = useState({
        title: '',
        category: 'Service Launch',
        image: '',
        author: 'Gaurya Admin',
        desc: '',
        subheading: '',
        paragraphs: '',
        highlight: '',
        date: ''
    })

    const navigate = useNavigate()

    const handleLogout = () => {
        navigate('/login')
    }

    const generateSlug = (title) => {
        return title
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '')
    }

    const handleStartAdd = () => {
        setIsAdding(true)
        setEditId(null)
        setFormData({
            title: '',
            category: 'Service Launch',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
            author: 'Gaurya Admin',
            desc: '',
            subheading: '',
            paragraphs: '',
            highlight: 'Delivering secure, scalable, and future-proof digital payment workflows.',
            date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
        })
    }

    const handleStartEdit = (blog) => {
        setIsAdding(false)
        setEditId(blog.id)
        setFormData({
            title: blog.title,
            category: blog.category || 'Service Launch',
            image: blog.image,
            author: blog.author || 'Gaurya Admin',
            desc: blog.desc || '',
            subheading: blog.subheading || '',
            paragraphs: Array.isArray(blog.paragraphs) ? blog.paragraphs.join('\n\n') : (typeof blog.paragraphs === 'string' ? blog.paragraphs : ''),
            highlight: blog.highlight || '',
            date: blog.date || ''
        })
    }

    const handleSave = (e) => {
        e.preventDefault()
        if (!formData.title || !formData.desc || !formData.subheading) {
            alert('Please fill out all required fields (Title, Excerpt/Description, Subheading).')
            return
        }

        const slug = generateSlug(formData.title)
        const parsedParagraphs = formData.paragraphs
            .split('\n')
            .map(p => p.trim())
            .filter(Boolean)

        const postData = {
            slug: slug,
            image: formData.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
            title: formData.title,
            desc: formData.desc,
            category: formData.category,
            date: formData.date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
            author: formData.author || 'Gaurya Admin',
            subheading: formData.subheading,
            paragraphs: parsedParagraphs,
            highlight: formData.highlight || 'Delivering secure, scalable, and future-proof digital payment workflows.'
        }

        const saveBlogAsync = async () => {
            try {
                if (editId === null) {
                    const created = await api.blogs.create(postData)
                    setBlogs([created, ...blogs])
                    setIsAdding(false)
                } else {
                    const updated = await api.blogs.update(editId, postData)
                    setBlogs(blogs.map(b => b.id === editId ? updated : b))
                    setEditId(null)
                }
            } catch (err) {
                alert('Failed to save blog post: ' + err.message)
            }
        }
        saveBlogAsync()
    }

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to permanently delete this article?')) {
            try {
                await api.blogs.delete(id)
                setBlogs(blogs.filter(b => b.id !== id))
            } catch (err) {
                alert('Failed to delete blog post: ' + err.message)
            }
        }
    }

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#F3F4F6',
            fontFamily: 'Montserrat, sans-serif',
            color: '#0F223D',
            display: 'flex',
            overflow: 'hidden'
        }}>

            {/* Sidebar */}
            <div style={{
                width: sidebarOpen ? '260px' : '80px',
                backgroundColor: '#0F223D',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                borderRight: '1px solid rgba(255, 255, 255, 0.05)',
                zIndex: 10,
                position: 'relative'
            }}>
                {/* Sidebar Header */}
                <div style={{
                    padding: '24px 20px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #ff5a1f 0%, #db3b00 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        flexShrink: 0
                    }}>
                        G
                    </div>
                    {sidebarOpen && (
                        <span style={{ fontSize: '0.88rem', fontWeight: 900, letterSpacing: '0.05em' }}>
                            GAURYA <span style={{ color: '#ff5a1f' }}>portal</span>
                        </span>
                    )}
                </div>

                {/* Navigation Items (Switching between Blogs and Footer) */}
                <div style={{ padding: '24px 12px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                    <button
                        onClick={() => { setActiveTab('blogs'); setIsAdding(false); setEditId(null); }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '14px',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: 'none',
                            cursor: 'pointer',
                            width: '100%',
                            textAlign: 'left',
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 700,
                            fontSize: '0.82rem',
                            backgroundColor: activeTab === 'blogs' ? '#ff5a1f' : 'transparent',
                            color: activeTab === 'blogs' ? '#ffffff' : '#a0aec0',
                            justifyContent: sidebarOpen ? 'flex-start' : 'center',
                            transition: 'all 0.2s'
                        }}
                    >
                        <FileText size={18} style={{ color: activeTab === 'blogs' ? '#ffffff' : '#a0aec0' }} />
                        {sidebarOpen && 'Blogs'}
                    </button>

                    <button
                        onClick={() => setActiveTab('footer')}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '14px',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: 'none',
                            cursor: 'pointer',
                            width: '100%',
                            textAlign: 'left',
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 700,
                            fontSize: '0.82rem',
                            backgroundColor: activeTab === 'footer' ? '#ff5a1f' : 'transparent',
                            color: (activeTab === 'footer' ? '#ffffff' : '#a0aec0'),
                            justifyContent: sidebarOpen ? 'flex-start' : 'center',
                            transition: 'all 0.2s'
                        }}
                    >
                        <Layout size={18} style={{ color: activeTab === 'footer' ? '#ffffff' : '#a0aec0' }} />
                        {sidebarOpen && 'Footer'}
                    </button>

                    <button
                        onClick={() => setActiveTab('partners')}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '14px',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: 'none',
                            cursor: 'pointer',
                            width: '100%',
                            textAlign: 'left',
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 700,
                            fontSize: '0.82rem',
                            backgroundColor: activeTab === 'partners' ? '#ff5a1f' : 'transparent',
                            color: activeTab === 'partners' ? '#ffffff' : '#a0aec0',
                            justifyContent: sidebarOpen ? 'flex-start' : 'center',
                            transition: 'all 0.2s'
                        }}
                    >
                        <Users size={18} style={{ color: activeTab === 'partners' ? '#ffffff' : '#a0aec0' }} />
                        {sidebarOpen && 'Partners'}
                    </button>
                </div>

                {/* User Card & Logout */}
                <div style={{
                    padding: '20px 16px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    backgroundColor: 'rgba(0, 0, 0, 0.15)'
                }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            width: '100%',
                            padding: '11px',
                            borderRadius: '6px',
                            border: '1.5px solid rgba(255, 255, 255, 0.2)',
                            backgroundColor: 'transparent',
                            color: '#ffffff',
                            fontWeight: 800,
                            fontSize: '0.74rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 90, 31, 0.15)'; e.currentTarget.style.borderColor = '#ff5a1f' }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)' }}
                    >
                        <LogOut size={14} />
                        {sidebarOpen && 'Sign Out'}
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflowY: 'auto' }}>

                {/* Top Navbar */}
                <header style={{
                    backgroundColor: '#ffffff',
                    borderBottom: '1px solid #E5E7EB',
                    padding: '16px 32px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexShrink: 0
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0F223D', margin: 0, fontFamily: 'Montserrat', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            {activeTab === 'blogs' ? 'Blogs' : activeTab === 'partners' ? 'Partners' : activeTab === 'footer' ? 'Footer' : 'Dashboard'}
                        </h2>
                    </div>
                </header>

                {/* Dashboard Panels */}
                <div style={{ padding: '32px', flex: 1 }}>
                    <AnimatePresence mode="wait">
                        {activeTab === 'blogs' ? (
                            (isAdding || editId !== null) ? (
                                // Add / Edit Blog Form Panel
                                <motion.div
                                    key="blog-form"
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.25 }}
                                    style={{
                                        backgroundColor: '#ffffff',
                                        borderRadius: '16px',
                                        padding: '32px',
                                        boxShadow: '0 4px 20px rgba(15, 34, 61, 0.05)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '24px',
                                        border: '1px solid #E5E7EB'
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F3F4F6', paddingBottom: '16px' }}>
                                        <button
                                            onClick={() => {
                                                setIsAdding(false)
                                                setEditId(null)
                                            }}
                                            style={{
                                                background: 'none',
                                                border: 'none',
                                                color: '#0F223D',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                fontSize: '0.8rem',
                                                fontWeight: 800
                                            }}
                                        >
                                            <ChevronLeft size={16} /> Back to Directory
                                        </button>
                                        <h3 style={{ fontSize: '1rem', fontWeight: 900, margin: 0, textTransform: 'uppercase', color: '#ff5a1f' }}>
                                            {editId !== null ? 'Modify Article Details' : 'Create New Article'}
                                        </h3>
                                    </div>

                                    <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                                        {/* Row 1: Title & Category */}
                                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                <label style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#68778d' }}>Article Title *</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.title}
                                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                    placeholder="e.g. Cybersecurity Milestones in FinTech Routing"
                                                    style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600 }}
                                                />
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                <label style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#68778d' }}>Category</label>
                                                <select
                                                    value={formData.category}
                                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                                    style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600, backgroundColor: '#fff' }}
                                                >
                                                    <option value="Service Launch">Service Launch</option>
                                                    <option value="Payment Gateway">Payment Gateway</option>
                                                    <option value="SaaS Solutions">SaaS Solutions</option>
                                                    <option value="Security">Security</option>
                                                    <option value="Technical Update">Technical Update</option>
                                                </select>
                                            </div>
                                        </div>

                                        {/* Row 2: Author name & Date & Image URL */}
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: '20px' }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                <label style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#68778d' }}>Author Name</label>
                                                <input
                                                    type="text"
                                                    value={formData.author}
                                                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                                                    style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600 }}
                                                />
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                <label style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#68778d' }}>Publish Date</label>
                                                <input
                                                    type="text"
                                                    value={formData.date}
                                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                                    style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600 }}
                                                />
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                <label style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#68778d' }}>Cover Image (URL or Upload)</label>
                                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                                    {formData.image && (
                                                        <div style={{ width: '40px', height: '40px', borderRadius: '6px', overflow: 'hidden', border: '1px solid #CBD5E1', flexShrink: 0 }}>
                                                            <img src={formData.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                        </div>
                                                    )}
                                                    <input
                                                        type="text"
                                                        value={formData.image}
                                                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                                        placeholder="https://images.unsplash.com/... or upload"
                                                        style={{ flex: 1, padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600, minWidth: 0 }}
                                                    />
                                                    <label style={{
                                                        padding: '10px 16px',
                                                        borderRadius: '8px',
                                                        backgroundColor: '#0F223D',
                                                        color: '#fff',
                                                        fontSize: '0.78rem',
                                                        fontWeight: 800,
                                                        cursor: 'pointer',
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '6px',
                                                        border: 'none',
                                                        flexShrink: 0
                                                    }}>
                                                        <Upload size={14} /> Local File
                                                        <input
                                                            type="file"
                                                            accept="image/*"
                                                            style={{ display: 'none' }}
                                                            onChange={(e) => {
                                                                const file = e.target.files[0];
                                                                if (file) {
                                                                    const reader = new FileReader();
                                                                    reader.onloadend = () => {
                                                                        setFormData({ ...formData, image: reader.result });
                                                                    };
                                                                    reader.readAsDataURL(file);
                                                                }
                                                            }}
                                                        />
                                                    </label>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Action Excerpt */}
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                            <label style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#68778d' }}>Excerpt / Description *</label>
                                            <textarea
                                                required
                                                rows={2}
                                                value={formData.desc}
                                                onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                                                placeholder="Provide a brief summary card paragraph summary of the topic."
                                                style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600, resize: 'vertical' }}
                                            />
                                        </div>

                                        {/* Subheading & Highlight */}
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                <label style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#68778d' }}>Detail Layout Subheading *</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.subheading}
                                                    onChange={(e) => setFormData({ ...formData, subheading: e.target.value })}
                                                    placeholder="e.g. Revolutionizing Digital Finance with Advanced Biometrics"
                                                    style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600 }}
                                                />
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                <label style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#68778d' }}>Highlight / Quote Text</label>
                                                <input
                                                    type="text"
                                                    value={formData.highlight}
                                                    onChange={(e) => setFormData({ ...formData, highlight: e.target.value })}
                                                    placeholder="Key callout quote highlighted in details page"
                                                    style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600 }}
                                                />
                                            </div>
                                        </div>

                                        {/* Detailed paragraphs */}
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                            <label style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#68778d' }}>Article Paragraph Contents (Separate paragraphs by leaving a blank empty line)</label>
                                            <textarea
                                                rows={8}
                                                value={formData.paragraphs}
                                                onChange={(e) => setFormData({ ...formData, paragraphs: e.target.value })}
                                                placeholder="Write first paragraph details here.&#10;&#10;Write second paragraph details here after a blank line gap."
                                                style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600, resize: 'vertical', lineHeight: 1.6 }}
                                            />
                                        </div>

                                        {/* Submit Row */}
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid #F3F4F6', paddingTop: '16px', marginTop: '10px' }}>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setIsAdding(false)
                                                    setEditId(null)
                                                }}
                                                style={{ padding: '12px 24px', borderRadius: '8px', border: '1.5px solid #CBD5E1', fontWeight: 800, fontSize: '0.8rem', backgroundColor: '#fff', cursor: 'pointer' }}
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                style={{ padding: '12px 28px', borderRadius: '8px', border: 'none', fontWeight: 800, fontSize: '0.8rem', backgroundColor: '#ff5a1f', color: '#fff', cursor: 'pointer' }}
                                            >
                                                {editId !== null ? 'Save Changes' : 'Publish Article'}
                                            </button>
                                        </div>
                                    </form>
                                </motion.div>
                            ) : (
                                // Blog Directory List view Panel
                                <motion.div
                                    key="blog-list"
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.25 }}
                                    style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
                                >
                                    {/* Statistics bar just for high premium design */}
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
                                        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 6px rgba(15,34,61,0.02)', border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: '16px' }}>
                                            <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(255, 90, 31, 0.1)', color: '#ff5a1f', display: 'flex', alignItems: 'center', justifyInContent: 'center', justifyContent: 'center', flexShrink: 0 }}><FileText size={20} /></div>
                                            <div>
                                                <div style={{ fontSize: '0.65rem', color: '#68778d', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Total Articles</div>
                                                <div style={{ fontSize: '1.4rem', fontWeight: 900 }}>{blogs.length}</div>
                                            </div>
                                        </div>
                                        <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 6px rgba(15,34,61,0.02)', border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: '16px' }}>
                                            <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(15, 34, 61, 0.05)', color: '#0F223D', display: 'flex', alignItems: 'center', justifyInContent: 'center', justifyContent: 'center', flexShrink: 0 }}><Tag size={19} /></div>
                                            <div>
                                                <div style={{ fontSize: '0.65rem', color: '#68778d', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Categories Active</div>
                                                <div style={{ fontSize: '1.4rem', fontWeight: 900 }}>{new Set(blogs.map(b => b.category)).size}</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Table Directory */}
                                    <div style={{
                                        backgroundColor: '#ffffff',
                                        borderRadius: '14px',
                                        padding: '28px',
                                        boxShadow: '0 4px 15px rgba(15, 34, 61, 0.03)',
                                        border: '1px solid #E5E7EB'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
                                            <div>
                                                <h3 style={{ fontSize: '1rem', fontWeight: 900, margin: 0, textTransform: 'uppercase' }}>Articles Directory</h3>
                                                <p style={{ fontSize: '0.78rem', color: '#64748B', margin: '4px 0 0', fontWeight: 500 }}>
                                                    Manage insights, launches, and blog items rendered on the public website.
                                                </p>
                                            </div>
                                            <button
                                                onClick={handleStartAdd}
                                                style={{
                                                    padding: '12px 22px',
                                                    backgroundColor: '#ff5a1f',
                                                    color: '#ffffff',
                                                    border: 'none',
                                                    borderRadius: '8px',
                                                    fontSize: '0.8rem',
                                                    fontWeight: 800,
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    boxShadow: '0 4px 12px rgba(255, 90, 31, 0.25)',
                                                    transition: 'all 0.2s'
                                                }}
                                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e04c16'}
                                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ff5a1f'}
                                            >
                                                <Plus size={16} /> Write New Article
                                            </button>
                                        </div>

                                        {blogs.length === 0 ? (
                                            <div style={{ padding: '60px 20px', textAlign: 'center', color: '#64748B' }}>
                                                <FileText size={48} style={{ opacity: 0.3, marginBottom: '16px' }} />
                                                <h4 style={{ fontWeight: 800, fontSize: '0.9rem', margin: '0 0 6px 0' }}>No Articles Yet</h4>
                                                <p style={{ fontSize: '0.75rem', margin: 0 }}>Click "Write New Article" to add your first post.</p>
                                            </div>
                                        ) : (
                                            <div style={{ overflowX: 'auto' }}>
                                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                                    <thead>
                                                        <tr style={{ borderBottom: '2.5px solid #F3F4F6' }}>
                                                            <th style={{ padding: '12px 8px', fontSize: '0.72rem', color: '#64748B', fontWeight: 850, textTransform: 'uppercase' }}>Cover</th>
                                                            <th style={{ padding: '12px 8px', fontSize: '0.72rem', color: '#64748B', fontWeight: 850, textTransform: 'uppercase' }}>Article details</th>
                                                            <th style={{ padding: '12px 8px', fontSize: '0.72rem', color: '#64748B', fontWeight: 850, textTransform: 'uppercase' }}>Category</th>
                                                            <th style={{ padding: '12px 8px', fontSize: '0.72rem', color: '#64748B', fontWeight: 850, textTransform: 'uppercase' }}>Author</th>
                                                            <th style={{ padding: '12px 8px', fontSize: '0.72rem', color: '#64748B', fontWeight: 850, textTransform: 'uppercase', textAlign: 'right' }}>Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {blogs.map((b) => (
                                                            <tr key={b.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                                                                <td style={{ padding: '14px 8px' }}>
                                                                    <div style={{ width: '56px', height: '42px', borderRadius: '6px', overflow: 'hidden', backgroundColor: '#F3F4F6', border: '1px solid #E2E8F0' }}>
                                                                        <img src={b.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                                    </div>
                                                                </td>
                                                                <td style={{ padding: '14px 8px', maxWidth: '320px' }}>
                                                                    <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0F223D', lineHeight: 1.3, marginBottom: '4px' }}>{b.title}</div>
                                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                                        <span style={{ fontSize: '0.64rem', color: '#94A3B8', fontWeight: 700 }}>Published {b.date}</span>
                                                                    </div>
                                                                </td>
                                                                <td style={{ padding: '14px 8px' }}>
                                                                    <span style={{
                                                                        padding: '4px 10px',
                                                                        borderRadius: '20px',
                                                                        fontSize: '0.65rem',
                                                                        fontWeight: 800,
                                                                        backgroundColor: 'rgba(255, 90, 31, 0.08)',
                                                                        color: '#ff5a1f',
                                                                        textTransform: 'uppercase',
                                                                        letterSpacing: '0.02em',
                                                                        display: 'inline-block'
                                                                    }}>
                                                                        {b.category}
                                                                    </span>
                                                                </td>
                                                                <td style={{ padding: '14px 8px', fontSize: '0.78rem', color: '#475569', fontWeight: 750 }}>
                                                                    {b.author}
                                                                </td>
                                                                <td style={{ padding: '14px 8px', textAlign: 'right' }}>
                                                                    <div style={{ display: 'inline-flex', gap: '8px' }}>
                                                                        <button
                                                                            onClick={() => handleStartEdit(b)}
                                                                            style={{
                                                                                width: '32px',
                                                                                height: '32px',
                                                                                borderRadius: '6px',
                                                                                border: '1px solid #CBD5E1',
                                                                                backgroundColor: '#fff',
                                                                                color: '#475569',
                                                                                cursor: 'pointer',
                                                                                display: 'flex',
                                                                                alignItems: 'center',
                                                                                justifyContent: 'center',
                                                                                transition: 'all 0.2s'
                                                                            }}
                                                                            onMouseEnter={(e) => { e.currentTarget.style.color = '#ff5a1f'; e.currentTarget.style.borderColor = '#ff5a1f' }}
                                                                            onMouseLeave={(e) => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = '#CBD5E1' }}
                                                                        >
                                                                            <Edit2 size={14} />
                                                                        </button>
                                                                        <button
                                                                            onClick={() => handleDelete(b.id)}
                                                                            style={{
                                                                                width: '32px',
                                                                                height: '32px',
                                                                                borderRadius: '6px',
                                                                                border: '1px solid #FCA5A5',
                                                                                backgroundColor: '#fff',
                                                                                color: '#EF4444',
                                                                                cursor: 'pointer',
                                                                                display: 'flex',
                                                                                alignItems: 'center',
                                                                                justifyContent: 'center',
                                                                                transition: 'all 0.2s'
                                                                            }}
                                                                            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#FEF2F2' }}
                                                                            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#fff' }}
                                                                        >
                                                                            <Trash2 size={14} />
                                                                        </button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )) : (activeTab === 'footer' ? (
                                // Footer Settings Panel
                                <motion.div
                                    key="footer-form"
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.25 }}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '24px',
                                        width: '100%',
                                        maxWidth: '900px',
                                        margin: '0 auto',
                                        fontFamily: 'Montserrat, sans-serif'
                                    }}
                                >
                                    {/* Header */}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #ff5a1f', paddingBottom: '12px' }}>
                                        <div>
                                            <h2 style={{ fontSize: '1.6rem', fontWeight: 900, margin: 0, letterSpacing: '-0.5px', color: '#0F223D' }}>
                                                FOOTER DASHBOARD
                                            </h2>
                                            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: '#64748B', marginTop: '2px' }}>
                                                LIVE API CONTROL
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={async () => {
                                                try {
                                                    const footerSettings = await api.footer.get();
                                                    setFooterData({
                                                        ...footerSettings,
                                                        offices: footerSettings.offices || [],
                                                        phones: footerSettings.phones || []
                                                    });
                                                    setFooterSuccessMsg('Data re-synced successfully!');
                                                    setTimeout(() => setFooterSuccessMsg(''), 3000);
                                                } catch (err) {
                                                    alert('Error re-syncing: ' + err.message);
                                                }
                                            }}
                                            style={{
                                                width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #CBD5E1',
                                                backgroundColor: '#fff', display: 'flex', alignItems: 'center', justifyInContent: 'center', justifyContent: 'center',
                                                cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                                                fontSize: '14px'
                                            }}
                                            title="Re-sync data"
                                        >
                                            🔄
                                        </button>
                                    </div>

                                    {footerSuccessMsg && (
                                        <div style={{
                                            backgroundColor: '#f0fdf4',
                                            border: '1px solid #dcfce7',
                                            color: '#15803d',
                                            fontSize: '0.78rem',
                                            fontWeight: 700,
                                            padding: '12px 14px',
                                            borderRadius: '8px',
                                            textAlign: 'center',
                                            boxShadow: '0 2px 8px rgba(21, 128, 61, 0.05)'
                                        }}>
                                            {footerSuccessMsg}
                                        </div>
                                    )}

                                    {/* Card 1: INTRO & DESCRIPTION */}
                                    <form onSubmit={async (e) => {
                                        e.preventDefault();
                                        try {
                                            const updated = await api.footer.update(footerData);
                                            setFooterData(updated);
                                            window.dispatchEvent(new Event('gaurya_footer_update'));
                                            setIsEditingIntro(false);
                                            setFooterSuccessMsg('Description saved successfully!');
                                            setTimeout(() => setFooterSuccessMsg(''), 4000);
                                        } catch (err) {
                                            alert('Failed to save footer: ' + err.message);
                                        }
                                    }} style={{
                                        backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #E2E8F0',
                                        padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px',
                                        boxShadow: '0 4px 12px rgba(15, 34, 61, 0.02)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
                                            <h3 style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#475569', margin: 0 }}>
                                                INTRO & DESCRIPTION
                                            </h3>
                                            {isEditingIntro ? (
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <button type="submit" style={{
                                                        width: '32px', height: '32px', borderRadius: '8px', border: 'none',
                                                        backgroundColor: '#10B981', color: '#fff', display: 'flex', alignItems: 'center',
                                                        justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s',
                                                        boxShadow: '0 2px 6px rgba(16,185,129,0.2)'
                                                    }} title="Save changes"
                                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#059669'}
                                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#10B981'}
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                                                            <polyline points="17 21 17 13 7 13 7 21"></polyline>
                                                            <polyline points="7 3 7 8 15 8"></polyline>
                                                        </svg>
                                                    </button>
                                                    <button type="button" onClick={() => cancelEdit('intro')} style={{
                                                        width: '32px', height: '32px', borderRadius: '8px', border: 'none',
                                                        backgroundColor: '#0F223D', color: '#fff', display: 'flex', alignItems: 'center',
                                                        justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s',
                                                        boxShadow: '0 2px 6px rgba(15,34,61,0.2)'
                                                    }} title="Cancel"
                                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1E293B'}
                                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#0F223D'}
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <line x1="18" y1="6" x2="6" y2="18"></line>
                                                            <line x1="6" y1="6" x2="18" y2="18"></line>
                                                        </svg>
                                                    </button>
                                                </div>
                                            ) : (
                                                <button type="button" onClick={() => startEdit('intro')} style={{
                                                    backgroundColor: '#ff5a1f', color: '#fff', border: 'none', borderRadius: '20px',
                                                    padding: '6px 18px', fontSize: '0.7rem', fontWeight: 800, cursor: 'pointer',
                                                    display: 'flex', alignItems: 'center', gap: '6px', transition: 'background 0.2s',
                                                    boxShadow: '0 2px 6px rgba(255,90,31,0.2)'
                                                }}>
                                                    📁 MODIFY
                                                </button>
                                            )}
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                <textarea
                                                    required
                                                    disabled={!isEditingIntro}
                                                    rows={4}
                                                    value={footerData.description || ''}
                                                    onChange={(e) => setFooterData({ ...footerData, description: e.target.value })}
                                                    style={{
                                                        padding: '14px', borderRadius: '8px',
                                                        border: isEditingIntro ? '1px solid #ff5a1f' : '1px solid #CBD5E1',
                                                        fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600, color: '#334155',
                                                        width: '100%', boxSizing: 'border-box',
                                                        backgroundColor: isEditingIntro ? '#fff' : '#F8FAFC',
                                                        cursor: isEditingIntro ? 'text' : 'not-allowed',
                                                        resize: 'vertical'
                                                    }}
                                                    placeholder="Enter footer brand description paragraph..."
                                                />
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                <label style={{ fontSize: '0.62rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>Copyright Text</label>
                                                <input
                                                    type="text"
                                                    required
                                                    disabled={!isEditingIntro}
                                                    value={footerData.copyright || ''}
                                                    onChange={(e) => setFooterData({ ...footerData, copyright: e.target.value })}
                                                    style={{
                                                        padding: '10px 14px', borderRadius: '8px',
                                                        border: isEditingIntro ? '1px solid #ff5a1f' : '1px solid #CBD5E1',
                                                        fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600,
                                                        color: '#334155',
                                                        backgroundColor: isEditingIntro ? '#fff' : '#F8FAFC',
                                                        cursor: isEditingIntro ? 'text' : 'not-allowed',
                                                        width: '100%', boxSizing: 'border-box'
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </form>

                                    {/* Card 2: SOCIAL MEDIA PRESENCE */}
                                    <form onSubmit={async (e) => {
                                        e.preventDefault();
                                        try {
                                            const updated = await api.footer.update(footerData);
                                            setFooterData(updated);
                                            window.dispatchEvent(new Event('gaurya_footer_update'));
                                            setIsEditingSocials(false);
                                            setFooterSuccessMsg('Social links updated successfully!');
                                            setTimeout(() => setFooterSuccessMsg(''), 4000);
                                        } catch (err) {
                                            alert('Failed to save footer: ' + err.message);
                                        }
                                    }} style={{
                                        backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #E2E8F0',
                                        padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px',
                                        boxShadow: '0 4px 12px rgba(15, 34, 61, 0.02)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
                                            <h3 style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#475569', margin: 0 }}>
                                                SOCIAL MEDIA PRESENCE
                                            </h3>
                                            {isEditingSocials ? (
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <button type="submit" style={{
                                                        width: '32px', height: '32px', borderRadius: '8px', border: 'none',
                                                        backgroundColor: '#10B981', color: '#fff', display: 'flex', alignItems: 'center',
                                                        justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s',
                                                        boxShadow: '0 2px 6px rgba(16,185,129,0.2)'
                                                    }} title="Save changes"
                                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#059669'}
                                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#10B981'}
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                                                            <polyline points="17 21 17 13 7 13 7 21"></polyline>
                                                            <polyline points="7 3 7 8 15 8"></polyline>
                                                        </svg>
                                                    </button>
                                                    <button type="button" onClick={() => cancelEdit('socials')} style={{
                                                        width: '32px', height: '32px', borderRadius: '8px', border: 'none',
                                                        backgroundColor: '#0F223D', color: '#fff', display: 'flex', alignItems: 'center',
                                                        justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s',
                                                        boxShadow: '0 2px 6px rgba(15,34,61,0.2)'
                                                    }} title="Cancel"
                                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1E293B'}
                                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#0F223D'}
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <line x1="18" y1="6" x2="6" y2="18"></line>
                                                            <line x1="6" y1="6" x2="18" y2="18"></line>
                                                        </svg>
                                                    </button>
                                                </div>
                                            ) : (
                                                <button type="button" onClick={() => startEdit('socials')} style={{
                                                    backgroundColor: '#ff5a1f', color: '#fff', border: 'none', borderRadius: '20px',
                                                    padding: '6px 18px', fontSize: '0.7rem', fontWeight: 800, cursor: 'pointer',
                                                    display: 'flex', alignItems: 'center', gap: '6px', transition: 'background 0.2s',
                                                    boxShadow: '0 2px 6px rgba(255,90,31,0.2)'
                                                }}>
                                                    📁 MODIFY
                                                </button>
                                            )}
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                            {[
                                                { key: 'facebookUrl', label: 'FACEBOOK' },
                                                { key: 'instagramUrl', label: 'INSTAGRAM' },
                                                { key: 'linkedinUrl', label: 'LINKEDIN' }
                                            ].map((soc) => (
                                                <div key={soc.key} style={{
                                                    display: 'flex', alignItems: 'center', border: isEditingSocials ? '1px solid #ff5a1f' : '1px solid #CBD5E1',
                                                    borderRadius: '8px', overflow: 'hidden', backgroundColor: '#F8FAFC'
                                                }}>
                                                    <div style={{
                                                        padding: '10px 14px', fontSize: '0.64rem', fontWeight: 900,
                                                        width: '100px', borderRight: isEditingSocials ? '1px solid #ff5a1f' : '1px solid #CBD5E1', borderLeft: 'none', borderTop: 'none', borderBottom: 'none',
                                                        color: '#ff5a1f',
                                                        backgroundColor: '#F1F5F9', textTransform: 'uppercase', flexShrink: 0
                                                    }}>
                                                        {soc.label}
                                                    </div>
                                                    <input
                                                        type="url"
                                                        required
                                                        disabled={!isEditingSocials}
                                                        value={footerData[soc.key] || ''}
                                                        onChange={(e) => setFooterData({ ...footerData, [soc.key]: e.target.value })}
                                                        style={{
                                                            border: 'none', padding: '10px 14px', flex: 1, outline: 'none',
                                                            fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600,
                                                            color: '#334155', backgroundColor: isEditingSocials ? '#fff' : 'transparent',
                                                            cursor: isEditingSocials ? 'text' : 'not-allowed',
                                                            minWidth: 0
                                                        }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </form>

                                    {/* Card 3: GET IN TOUCH */}
                                    <form onSubmit={async (e) => {
                                        e.preventDefault();
                                        // Update legacy address and phone keys for backward compatibility
                                        const updatedData = {
                                            ...footerData,
                                            address: footerData.offices?.[0]?.value || '',
                                            mumbaiAddress: footerData.offices?.[1]?.value || '',
                                            ludhianaAddress: footerData.offices?.[2]?.value || '',
                                            primaryPhone: footerData.phones?.[0]?.value || '',
                                            landlinePhone: footerData.phones?.[1]?.value || ''
                                        };
                                        try {
                                            const updated = await api.footer.update(updatedData);
                                            setFooterData(updated);
                                            window.dispatchEvent(new Event('gaurya_footer_update'));
                                            setIsEditingTouch(false);
                                            setFooterSuccessMsg('Get in Touch details updated successfully!');
                                            setTimeout(() => setFooterSuccessMsg(''), 4000);
                                        } catch (err) {
                                            alert('Failed to save footer: ' + err.message);
                                        }
                                    }} style={{
                                        backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #E2E8F0',
                                        padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px',
                                        boxShadow: '0 4px 12px rgba(15, 34, 61, 0.02)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
                                            <h3 style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#475569', margin: 0 }}>
                                                GET IN TOUCH (OFFICES, EMAIL, PHONES)
                                            </h3>
                                            {isEditingTouch ? (
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <button type="submit" style={{
                                                        width: '32px', height: '32px', borderRadius: '8px', border: 'none',
                                                        backgroundColor: '#10B981', color: '#fff', display: 'flex', alignItems: 'center',
                                                        justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s',
                                                        boxShadow: '0 2px 6px rgba(16,185,129,0.2)'
                                                    }} title="Save changes"
                                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#059669'}
                                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#10B981'}
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                                                            <polyline points="17 21 17 13 7 13 7 21"></polyline>
                                                            <polyline points="7 3 7 8 15 8"></polyline>
                                                        </svg>
                                                    </button>
                                                    <button type="button" onClick={() => cancelEdit('touch')} style={{
                                                        width: '32px', height: '32px', borderRadius: '8px', border: 'none',
                                                        backgroundColor: '#0F223D', color: '#fff', display: 'flex', alignItems: 'center',
                                                        justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s',
                                                        boxShadow: '0 2px 6px rgba(15,34,61,0.2)'
                                                    }} title="Cancel"
                                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1E293B'}
                                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#0F223D'}
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <line x1="18" y1="6" x2="6" y2="18"></line>
                                                            <line x1="6" y1="6" x2="18" y2="18"></line>
                                                        </svg>
                                                    </button>
                                                </div>
                                            ) : (
                                                <button type="button" onClick={() => startEdit('touch')} style={{
                                                    backgroundColor: '#ff5a1f', color: '#fff', border: 'none', borderRadius: '20px',
                                                    padding: '6px 18px', fontSize: '0.7rem', fontWeight: 800, cursor: 'pointer',
                                                    display: 'flex', alignItems: 'center', gap: '6px', transition: 'background 0.2s',
                                                    boxShadow: '0 2px 6px rgba(255,90,31,0.2)'
                                                }}>
                                                    📁 MODIFY
                                                </button>
                                            )}
                                        </div>

                                        {/* Office Locations */}
                                        <div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                                <h4 style={{ fontSize: '0.7rem', fontWeight: 900, color: '#ff5a1f', textTransform: 'uppercase', margin: 0, letterSpacing: '0.5px' }}>
                                                    OFFICE LOCATIONS
                                                </h4>
                                                {isEditingTouch && (
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const currentOffices = footerData.offices || [];
                                                            setFooterData({
                                                                ...footerData,
                                                                offices: [...currentOffices, { label: 'REGIONAL OFFICE', value: '' }]
                                                            });
                                                        }}
                                                        style={{
                                                            padding: '4px 10px',
                                                            backgroundColor: '#0F223D',
                                                            color: '#ffffff',
                                                            border: 'none',
                                                            borderRadius: '4px',
                                                            fontSize: '0.65rem',
                                                            fontWeight: 805,
                                                            textTransform: 'uppercase',
                                                            cursor: 'pointer',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '4px',
                                                            transition: 'background 0.2s'
                                                        }}
                                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#ff5a1f'}
                                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#0F223D'}
                                                    >
                                                        ➕ New Office
                                                    </button>
                                                )}
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                                {(footerData.offices || []).map((off, idx) => (
                                                    <div key={idx} style={{
                                                        border: isEditingTouch ? '1px solid #ff5a1f' : '1px solid #CBD5E1', borderRadius: '8px',
                                                        backgroundColor: '#F8FAFC', padding: '12px'
                                                    }}>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                                            {isEditingTouch ? (
                                                                <input
                                                                    type="text"
                                                                    value={off.label || ''}
                                                                    onChange={(e) => {
                                                                        const updatedOffices = [...footerData.offices];
                                                                        updatedOffices[idx] = { ...updatedOffices[idx], label: e.target.value };
                                                                        setFooterData({ ...footerData, offices: updatedOffices });
                                                                    }}
                                                                    style={{
                                                                        fontSize: '0.62rem', fontWeight: 950, color: '#ff5a1f',
                                                                        textTransform: 'uppercase', border: '1px solid #CBD5E1',
                                                                        backgroundColor: '#fff', padding: '2px 6px', borderRadius: '4px',
                                                                        outline: 'none', fontFamily: 'Montserrat'
                                                                    }}
                                                                />
                                                            ) : (
                                                                <div style={{ fontSize: '0.62rem', fontWeight: 950, color: '#ff5a1f', textTransform: 'uppercase' }}>
                                                                    {off.label}
                                                                </div>
                                                            )}

                                                            {isEditingTouch && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => {
                                                                        const updatedOffices = (footerData.offices || []).filter((_, idx_i) => idx_i !== idx);
                                                                        setFooterData({ ...footerData, offices: updatedOffices });
                                                                    }}
                                                                    style={{
                                                                        background: 'none', border: 'none', color: '#EF4444',
                                                                        cursor: 'pointer', display: 'flex', alignItems: 'center',
                                                                        justifyContent: 'center', padding: '2px', borderRadius: '4px',
                                                                        transition: 'background 0.2s'
                                                                    }}
                                                                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
                                                                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                                                                    title="Delete Office"
                                                                >
                                                                    <Trash2 size={13} />
                                                                </button>
                                                            )}
                                                        </div>
                                                        <textarea
                                                            required
                                                            disabled={!isEditingTouch}
                                                            rows={2}
                                                            value={off.value || ''}
                                                            onChange={(e) => {
                                                                const updatedOffices = [...footerData.offices];
                                                                updatedOffices[idx] = { ...updatedOffices[idx], value: e.target.value };
                                                                setFooterData({ ...footerData, offices: updatedOffices });
                                                            }}
                                                            style={{
                                                                width: '100%', boxSizing: 'border-box', border: 'none',
                                                                fontFamily: 'Montserrat', fontSize: '0.82rem', fontWeight: 600,
                                                                color: '#334155', outline: 'none',
                                                                backgroundColor: isEditingTouch ? '#fff' : 'transparent',
                                                                padding: isEditingTouch ? '6px' : '0',
                                                                borderRadius: '4px',
                                                                cursor: isEditingTouch ? 'text' : 'not-allowed',
                                                                resize: 'vertical'
                                                            }}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                                            {/* Dynamic Email */}
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                <h4 style={{ fontSize: '0.7rem', fontWeight: 900, color: '#ff5a1f', textTransform: 'uppercase', margin: '0 0 6px', letterSpacing: '0.5px' }}>
                                                    PRIMARY EMAIL & INQUIRIES
                                                </h4>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                        <label style={{ fontSize: '0.62rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>Primary/Support Email</label>
                                                        <input
                                                            type="email"
                                                            required
                                                            disabled={!isEditingTouch}
                                                            value={footerData.primaryEmail || ''}
                                                            onChange={(e) => setFooterData({ ...footerData, primaryEmail: e.target.value })}
                                                            style={{
                                                                padding: '10px 14px', borderRadius: '8px',
                                                                border: isEditingTouch ? '1px solid #ff5a1f' : '1px solid #CBD5E1',
                                                                fontSize: '0.82rem', fontFamily: 'Montserrat', fontWeight: 600,
                                                                color: '#334155', backgroundColor: isEditingTouch ? '#fff' : '#F8FAFC',
                                                                cursor: isEditingTouch ? 'text' : 'not-allowed'
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Dynamic Phones */}
                                            <div>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                                    <h4 style={{ fontSize: '0.7rem', fontWeight: 900, color: '#ff5a1f', textTransform: 'uppercase', margin: 0, letterSpacing: '0.5px' }}>
                                                        PHONES
                                                    </h4>
                                                    {isEditingTouch && (
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                const currentPhones = footerData.phones || [];
                                                                setFooterData({
                                                                    ...footerData,
                                                                    phones: [...currentPhones, { label: 'Mobile', value: '' }]
                                                                });
                                                            }}
                                                            style={{
                                                                padding: '4px 10px',
                                                                backgroundColor: '#0F223D',
                                                                color: '#ffffff',
                                                                border: 'none',
                                                                borderRadius: '4px',
                                                                fontSize: '0.65rem',
                                                                fontWeight: 805,
                                                                textTransform: 'uppercase',
                                                                cursor: 'pointer',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                gap: '4px',
                                                                transition: 'background 0.2s'
                                                            }}
                                                            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#ff5a1f'}
                                                            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#0F223D'}
                                                        >
                                                            ➕ New Phone
                                                        </button>
                                                    )}
                                                </div>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                                    {(footerData.phones || []).map((ph, idx) => (
                                                        <div key={idx} style={{
                                                            border: isEditingTouch ? '1px solid #ff5a1f' : '1px solid #CBD5E1', borderRadius: '8px',
                                                            backgroundColor: '#F8FAFC', padding: '12px'
                                                        }}>
                                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                                                {isEditingTouch ? (
                                                                    <input
                                                                        type="text"
                                                                        value={ph.label || ''}
                                                                        onChange={(e) => {
                                                                            const updatedPhones = [...footerData.phones];
                                                                            updatedPhones[idx] = { ...updatedPhones[idx], label: e.target.value };
                                                                            setFooterData({ ...footerData, phones: updatedPhones });
                                                                        }}
                                                                        style={{
                                                                            fontSize: '0.62rem', fontWeight: 955, color: '#ff5a1f',
                                                                            textTransform: 'uppercase', border: '1px solid #CBD5E1',
                                                                            backgroundColor: '#fff', padding: '2px 6px', borderRadius: '4px',
                                                                            outline: 'none', fontFamily: 'Montserrat'
                                                                        }}
                                                                    />
                                                                ) : (
                                                                    <div style={{ fontSize: '0.62rem', fontWeight: 955, color: '#ff5a1f', textTransform: 'uppercase' }}>
                                                                        {ph.label}
                                                                    </div>
                                                                )}

                                                                {isEditingTouch && (
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            const updatedPhones = (footerData.phones || []).filter((_, idx_i) => idx_i !== idx);
                                                                            setFooterData({ ...footerData, phones: updatedPhones });
                                                                        }}
                                                                        style={{
                                                                            background: 'none', border: 'none', color: '#EF4444',
                                                                            cursor: 'pointer', display: 'flex', alignItems: 'center',
                                                                            justifyContent: 'center', padding: '2px', borderRadius: '4px',
                                                                            transition: 'background 0.2s'
                                                                        }}
                                                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
                                                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                                                                        title="Delete Phone"
                                                                    >
                                                                        <Trash2 size={13} />
                                                                    </button>
                                                                )}
                                                            </div>
                                                            <input
                                                                type="text"
                                                                required
                                                                disabled={!isEditingTouch}
                                                                value={ph.value || ''}
                                                                onChange={(e) => {
                                                                    const updatedPhones = [...footerData.phones];
                                                                    updatedPhones[idx] = { ...updatedPhones[idx], value: e.target.value };
                                                                    setFooterData({ ...footerData, phones: updatedPhones });
                                                                }}
                                                                style={{
                                                                    width: '100%', boxSizing: 'border-box', border: 'none',
                                                                    fontFamily: 'Montserrat', fontSize: '0.82rem', fontWeight: 600,
                                                                    color: '#334155', outline: 'none',
                                                                    backgroundColor: isEditingTouch ? '#fff' : 'transparent',
                                                                    padding: isEditingTouch ? '6px' : '0',
                                                                    borderRadius: '4px',
                                                                    cursor: isEditingTouch ? 'text' : 'not-allowed'
                                                                }}
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="partners-panel"
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.25 }}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '24px',
                                        width: '100%',
                                        maxWidth: '900px',
                                        margin: '0 auto',
                                        fontFamily: 'Montserrat, sans-serif'
                                    }}
                                >
                                    {/* Header */}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #ff5a1f', paddingBottom: '12px' }}>
                                        <div>
                                            <h2 style={{ fontSize: '1.6rem', fontWeight: 900, margin: 0, letterSpacing: '-0.5px', color: '#0F223D' }}>
                                                PARTNER MANAGEMENT
                                            </h2>
                                            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: '#ff5a1f', marginTop: '2px' }}>
                                                Live Partners Directory Control
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setPartnerEditingIndex(null);
                                                setPartnerModalForm({ name: '', sector: '', desc: '', logo: '', link: '' });
                                                setIsPartnerModalOpen(true);
                                            }}
                                            style={{
                                                padding: '10px 18px',
                                                backgroundColor: '#ff5a1f',
                                                color: '#ffffff',
                                                border: 'none',
                                                borderRadius: '8px',
                                                fontSize: '0.75rem',
                                                fontWeight: 800,
                                                textTransform: 'uppercase',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                boxShadow: '0 4px 12px rgba(255, 90, 31, 0.25)',
                                                transition: 'all 0.2s'
                                            }}
                                            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e04c16'}
                                            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ff5a1f'}
                                        >
                                            ➕ ADD PARTNER
                                        </button>
                                    </div>

                                    {partnersSuccessMsg && (
                                        <div style={{
                                            padding: '12px 16px',
                                            backgroundColor: '#DCFCE7',
                                            border: '1px solid #86EFAC',
                                            color: '#15803D',
                                            borderRadius: '8px',
                                            fontSize: '0.85rem',
                                            fontWeight: 650
                                        }}>
                                            {partnersSuccessMsg}
                                        </div>
                                    )}

                                    {/* Search Bar */}
                                    <div style={{
                                        backgroundColor: '#ffffff',
                                        borderRadius: '12px',
                                        padding: '12px 16px',
                                        boxShadow: '0 4px 15px rgba(15, 34, 61, 0.03)',
                                        border: '1px solid #E2E8F0',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        width: '100%',
                                        boxSizing: 'border-box'
                                    }}>
                                        <Search size={18} style={{ color: '#94A3B8', flexShrink: 0 }} />
                                        <input
                                            type="text"
                                            placeholder="Search by partner name..."
                                            value={partnersSearchQuery}
                                            onChange={(e) => setPartnersSearchQuery(e.target.value)}
                                            style={{
                                                border: 'none',
                                                outline: 'none',
                                                fontSize: '0.8rem',
                                                color: '#1E293B',
                                                width: '100%',
                                                fontFamily: 'Montserrat',
                                                fontWeight: 650
                                            }}
                                        />
                                    </div>

                                    {/* Table Directory */}
                                    <div style={{
                                        backgroundColor: '#ffffff',
                                        borderRadius: '14px',
                                        padding: '24px',
                                        boxShadow: '0 4px 15px rgba(15, 34, 61, 0.03)',
                                        border: '1px solid #E5E7EB',
                                        overflowX: 'auto'
                                    }}>
                                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                            <thead>
                                                <tr style={{ borderBottom: '2.5px solid #F3F4F6' }}>
                                                    <th style={{ padding: '12px 8px', fontSize: '0.72rem', color: '#64748B', fontWeight: 850, textTransform: 'uppercase', width: '80px' }}>Logo</th>
                                                    <th style={{ padding: '12px 8px', fontSize: '0.72rem', color: '#64748B', fontWeight: 850, textTransform: 'uppercase' }}>Partner Name</th>
                                                    <th style={{ padding: '12px 8px', fontSize: '0.72rem', color: '#64748B', fontWeight: 850, textTransform: 'uppercase' }}>Status</th>
                                                    <th style={{ padding: '12px 8px', fontSize: '0.72rem', color: '#64748B', fontWeight: 850, textTransform: 'uppercase', textAlign: 'right', width: '100px' }}>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {partners
                                                    .filter(p => !partnersSearchQuery ||
                                                        (p.name || '').toLowerCase().includes(partnersSearchQuery.toLowerCase()) ||
                                                        (p.sector || '').toLowerCase().includes(partnersSearchQuery.toLowerCase())
                                                    )
                                                    .map((partner, idx) => (
                                                        <tr key={idx} style={{ borderBottom: '1px solid #F1F5F9' }}>
                                                            <td style={{ padding: '14px 8px' }}>
                                                                <div style={{
                                                                    width: '56px',
                                                                    height: '42px',
                                                                    borderRadius: '6px',
                                                                    overflow: 'hidden',
                                                                    backgroundColor: '#FFFFFF',
                                                                    border: '1px solid #E2E8F0',
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center',
                                                                    boxSizing: 'border-box',
                                                                    padding: '4px'
                                                                }}>
                                                                    <img
                                                                        src={partner.logo || '/placeholder-logo.png'}
                                                                        alt=""
                                                                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                                                                        onError={(e) => {
                                                                            e.target.onerror = null;
                                                                            e.target.src = 'https://placehold.co/100x100?text=Logo';
                                                                        }}
                                                                    />
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: '14px 8px' }}>
                                                                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0F223D', marginBottom: '2px' }}>
                                                                    {partner.name}
                                                                </div>
                                                                <div style={{ fontSize: '0.62rem', color: '#ff5a1f', fontWeight: 850, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                                                    {partner.sector || 'GENERAL PARTNER'}
                                                                </div>
                                                            </td>
                                                            <td style={{ padding: '14px 8px' }}>
                                                                <span style={{
                                                                    fontSize: '0.65rem',
                                                                    fontWeight: 800,
                                                                    color: '#10B981',
                                                                    letterSpacing: '0.5px',
                                                                    textTransform: 'uppercase'
                                                                }}>
                                                                    ACTIVE
                                                                </span>
                                                            </td>
                                                            <td style={{ padding: '14px 8px', textAlign: 'right' }}>
                                                                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setPartnerEditingIndex(idx);
                                                                            setPartnerModalForm({
                                                                                id: partner.id,
                                                                                name: partner.name || '',
                                                                                sector: partner.sector || '',
                                                                                desc: partner.desc || '',
                                                                                logo: partner.logo || '',
                                                                                link: partner.link || ''
                                                                            });
                                                                            setIsPartnerModalOpen(true);
                                                                        }}
                                                                        style={{
                                                                            width: '32px',
                                                                            height: '32px',
                                                                            borderRadius: '6px',
                                                                            border: '1px solid #CBD5E1',
                                                                            backgroundColor: '#fff',
                                                                            color: '#475569',
                                                                            cursor: 'pointer',
                                                                            display: 'flex',
                                                                            alignItems: 'center',
                                                                            justifyContent: 'center',
                                                                            transition: 'all 0.2s'
                                                                        }}
                                                                        onMouseEnter={(e) => { e.currentTarget.style.color = '#ff5a1f'; e.currentTarget.style.borderColor = '#ff5a1f' }}
                                                                        onMouseLeave={(e) => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = '#CBD5E1' }}
                                                                        title="Edit Partner"
                                                                    >
                                                                        <Edit2 size={13} />
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        onClick={async () => {
                                                                            if (window.confirm(`Are you sure you want to delete ${partner.name}?`)) {
                                                                                try {
                                                                                    await api.partners.delete(partner.id);
                                                                                    setPartners(partners.filter(p => p.id !== partner.id));
                                                                                    window.dispatchEvent(new Event('gaurya_partners_update'));
                                                                                    setPartnersSuccessMsg('Partner deleted successfully!');
                                                                                    setTimeout(() => setPartnersSuccessMsg(''), 3000);
                                                                                } catch (err) {
                                                                                    alert('Failed to delete partner: ' + err.message);
                                                                                }
                                                                            }
                                                                        }}
                                                                        style={{
                                                                            width: '32px',
                                                                            height: '32px',
                                                                            borderRadius: '6px',
                                                                            border: '1px solid #FCA5A5',
                                                                            backgroundColor: '#fff',
                                                                            color: '#EF4444',
                                                                            cursor: 'pointer',
                                                                            display: 'flex',
                                                                            alignItems: 'center',
                                                                            justifyContent: 'center',
                                                                            transition: 'all 0.2s'
                                                                        }}
                                                                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#FEF2F2' }}
                                                                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#fff' }}
                                                                        title="Delete Partner"
                                                                    >
                                                                        <Trash2 size={13} />
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                {partners.length === 0 && (
                                                    <tr>
                                                        <td colSpan={4} style={{ padding: '40px 20px', textAlign: 'center', color: '#64748B', fontSize: '0.8rem', fontWeight: 600 }}>
                                                            No partner entities found. Click "+ ADD PARTNER" to create one.
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Modal overlay for adding/editing */}
                                    {isPartnerModalOpen && (
                                        <div style={{
                                            position: 'fixed',
                                            inset: 0,
                                            backgroundColor: 'rgba(15, 34, 61, 0.4)',
                                            backdropFilter: 'blur(4px)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            zIndex: 9999
                                        }}>
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                style={{
                                                    backgroundColor: '#FFFFFF',
                                                    borderRadius: '16px',
                                                    padding: '24px 32px',
                                                    width: '100%',
                                                    maxWidth: '480px',
                                                    boxShadow: '0 20px 48 rgba(15, 34, 61, 0.15)',
                                                    border: '1px solid #E2E8F0',
                                                    position: 'relative',
                                                    boxSizing: 'border-box'
                                                }}
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => setIsPartnerModalOpen(false)}
                                                    style={{
                                                        position: 'absolute',
                                                        right: '20px',
                                                        top: '20px',
                                                        background: 'none',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        color: '#64748B',
                                                        padding: '4px',
                                                        borderRadius: '50%',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center'
                                                    }}
                                                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F1F5F9'}
                                                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                                                >
                                                    <X size={18} />
                                                </button>

                                                <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0F223D', margin: '0 0 4px 0', textTransform: 'uppercase' }}>
                                                    {partnerEditingIndex !== null ? '🖊️ Edit Partner' : '➕ Add Partner'}
                                                </h3>
                                                <p style={{ fontSize: '0.74rem', color: '#64748B', margin: '0 0 20px 0', fontWeight: 600 }}>
                                                    Provide the details for the trusted partner directory banner.
                                                </p>

                                                <form onSubmit={async (e) => {
                                                    e.preventDefault();
                                                    if (!partnerModalForm.name || !partnerModalForm.logo) {
                                                        alert('Name and Logo Path are required.');
                                                        return;
                                                    }
                                                    try {
                                                        if (partnerEditingIndex !== null && partnerModalForm.id) {
                                                            const updated = await api.partners.update(partnerModalForm.id, partnerModalForm);
                                                            setPartners(partners.map((p, idx) => idx === partnerEditingIndex ? updated : p));
                                                            setPartnersSuccessMsg('Partner updated successfully!');
                                                        } else {
                                                            const created = await api.partners.create(partnerModalForm);
                                                            setPartners([...partners, created]);
                                                            setPartnersSuccessMsg('New partner added successfully!');
                                                        }
                                                        window.dispatchEvent(new Event('gaurya_partners_update'));
                                                        setIsPartnerModalOpen(false);
                                                        setTimeout(() => setPartnersSuccessMsg(''), 3000);
                                                    } catch (err) {
                                                        alert('Failed to save partner: ' + err.message);
                                                    }
                                                }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                                        <label style={{ fontSize: '0.68rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>Partner Name *</label>
                                                        <input
                                                            type="text"
                                                            required
                                                            value={partnerModalForm.name}
                                                            onChange={e => setPartnerModalForm({ ...partnerModalForm, name: e.target.value })}
                                                            placeholder="e.g. PhonePe"
                                                            style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '0.8rem', fontFamily: 'Montserrat', fontWeight: 600 }}
                                                        />
                                                    </div>

                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                                        <label style={{ fontSize: '0.68rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>Sector *</label>
                                                        <input
                                                            type="text"
                                                            required
                                                            value={partnerModalForm.sector}
                                                            onChange={e => setPartnerModalForm({ ...partnerModalForm, sector: e.target.value })}
                                                            placeholder="e.g. UPI & DIGITAL PAYMENTS"
                                                            style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '0.8rem', fontFamily: 'Montserrat', fontWeight: 600 }}
                                                        />
                                                    </div>



                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                                        <label style={{ fontSize: '0.68rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>Logo Image path *</label>
                                                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                                            <input
                                                                type="text"
                                                                required
                                                                value={partnerModalForm.logo}
                                                                onChange={e => setPartnerModalForm({ ...partnerModalForm, logo: e.target.value })}
                                                                placeholder="e.g. /assets/phonepe-logo.png"
                                                                style={{ flex: 1, padding: '8px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '0.8rem', fontFamily: 'Courier New', fontWeight: 600 }}
                                                            />
                                                            <label style={{
                                                                padding: '8px 12px',
                                                                borderRadius: '6px',
                                                                backgroundColor: '#F1F5F9',
                                                                border: '1px solid #CBD5E1',
                                                                cursor: 'pointer',
                                                                fontSize: '0.74rem',
                                                                fontWeight: 700,
                                                                color: '#475569',
                                                                fontFamily: 'Montserrat',
                                                                whiteSpace: 'nowrap',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                gap: '4px'
                                                            }}>
                                                                <Upload size={12} /> Upload
                                                                <input
                                                                    type="file"
                                                                    accept="image/*"
                                                                    onChange={(e) => {
                                                                        const file = e.target.files?.[0];
                                                                        if (file) {
                                                                            if (file.size > 1.5 * 1024 * 1024) {
                                                                                alert("File size too large. Please upload an image under 1.5MB to stay within LocalStorage limits.");
                                                                                return;
                                                                            }
                                                                            const reader = new FileReader();
                                                                            reader.onload = (event) => {
                                                                                if (event.target?.result) {
                                                                                    setPartnerModalForm({
                                                                                        ...partnerModalForm,
                                                                                        logo: event.target.result.toString()
                                                                                    });
                                                                                }
                                                                            };
                                                                            reader.readAsDataURL(file);
                                                                        }
                                                                    }}
                                                                    style={{ display: 'none' }}
                                                                />
                                                            </label>
                                                        </div>
                                                    </div>

                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                                        <label style={{ fontSize: '0.68rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>Short Description</label>
                                                        <textarea
                                                            value={partnerModalForm.desc}
                                                            onChange={e => setPartnerModalForm({ ...partnerModalForm, desc: e.target.value })}
                                                            placeholder="e.g. Leading digital payments platform..."
                                                            rows={2}
                                                            style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '0.8rem', fontFamily: 'Montserrat', fontWeight: 600, resize: 'vertical' }}
                                                        />
                                                    </div>

                                                    <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                                                        <button
                                                            type="button"
                                                            onClick={() => setIsPartnerModalOpen(false)}
                                                            style={{
                                                                flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #CBD5E1',
                                                                backgroundColor: '#FFFFFF', color: '#475569', fontWeight: 800, fontSize: '0.78rem',
                                                                cursor: 'pointer', fontFamily: 'Montserrat, sans-serif'
                                                            }}
                                                        >
                                                            Cancel
                                                        </button>
                                                        <button
                                                            type="submit"
                                                            style={{
                                                                flex: 1, padding: '10px', borderRadius: '6px', border: 'none',
                                                                backgroundColor: '#ff5a1f', color: '#FFFFFF', fontWeight: 800, fontSize: '0.78rem',
                                                                cursor: 'pointer', fontFamily: 'Montserrat, sans-serif'
                                                            }}
                                                        >
                                                            Save Changes
                                                        </button>
                                                    </div>
                                                </form>
                                            </motion.div>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}

