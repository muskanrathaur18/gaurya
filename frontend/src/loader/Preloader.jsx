import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Preloader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0)
    const [count, setCount] = useState(0)
    const [visible, setVisible] = useState(true)

    useEffect(() => {
        let currentProgress = 0
        const interval = setInterval(() => {
            currentProgress += 1
            if (currentProgress >= 100) {
                currentProgress = 100
                clearInterval(interval)
            }
            setProgress(currentProgress)
        }, 20) // 20 * 100 = 2000ms loading duration

        return () => clearInterval(interval)
    }, [])

    // Sync count to progress with a slight delay or animation
    useEffect(() => {
        const start = count
        const end = progress
        if (start === end) return

        let current = start
        const duration = 120
        const stepTime = Math.abs(Math.floor(duration / (end - start || 1)))

        const timer = setInterval(() => {
            if (current < end) {
                current++
                setCount(current)
            } else {
                clearInterval(timer)
            }
        }, Math.max(stepTime, 2))

        return () => clearInterval(timer)
    }, [progress, count])

    useEffect(() => {
        if (progress === 100) {
            const timer = setTimeout(() => {
                setVisible(false)
                setTimeout(onComplete, 600) // allow exit animation to play
            }, 600)
            return () => clearTimeout(timer)
        }
    }, [progress, onComplete])

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] }
                    }}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 9999,
                        background: '#ffffff',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: "'Montserrat', sans-serif",
                        overflow: 'hidden',
                    }}
                >
                    {/* Very faint refined background grid for premium aesthetic */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        opacity: 0.015,
                        backgroundImage: 'linear-gradient(#0a192f 1px,transparent 1px),linear-gradient(90deg,#0a192f 1px,transparent 1px)',
                        backgroundSize: '30px 30px',
                        pointerEvents: 'none',
                    }} />

                    {/* Elegant ambient light-gold / orange glow in background */}
                    <div style={{
                        position: 'absolute',
                        width: '50vw',
                        height: '50vw',
                        maxWidth: 600,
                        maxHeight: 600,
                        background: 'radial-gradient(circle, rgba(255,90,31,0.04) 0%, transparent 70%)',
                        borderRadius: '50%',
                        filter: 'blur(60px)',
                        pointerEvents: 'none',
                    }} />

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 2 }}>

                        {/* Concentric Rotating Rings & Logo Container */}
                        <div style={{ position: 'relative', width: 140, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 28 }}>

                            {/* Outer Ring - Slow Clockwise */}
                            <motion.svg
                                animate={{ rotate: 360 }}
                                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                                style={{ position: 'absolute', width: '100%', height: '100%' }}
                                viewBox="0 0 100 100"
                            >
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="46"
                                    fill="none"
                                    stroke="#f1f5f9"
                                    strokeWidth="1.5"
                                />
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="46"
                                    fill="none"
                                    stroke="#ff5a1f"
                                    strokeWidth="1.5"
                                    strokeDasharray="60 120"
                                    strokeLinecap="round"
                                    style={{ opacity: 0.8 }}
                                />
                            </motion.svg>

                            {/* Inner Ring - Faster Counter-Clockwise */}
                            <motion.svg
                                animate={{ rotate: -360 }}
                                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                                style={{ position: 'absolute', width: '82%', height: '82%' }}
                                viewBox="0 0 100 100"
                            >
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="45"
                                    fill="none"
                                    stroke="rgba(10,25,47,0.03)"
                                    strokeWidth="1"
                                />
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="45"
                                    fill="none"
                                    stroke="#0a192f"
                                    strokeWidth="1.5"
                                    strokeDasharray="40 80"
                                    strokeLinecap="round"
                                    style={{ opacity: 0.15 }}
                                />
                            </motion.svg>

                            {/* Logo container with scale-up dynamic animation */}
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                style={{
                                    width: 98,
                                    height: 98,
                                    borderRadius: '50%',
                                    background: '#ffffff',
                                    boxShadow: '0 12px 30px rgba(10,25,47,0.06), 0 2px 10px rgba(255,90,31,0.04)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 2,
                                    border: '1px solid rgba(255,90,31,0.08)'
                                }}
                            >
                                <motion.img
                                    src="/assets/logo.png"
                                    alt="Gaurya"
                                    animate={{
                                        scale: [1, 1.05, 1],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: 'easeInOut'
                                    }}
                                    style={{
                                        width: 76,
                                        height: 76,
                                        objectFit: 'contain'
                                    }}
                                />
                            </motion.div>
                        </div>

                        {/* Branded text & elegant reveal */}
                        <div style={{ textAlign: 'center', marginBottom: 24 }}>
                            <motion.h1
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2, duration: 0.6 }}
                                style={{
                                    margin: 0,
                                    fontSize: '1.4rem',
                                    fontWeight: 900,
                                    color: '#0a192f',
                                    letterSpacing: '-0.02em',
                                    fontFamily: "'Montserrat', sans-serif"
                                }}
                            >
                                Gaurya <span style={{ color: '#ff5a1f' }}>Technologies</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.5 }}
                                transition={{ delay: 0.4, duration: 0.6 }}
                                style={{
                                    margin: '4px 0 0',
                                    fontSize: '0.62rem',
                                    fontWeight: 700,
                                    letterSpacing: '0.28em',
                                    textTransform: 'uppercase',
                                    color: '#0a192f',
                                }}
                            >
                                Empowering Digital Solutions
                            </motion.p>
                        </div>

                        {/* Modern percentage counter */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 8,
                            height: 20
                        }}>
                            <span style={{
                                fontSize: '0.85rem',
                                fontWeight: 700,
                                color: '#ff5a1f',
                                fontFamily: 'monospace',
                                letterSpacing: '0.05em'
                            }}>
                                {count}%
                            </span>
                        </div>

                        {/* Seamless, ultra-thin elegant loading line */}
                        <div style={{
                            width: 140,
                            height: 2,
                            background: '#f1f5f9',
                            borderRadius: 99,
                            marginTop: 12,
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <motion.div
                                style={{
                                    position: 'absolute',
                                    left: 0,
                                    top: 0,
                                    height: '100%',
                                    background: 'linear-gradient(90deg, #ff5a1f, #e04e18)',
                                    width: `${progress}%`,
                                }}
                                transition={{ ease: 'easeOut', duration: 0.1 }}
                            />
                        </div>

                    </div>

                    {/* Minimalist modern bottom label */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.3 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        style={{
                            position: 'absolute',
                            bottom: 30,
                            fontSize: '0.65rem',
                            fontWeight: 600,
                            color: '#0a192f',
                            letterSpacing: '0.05em'
                        }}
                    >
                        © {new Date().getFullYear()} GAURYA TECH. ALL RIGHTS RESERVED.
                    </motion.div>

                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default Preloader

