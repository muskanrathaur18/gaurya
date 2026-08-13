import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const AboutSection = () => {
    return (
        <section className="py-6 md:py-8 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                {/* Left Column: Context details */}
                <div className="lg:col-span-7 space-y-6 relative z-10 text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        {/* Tagline Badge */}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e95420]/10 border border-[#e95420]/30 shadow-sm">
                            <span
                                className="text-[10px] font-bold tracking-widest text-[#e95420] uppercase flex items-center gap-1.5 font-montserrat"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#e95420] inline-block"></span>
                                WHO WE ARE
                            </span>
                        </div>

                        {/* Title stacked with Bebas Neue Font */}
                        <h2
                            className="text-4xl md:text-[3.25rem] font-bold leading-[0.95] tracking-wider text-[#0f223d]"
                            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                        >
                            ABOUT <br />
                            <span className="text-[#e95420]">GAURYA TECHNOLOGIES</span>
                        </h2>

                        {/* Small Orange Horizontal Divider */}
                        <div className="w-12 h-[3.5px] bg-[#e95420]" />

                        {/* Paragraph Body texts in Montserrat */}
                        <div className="space-y-5 text-gray-500 text-xs md:text-[0.88rem] font-medium leading-relaxed font-montserrat max-w-xl">
                            <p>
                                <strong className="font-extrabold text-[#0f223d]">Gaurya Technologies Private Limited</strong> is a leading provider of premium digital transaction portals, AePS networks, and custom API solutions.
                            </p>
                            <p>
                                Every service we deliver – from biometric cash withdrawals to secure money transfer systems – is engineered from the finest technology stacks, tested rigorously across multiple speed parameters, and designed to generate maximum value for our partners.
                            </p>
                        </div>

                        {/* Action buttons */}
                        <div className="flex flex-wrap gap-4 pt-2">
                            <Link
                                to="/services"
                                className="inline-flex items-center justify-center px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#0b1a30] to-[#2b476e] text-white hover:opacity-95 text-xs font-black uppercase tracking-widest font-montserrat shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                            >
                                EXPLORE SERVICES &rarr;
                            </Link>
                            <Link
                                to="/contact-us"
                                className="inline-flex items-center justify-center px-8 py-3.5 rounded-2xl bg-transparent border border-[#e95420] text-[#e95420] hover:bg-[#e95420] hover:text-white text-xs font-black uppercase tracking-widest font-montserrat transition-all duration-300"
                            >
                                CONTACT US
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column: Illustration with Float Cards */}
                <div className="lg:col-span-5 relative w-full flex justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full max-w-[480px] aspect-[4/3] rounded-3xl"
                    >
                        {/* Main Visual Image */}
                        <img
                            src="/assets/gaurya_tech_workspace.png"
                            alt="Gaurya Industry Center"
                            className="w-full h-full object-cover rounded-3xl border border-gray-100 shadow-xl"
                        />

                        {/* Top-Right Tag: Team 40+ */}
                        <div
                            className="absolute -top-4 -right-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-xl z-20 flex flex-col items-center justify-center min-w-[85px] h-[85px]"
                        >
                            <span className="text-[10px] font-black tracking-widest text-[#888888] font-montserrat uppercase">
                                TEAM
                            </span>
                            <span
                                className="text-2xl font-bold text-[#0f223d] mt-0.5"
                                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                            >
                                40+
                            </span>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    )
}

export default AboutSection

