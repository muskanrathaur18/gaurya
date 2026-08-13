import './MarqueeTicker.css'
import { motion } from 'framer-motion'

const services = [
    'AEPS', 'DOMESTIC MONEY TRANSFER', 'MICRO ATM', 'RECHARGE', 'BBPS',
    'AADHAAR PAY', 'PAYOUT', 'PAN CARD', 'VERIFICATION API',
    'DATA & AI SERVICES', 'SAAS DEVELOPMENT', 'UI/UX DESIGN',
    'PAYMENT GATEWAY', 'INSURANCE SERVICES', 'LENDING & LOANS',
]

const MarqueeTicker = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scaleX: 0.9 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#e95420] overflow-hidden py-4 relative select-none">
            <div className="marquee-track flex gap-0">
                {/* Two copies for seamless loop */}
                {[0, 1].map((copy) => (
                    <div key={copy} className="marquee-strip flex items-center shrink-0">
                        {services.map((s, i) => (
                            <span key={i} className="flex items-center">
                                <span
                                    className="text-white text-[11px] font-medium tracking-widest uppercase px-6 whitespace-nowrap font-montserrat"
                                >
                                    {s}
                                </span>
                                <span className="text-white/50 text-[10px]">◆</span>
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </motion.div>
    )
}

export default MarqueeTicker

