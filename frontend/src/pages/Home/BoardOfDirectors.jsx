import { motion } from 'framer-motion'

const leaders = [
    {
        initials: 'PA',
        name: 'Prahlad Aryan',
        role: 'FOUNDER',
        side: 'left',
    },
    {
        initials: 'AR',
        name: 'Akash Raghuvanshi',
        role: 'DIRECTOR',
        side: 'right',
    },
]

const BoardOfDirectors = () => {
    const showSection = false;
    if (!showSection) return null;

    return (
        <section className="bg-[#f7f8fa] py-5 md:py-6 relative overflow-hidden">

            {/* ── Section Header ── */}
            <div className="text-center mb-14 px-4">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#e95420]/40 bg-[#e95420]/5 mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e95420] inline-block"></span>
                    <span
                        className="text-[10px] font-bold tracking-widest text-[#e95420] uppercase font-montserrat"
                    >
                        LEADERSHIP
                    </span>
                </div>

                {/* Heading */}
                <h2
                    className="text-4xl md:text-5xl font-bold text-[#0f223d]"
                    style={{ fontFamily: 'Georgia, serif' }}
                >
                    Board of{' '}
                    <span className="text-[#e95420]">Directors</span>
                </h2>

                {/* Ornamental divider */}
                <div className="flex items-center justify-center gap-2 mt-4">
                    <div className="w-16 h-[2px] bg-[#e95420]" />
                    <div className="w-2 h-2 rotate-45 bg-[#e95420]" />
                    <div className="w-16 h-[2px] bg-[#e95420]" />
                </div>
            </div>

            {/* ── Three Column Layout ── */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 gap-5 items-stretch" style={{ gridTemplateColumns: 'repeat(1,1fr)' }}>
                <div className="grid gap-5 items-stretch" style={{ gridTemplateColumns: '1fr 2fr 1fr' }}>

                    {/* ── Left Leader Card ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white rounded-2xl pt-8 pb-6 px-7 flex flex-col items-center border-t-4 border-[#e95420] shadow-sm h-full"
                    >
                        {/* Avatar circle with orange ring */}
                        <div className="w-24 h-24 rounded-full border-[3px] border-[#e95420] p-1 mb-4">
                            <div className="w-full h-full rounded-full bg-[#e95420] flex items-center justify-center">
                                <span
                                    className="text-2xl font-black text-white"
                                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                                >
                                    {leaders[0].initials}
                                </span>
                            </div>
                        </div>

                        <div className="text-center">
                            <p className="text-[#0f223d] font-bold text-base" style={{ fontFamily: 'Georgia, serif' }}>{leaders[0].name}</p>
                            <p className="text-[#e95420] text-[9px] font-black tracking-widest uppercase font-montserrat mt-0.5">
                                {leaders[0].role}
                            </p>
                        </div>

                        {/* Push signature to bottom */}
                        <div className="flex-1" />

                        <div className="pt-5 text-center border-t border-gray-100 w-full">
                            <p className="text-[#e95420] font-bold italic text-sm" style={{ fontFamily: 'Georgia, serif' }}>
                                {leaders[0].name}
                            </p>
                            <p className="text-[9px] font-black tracking-widest uppercase text-gray-400 font-montserrat mt-1">
                                Authorized Signatory
                            </p>
                        </div>
                    </motion.div>

                    {/* ── Middle: Welcome Letter ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-2.5"
                    >
                        <p className="text-[#e95420] font-bold text-[0.85rem] leading-snug" style={{ fontFamily: 'Georgia, serif' }}>
                            Dear Partners, Customers &amp; Employees,
                        </p>

                        <p className="text-gray-600 text-xs italic leading-relaxed font-montserrat">
                            I am pleased to welcome you to <strong className="text-[#0f223d] not-italic">Gaurya Technologies'</strong> official profile. As the Director, I would like to share our company's mission, values, and vision with you.
                        </p>

                        <p className="text-gray-600 text-xs italic leading-relaxed font-montserrat">
                            We believe in <strong className="text-[#0f223d] not-italic">Innovation, Security and Customer Success</strong>. These principles guide us in delivering powerful fintech solutions and making a positive impact on the digital economy.
                        </p>

                        <p className="text-gray-600 text-xs italic leading-relaxed font-montserrat">
                            Our journey began in <strong className="text-[#0f223d] not-italic">2026</strong>, and we owe our success to our dedicated team and loyal customers. Together, we will continue to drive Gaurya Technologies to even greater heights. Thank you for being part of our story.
                        </p>
                    </motion.div>

                    {/* ── Right Leader Card ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-white rounded-2xl pt-8 pb-6 px-7 flex flex-col items-center border-t-4 border-[#e95420] shadow-sm h-full"
                    >
                        {/* Avatar circle with orange ring */}
                        <div className="w-24 h-24 rounded-full border-[3px] border-[#e95420] p-1 mb-4">
                            <div className="w-full h-full rounded-full bg-[#e95420] flex items-center justify-center">
                                <span
                                    className="text-2xl font-black text-white"
                                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                                >
                                    {leaders[1].initials}
                                </span>
                            </div>
                        </div>

                        <div className="text-center">
                            <p className="text-[#0f223d] font-bold text-base" style={{ fontFamily: 'Georgia, serif' }}>{leaders[1].name}</p>
                            <p className="text-[#e95420] text-[9px] font-black tracking-widest uppercase font-montserrat mt-0.5">
                                {leaders[1].role}
                            </p>
                        </div>

                        {/* Push signature to bottom */}
                        <div className="flex-1" />

                        <div className="pt-5 text-center border-t border-gray-100 w-full">
                            <p className="text-[#e95420] font-bold italic text-sm" style={{ fontFamily: 'Georgia, serif' }}>
                                {leaders[1].name}
                            </p>
                            <p className="text-[9px] font-black tracking-widest uppercase text-gray-400 font-montserrat mt-1">
                                Authorized Signatory
                            </p>
                        </div>
                    </motion.div>

                </div>{/* end inner grid */}

            </div>{/* end outer wrapper */}
        </section>
    )
}

export default BoardOfDirectors

