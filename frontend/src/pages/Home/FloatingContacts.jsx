import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getFooterData } from '../../data/FooterLocalStorage.js'

const FloatingContacts = () => {
    const [footerData, setFooterData] = useState(() => getFooterData())

    useEffect(() => {
        const handleUpdate = () => {
            setFooterData(getFooterData())
        }
        window.addEventListener('gaurya_footer_update', handleUpdate)
        window.addEventListener('storage', handleUpdate)
        return () => {
            window.removeEventListener('gaurya_footer_update', handleUpdate)
            window.removeEventListener('storage', handleUpdate)
        }
    }, [])

    const [showEmailOptions, setShowEmailOptions] = useState(false)
    const [showPhoneOptions, setShowPhoneOptions] = useState(false)
    const [copied, setCopied] = useState(false)
    const popoverRef = useRef(null)

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(footerData.primaryEmail)
            .then(() => {
                setCopied(true)
                setTimeout(() => {
                    setCopied(false)
                    setShowEmailOptions(false)
                }, 1500)
            })
            .catch((err) => console.error("Clipboard copy failed:", err))
    }

    const toggleEmailOptions = () => {
        setShowEmailOptions(prev => !prev)
        setShowPhoneOptions(false)
    }

    const togglePhoneOptions = () => {
        setShowPhoneOptions(prev => !prev)
        setShowEmailOptions(false)
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target)) {
                setShowEmailOptions(false)
                setShowPhoneOptions(false)
            }
        }
        if (showEmailOptions || showPhoneOptions) {
            document.addEventListener('mousedown', handleClickOutside)
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [showEmailOptions, showPhoneOptions])

    return (
        <div
            className="fixed bottom-6 right-6 flex flex-col gap-3.5 z-[99999] items-end"
            ref={popoverRef}
            style={{ pointerEvents: 'auto' }}
        >
            <AnimatePresence>
                {showEmailOptions && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 10 }}
                        className="absolute right-0 bottom-14 bg-[#0f223d] text-white rounded-xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.3)] border border-white/10 p-2 flex flex-col gap-1 w-48 z-[100000] font-montserrat text-xs"
                    >
                        <div className="px-2.5 py-1.5 text-gray-400 font-extrabold text-[9px] uppercase tracking-widest border-b border-white/5">
                            Contact Email
                        </div>
                        <a
                            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${footerData.primaryEmail}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-2 hover:bg-white/10 rounded-lg flex items-center gap-2.5 text-left transition-colors font-semibold"
                            onClick={() => setShowEmailOptions(false)}
                        >
                            <span className="w-2 h-2 rounded-full bg-[#EA4335]"></span>
                            Open in Gmail Web
                        </a>
                        <button
                            onClick={handleCopyEmail}
                            className="px-2.5 py-2 hover:bg-white/10 rounded-lg flex items-center gap-2.5 text-left transition-colors w-full font-semibold"
                        >
                            <span className={`w-2 h-2 rounded-full ${copied ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                            {copied ? 'Copied Successfully!' : 'Copy Email Address'}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {showPhoneOptions && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 10 }}
                        className="absolute right-0 bottom-28 bg-[#0f223d] text-white rounded-xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.3)] border border-white/10 p-2 flex flex-col gap-1 w-48 z-[100000] font-montserrat text-xs"
                    >
                        <div className="px-2.5 py-1.5 text-gray-400 font-extrabold text-[9px] uppercase tracking-widest border-b border-white/5">
                            Call Support
                        </div>
                        {(footerData.phones && footerData.phones.length > 0) ? (
                            footerData.phones.map((p, idx) => (
                                <a
                                    key={idx}
                                    href={`tel:${p.value.replace(/\D/g, '')}`}
                                    className="px-2.5 py-2 hover:bg-white/10 rounded-lg flex items-center gap-2.5 text-left transition-colors font-semibold"
                                    onClick={() => setShowPhoneOptions(false)}
                                >
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: idx % 2 === 0 ? '#3b82f6' : '#e95420' }}></span>
                                    {p.label}: {p.value}
                                </a>
                            ))
                        ) : (
                            <>
                                <a
                                    href={`tel:${footerData.primaryPhone.replace(/\D/g, '')}`}
                                    className="px-2.5 py-2 hover:bg-white/10 rounded-lg flex items-center gap-2.5 text-left transition-colors font-semibold"
                                    onClick={() => setShowPhoneOptions(false)}
                                >
                                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                    Mobile: {footerData.primaryPhone}
                                </a>
                                <a
                                    href={`tel:${footerData.landlinePhone.replace(/\D/g, '')}`}
                                    className="px-2.5 py-2 hover:bg-white/10 rounded-lg flex items-center gap-2.5 text-left transition-colors font-semibold"
                                    onClick={() => setShowPhoneOptions(false)}
                                >
                                    <span className="w-2 h-2 rounded-full bg-[#e95420]"></span>
                                    Landline: {footerData.landlinePhone}
                                </a>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.a
                href={`https://wa.me/${((footerData.phones && footerData.phones[0]?.value) || footerData.primaryPhone || '').replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#20ba59] flex items-center justify-center text-white shadow-[0_4px_14px_rgba(37,211,102,0.4)] transition-all duration-300 pointer-events-auto"
                title="Chat on WhatsApp"
            >
                <svg className="pointer-events-none" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66 1.01 3.298 1.562 5.343 1.563 5.51 0 9.996-4.485 10.001-9.998.003-2.67-1.032-5.18-2.907-7.057C17.158 1.786 14.654.755 12 1.752c-5.516 0-10.007 4.49-10.01 10.004-.002 2.11.56 4.17 1.626 5.926L2.616 21.39l3.96-.867zM16.65 13.911c-.253-.127-1.5-.74-1.73-.824-.233-.085-.4-.127-.57.127-.17.253-.66.824-.808.995-.148.172-.296.192-.55.066-2.6-1.3-3.6-2.1-4.7-3.9-.27-.47.27-.44.78-1.47.09-.17.04-.33-.02-.45c-.06-.12-.57-1.37-.78-1.88-.2-.5-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.25 1.05.41 1.41.52.6.19 1.15.16 1.58.1.48-.07 1.5-.61 1.71-1.2.2-.58.2-1.09.14-1.2-.06-.1-.22-.17-.47-.3z" />
                </svg>
            </motion.a>

            <motion.button
                onClick={togglePhoneOptions}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-full bg-[#4154f1] hover:bg-[#2c3ecc] flex items-center justify-center text-white shadow-[0_4px_14px_rgba(65,84,241,0.4)] transition-all duration-300 pointer-events-auto"
                title="Call Support"
            >
                <svg className="pointer-events-none" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
            </motion.button>

            <motion.button
                onClick={toggleEmailOptions}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-full bg-[#f14141] hover:bg-[#dd2a2a] flex items-center justify-center text-white shadow-[0_4px_14px_rgba(241,65,65,0.4)] transition-all duration-300 pointer-events-auto"
                title="Email Options"
            >
                <svg className="pointer-events-none" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                </svg>
            </motion.button>
        </div>
    )
}

export default FloatingContacts

