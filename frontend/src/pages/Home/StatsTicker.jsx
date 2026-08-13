import { motion } from 'framer-motion'

const StatsTicker = () => {
    const stats = [
        { value: '9+', label: 'YEARS IN BUSINESS' },
        { value: '40+', label: 'TEAM MEMBERS' },
        { value: '100%', label: 'SECURE GATEWAYS' },
        { value: '45+', label: 'DIGITAL SERVICES' }
    ];

    return (
        <section className="bg-[#0f223d] relative py-12 md:py-16 overflow-hidden">
            {/* Curved Top Border Overlay (Concave) */}
            <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
                <svg viewBox="0 0 1440 24" className="relative block w-full h-[24px]" preserveAspectRatio="none">
                    <path d="M0 0 Q 720 20 1440 0 L 1440 24 L 0 24 Z" fill="#ffffff" />
                </svg>
            </div>

            {/* Curved Bottom Border Overlay (Convex downwards curve from navy to white) */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
                <svg viewBox="0 0 1440 24" className="relative block w-full h-[24px]" preserveAspectRatio="none">
                    <path d="M0 4 Q 720 24 1440 4 L 1440 24 L 0 24 Z" fill="#ffffff" />
                </svg>
            </div>

            {/* Repeating fine grid lines background */}
            <div className="absolute inset-0 grid grid-cols-12 md:grid-cols-24 pointer-events-none opacity-5">
                {[...Array(24)].map((_, i) => (
                    <div key={i} className="border-r border-white/40 h-full w-full"></div>
                ))}
            </div>

            {/* Stats container */}
            <div className="max-w-4xl mx-auto px-6 relative z-20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 text-center justify-items-center items-center">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            className="flex flex-col items-center justify-center"
                        >
                            {/* Large Number Count */}
                            <span
                                className="text-3xl md:text-4xl font-black text-white tracking-widest leading-none"
                                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                            >
                                {stat.value}
                            </span>
                            {/* Orange small label */}
                            <span className="text-[9px] font-black tracking-widest text-[#e95420] mt-1.5 font-montserrat uppercase">
                                {stat.label}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default StatsTicker

