import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { api } from '../../services/api.js'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'

import 'swiper/css'

export default function TrustedPartners() {
    const [partners, setPartners] = useState([])
    const [swiperRef, setSwiperRef] = useState(null)
    const [activeGroup, setActiveGroup] = useState(0)

    useEffect(() => {
        const loadPartners = async () => {
            try {
                const data = await api.partners.getAll();
                setPartners(data);
            } catch (err) {
                console.error("Failed to load partners: ", err);
            }
        };

        loadPartners();

        window.addEventListener('gaurya_partners_update', loadPartners)
        return () => {
            window.removeEventListener('gaurya_partners_update', loadPartners)
        }
    }, [])

    let displayPartners = [...partners]
    if (displayPartners.length > 0 && displayPartners.length < 8) {
        while (displayPartners.length < 8) {
            displayPartners = [...displayPartners, ...partners]
        }
    }

    const handleSlideChange = (swiper) => {
        const total = displayPartners.length
        if (total === 0) return
        const middle = Math.floor(total / 2)
        if (swiper.realIndex < middle) {
            setActiveGroup(0)
        } else {
            setActiveGroup(1)
        }
    }

    return (
        <section className="py-10 px-6 md:px-16 lg:px-24 bg-[#F5F4F0]/30 z-10 relative w-full overflow-hidden">
            <div className="max-w-5xl mx-auto w-full">

                {/* Headings Matching Reference Style */}
                <div className="text-center space-y-3 mb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#F15A24]/30 bg-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F15A24]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[#F15A24]">Our Trusted Partners</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-[#1A2B48] tracking-tight">
                        Collaborating with Industry Partners
                    </h2>
                    <p className="text-[#1A2B48]/70 text-xs font-semibold max-w-xl mx-auto">
                        8+ leading businesses rely on Gaurya Technologies for premium digital billing & payment solutions
                    </p>
                </div>

                {/* styles to custom style bullets & arrow icons */}
                <style dangerouslySetInnerHTML={{
                    __html: `
                    .custom-bullet {
                        background: #F15A24 !important;
                        opacity: 0.25;
                        width: 8px;
                        height: 8px;
                        border-radius: 50%;
                        cursor: pointer;
                        border: none;
                        outline: none;
                        padding: 0;
                        transition: all 0.3s ease;
                    }
                    .bullet-active {
                        opacity: 1 !important;
                        width: 22px !important;
                        border-radius: 4px !important;
                    }
                    .swiper-custom-btn {
                        color: #F15A24 !important;
                        background-color: transparent !important;
                        width: 30px;
                        height: 30px;
                        border: 2px solid #F15A24 !important;
                        border-radius: 50%;
                        cursor: pointer;
                        transition: all 0.3s ease;
                        font-size: 11px;
                        font-weight: 1000;
                        padding: 0;
                        outline: none;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .swiper-custom-btn:hover {
                        opacity: 0.7;
                    }
                    .partners-swiper-container {
                        position: relative;
                        padding-left: 10px;
                        padding-right: 10px;
                    }
                `}} />

                {/* Swiper Display */}
                <div className="partners-swiper-container w-full overflow-hidden">
                    <Swiper
                        onSwiper={setSwiperRef}
                        onSlideChange={handleSlideChange}
                        modules={[Navigation, Pagination]}
                        spaceBetween={20}
                        slidesPerView={1}
                        loop={displayPartners.length > 0}
                        navigation={false}
                        pagination={false}
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 20
                            },
                            768: {
                                slidesPerView: 3,
                                spaceBetween: 24
                            },
                            1024: {
                                slidesPerView: 4,
                                spaceBetween: 28
                            }
                        }}
                        className="partners-swiper animate-fade-in"
                    >
                        {displayPartners.map((client, idx) => {
                            return (
                                <SwiperSlide key={idx} style={{ height: 'auto' }}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                                        className="bg-white border border-[#EDEDE9] hover:border-[#F15A24]/30 rounded-xl p-5 hover:shadow-md transition-all duration-300 flex flex-col justify-between items-center text-center group shadow-sm min-h-[220px] h-full"
                                    >
                                        <div className="w-full h-20 flex items-center justify-center">
                                            <img
                                                src={client.logo}
                                                alt={client.name}
                                                className="h-16 w-auto max-h-full max-w-full object-contain mx-auto filter group-hover:scale-[1.05] transition-transform duration-300"
                                            />
                                        </div>
                                        <div className="space-y-1.5 mt-3 w-full">
                                            <h4 className="text-[#1A2B48] text-xs font-bold tracking-tight group-hover:text-[#F15A24] transition-colors duration-200">
                                                {client.name}
                                            </h4>
                                            <span className="block text-[8px] font-black text-[#F15A24] uppercase tracking-widest">
                                                {client.sector}
                                            </span>
                                            <p className="text-[#1A2B48]/70 text-[9px] leading-relaxed font-semibold">
                                                {client.desc}
                                            </p>
                                        </div>
                                    </motion.div>
                                </SwiperSlide>
                            )
                        })}
                    </Swiper>
                </div>

                {/* Custom 2-Dot Navigation & Pagination Controls */}
                <div className="flex items-center justify-center gap-5 mt-6 relative h-10 select-none">
                    {/* Prev Button */}
                    <button
                        onClick={() => swiperRef && swiperRef.slidePrev()}
                        className="swiper-custom-btn"
                        aria-label="Previous slide"
                    >
                        &lt;
                    </button>

                    {/* Custom 2-Dot Pagination */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => {
                                if (swiperRef) {
                                    swiperRef.slideToLoop(0)
                                }
                            }}
                            className={`custom-bullet ${activeGroup === 0 ? 'bullet-active' : ''}`}
                            aria-label="First half"
                        />
                        <button
                            onClick={() => {
                                if (swiperRef) {
                                    const total = displayPartners.length
                                    const middle = Math.floor(total / 2)
                                    swiperRef.slideToLoop(middle)
                                }
                            }}
                            className={`custom-bullet ${activeGroup === 1 ? 'bullet-active' : ''}`}
                            aria-label="Second half"
                        />
                    </div>

                    {/* Next Button */}
                    <button
                        onClick={() => swiperRef && swiperRef.slideNext()}
                        className="swiper-custom-btn"
                        aria-label="Next slide"
                    >
                        &gt;
                    </button>
                </div>

            </div>
        </section>
    )
}

