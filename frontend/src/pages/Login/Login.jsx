import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, CheckCircle, ArrowRight } from 'lucide-react'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [emailFocused, setEmailFocused] = useState(false)
    const [passwordFocused, setPasswordFocused] = useState(false)
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()
        setErrorMessage('')
        setSuccessMessage('')

        if (!email || !password) {
            setErrorMessage('Please enter both email and password.')
            return
        }

        setIsLoading(true)

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            })
            const data = await res.json()

            if (data.success) {
                setIsLoading(false)
                setSuccessMessage('Successfully logged in! Accessing dashboard...')
                setTimeout(() => {
                    navigate('/dashboard')
                }, 1200)
            } else {
                setIsLoading(false)
                setErrorMessage(data.message || 'Invalid credentials. Please check your email and password.')
            }
        } catch {
            setIsLoading(false)
            setErrorMessage('Unable to connect to server. Please try again.')
        }
    }

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at 10% 10%, #FBF4DF 0%, #F3F4F6 55%, #ffffff 100%)', // Luxury gold-cream-white gradient
            fontFamily: 'Montserrat, sans-serif',
            color: '#0F223D', // Deep navy main text
            padding: '80px 24px 40px 24px',
            position: 'relative',
            overflow: 'hidden'
        }}>

            {/* Decorative Grid Pattern */}
            <div style={{
                position: 'absolute',
                inset: 0,
                opacity: 0.05,
                backgroundImage: 'radial-gradient(#0F223D 1px, transparent 1px)', // Deep navy dots pattern
                backgroundSize: '24px 24px',
                zIndex: 1,
                pointerEvents: 'none'
            }} />

            {/* Ambient animated floating background glows */}
            <div style={{
                position: 'absolute',
                top: '10%',
                right: '5%',
                width: '320px',
                height: '320px',
                background: 'radial-gradient(circle, #FBF4DF 0%, transparent 70%)',
                zIndex: 1,
                pointerEvents: 'none',
                filter: 'blur(45px)',
                opacity: 0.85,
                animation: 'float-blob-1 25s ease-in-out infinite'
            }} />
            <div style={{
                position: 'absolute',
                bottom: '10%',
                left: '5%',
                width: '300px',
                height: '300px',
                background: 'radial-gradient(circle, rgba(255, 90, 31, 0.07) 0%, transparent 70%)',
                zIndex: 1,
                pointerEvents: 'none',
                filter: 'blur(45px)',
                animation: 'float-blob-2 30s ease-in-out infinite'
            }} />
            <div style={{
                position: 'absolute',
                top: '40%',
                left: '25%',
                width: '280px',
                height: '280px',
                background: 'radial-gradient(circle, rgba(15, 34, 61, 0.05) 0%, transparent 70%)',
                zIndex: 1,
                pointerEvents: 'none',
                filter: 'blur(45px)',
                animation: 'float-blob-3 35s ease-in-out infinite'
            }} />

            {/* Main Single Centered Card matching layout shown in the reference image */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    width: '100%',
                    maxWidth: '430px',
                    backgroundColor: '#ffffff', // (Requested Color) Pure White card base
                    borderRadius: '20px', // Premium rounded corners
                    padding: '44px 36px',
                    boxShadow: '0 20px 40px -15px rgba(15, 34, 61, 0.12), 0 0 1px rgba(15, 34, 61, 0.1)', // #0F223D drop shadow
                    border: '1px solid rgba(15, 34, 61, 0.05)', // Subtle deep navy border
                    position: 'relative',
                    zIndex: 2,
                    overflow: 'hidden'
                }}
            >

                {/* Dynamic header line container */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #FBF4DF, #ff5a1f, #0F223D)' // Mix of cream-gold, orange and navy
                }} />

                {/* Title: LOGIN in brand orange */}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h2 style={{
                        fontSize: '1.6rem',
                        fontWeight: 900,
                        color: '#ff5a1f', // (Requested Color) Brand Orange title text
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        margin: 0
                    }}>
                        LOGIN
                    </h2>
                    <span style={{
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        letterSpacing: '0.15em',
                        color: '#0F223D',
                        textTransform: 'uppercase',
                        opacity: 0.8,
                        display: 'block',
                        marginTop: '6px'
                    }}>
                        Gaurya Technologies
                    </span>
                </div>

                {/* Action Validation Alerts */}
                <AnimatePresence mode="wait">
                    {errorMessage && (
                        <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            style={{
                                backgroundColor: '#fff5f5',
                                border: '1px solid #fed7d7',
                                color: '#e53e3e',
                                fontSize: '0.76rem',
                                fontWeight: 700,
                                padding: '10px 14px',
                                borderRadius: '8px',
                                marginBottom: '20px',
                                textAlign: 'center'
                            }}
                        >
                            {errorMessage}
                        </motion.div>
                    )}
                    {successMessage && (
                        <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            style={{
                                backgroundColor: '#f0fdf4',
                                border: '1px solid #dcfce7',
                                color: '#15803d',
                                fontSize: '0.76rem',
                                fontWeight: 700,
                                padding: '10px 14px',
                                borderRadius: '8px',
                                marginBottom: '20px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px'
                            }}
                        >
                            <CheckCircle size={14} />
                            {successMessage}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Credentials Form */}
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>

                    {/* Email container */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{
                            fontSize: '0.78rem',
                            fontWeight: 800,
                            color: '#0F223D', // (Requested Color) Deep navy label
                            fontFamily: 'Montserrat, sans-serif',
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em'
                        }}>
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onFocus={() => setEmailFocused(true)}
                            onBlur={() => setEmailFocused(false)}
                            placeholder="name@company.com"
                            style={{
                                width: '100%',
                                padding: '13px 16px',
                                background: '#F3F4F6', // (Requested Color) Light gray input canvas
                                border: emailFocused ? '1.5px solid #ff5a1f' : '1.5px solid #E5E7EB', // focus border turns orange
                                borderRadius: '8px',
                                fontSize: '0.82rem',
                                color: '#0a110d', // black text
                                outline: 'none',
                                fontFamily: 'Montserrat, sans-serif',
                                fontWeight: 600,
                                transition: 'all 0.25s ease',
                                boxShadow: emailFocused ? '0 0 0 3px rgba(255, 90, 31, 0.12)' : 'none'
                            }}
                        />
                    </div>

                    {/* Password container */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', position: 'relative' }}>
                        <label style={{
                            fontSize: '0.78rem',
                            fontWeight: 800,
                            color: '#0F223D', // (Requested Color) Deep navy label
                            fontFamily: 'Montserrat, sans-serif',
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em'
                        }}>
                            Password
                        </label>
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onFocus={() => setPasswordFocused(true)}
                                onBlur={() => setPasswordFocused(false)}
                                placeholder="••••••••"
                                style={{
                                    width: '100%',
                                    padding: '13px 44px 13px 16px',
                                    background: '#F3F4F6', // (Requested Color) Light gray input canvas
                                    border: passwordFocused ? '1.5px solid #ff5a1f' : '1.5px solid #E5E7EB', // focus border turns orange
                                    borderRadius: '8px',
                                    fontSize: '0.82rem',
                                    color: '#0a110d', // black text
                                    outline: 'none',
                                    fontFamily: 'Montserrat, sans-serif',
                                    fontWeight: 600,
                                    transition: 'all 0.25s ease',
                                    boxShadow: passwordFocused ? '0 0 0 3px rgba(255, 90, 31, 0.12)' : 'none'
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '16px',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: 0,
                                    zIndex: 3
                                }}
                            >
                                {showPassword ? (
                                    <EyeOff size={16} color="#94a3b8" />
                                ) : (
                                    <Eye size={16} color="#94a3b8" />
                                )}
                            </button>
                        </div>

                        {/* Forgot Password link matching layout, colored orange */}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px' }}>
                            <a
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                style={{
                                    fontSize: '0.74rem',
                                    color: '#ff5a1f', // (Requested Color) Orange link
                                    textDecoration: 'none',
                                    fontWeight: 700
                                }}
                            >
                                Forgot Password?
                            </a>
                        </div>
                    </div>

                    {/* Submit Trigger - Solid #0F223D (deep navy), transitions to Orange (#ff5a1f) on hover */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        style={{
                            width: '100%',
                            padding: '14px',
                            borderRadius: '8px',
                            border: 'none',
                            background: '#0F223D', // (Requested Color) Deep navy base
                            color: '#ffffff', // (Requested Color) White text
                            fontWeight: 800,
                            fontSize: '0.82rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            cursor: isLoading ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginTop: '12px',
                            fontFamily: 'Montserrat, sans-serif',
                            boxShadow: '0 4px 10px rgba(15, 34, 61, 0.15)',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            if (!isLoading) {
                                e.currentTarget.style.backgroundColor = '#ff5a1f' // (Requested Color) Brand Orange on hover
                                e.currentTarget.style.boxShadow = '0 6px 15px rgba(255, 90, 31, 0.25)'
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!isLoading) {
                                e.currentTarget.style.backgroundColor = '#0F223D'
                                e.currentTarget.style.boxShadow = '0 4px 10px rgba(15, 34, 61, 0.15)'
                            }
                        }}
                    >
                        {isLoading ? (
                            <div style={{
                                width: '16px',
                                height: '16px',
                                border: '2px solid rgba(255,255,255,0.3)',
                                borderTopColor: '#ffffff',
                                borderRadius: '50%',
                                animation: 'spin 0.8s linear infinite'
                            }} />
                        ) : (
                            <>
                                Sign In
                                <ArrowRight size={14} style={{ marginLeft: '6px' }} />
                            </>
                        )}
                    </button>
                </form>

                {/* Back Link */}
                <div style={{
                    textAlign: 'center',
                    marginTop: '28px',
                    fontSize: '0.76rem',
                    color: '#64748B',
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '4px'
                }}>
                    Back to{' '}
                    <a href="/" style={{ color: '#0F223D', textDecoration: 'none', fontWeight: 800 }}>
                        Home page
                    </a>
                </div>

            </motion.div>

            {/* Embedded Spinner and Float Blob CSS */}
            <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes float-blob-1 {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.08); }
          66% { transform: translate(-20px, 20px) scale(0.93); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes float-blob-2 {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-40px, 40px) scale(1.05); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes float-blob-3 {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(-20px, -30px) scale(0.9); }
          66% { transform: translate(40px, 15px) scale(1.1); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
      `}</style>
        </div>
    )
}

