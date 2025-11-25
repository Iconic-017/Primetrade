import React, { useState } from 'react'
import API, { SERVER_URL } from '../services/api'
import { useNavigate, Link } from 'react-router-dom'
import '../Register.css'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [err, setErr] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isFocused, setIsFocused] = useState({ name: false, email: false, password: false })
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [showTermsModal, setShowTermsModal] = useState(false)
  const [showPrivacyModal, setShowPrivacyModal] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const nav = useNavigate()

  const onChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
    
    if (e.target.name === 'password') {
      checkPasswordStrength(e.target.value)
    }
  }

  const checkPasswordStrength = (password) => {
    let strength = 0
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++
    setPasswordStrength(strength)
  }

  const onSubmit = async e => {
    e.preventDefault()
    setErr('')
    if (!form.name || !form.email || !form.password) return setErr('All fields are required')
    
    setIsLoading(true)
    try {
      const res = await API.post('/auth/register', form)
      localStorage.setItem('token', res.data.token)
      setTimeout(() => nav('/'), 800)
    } catch (error) {
      setErr(error.response?.data?.message || 'Registration failed')
      setIsLoading(false)
    }
  }

  const handleFocus = (field) => () => setIsFocused({ ...isFocused, [field]: true })
  const handleBlur = (field) => () => setIsFocused({ ...isFocused, [field]: false })

  const getPasswordStrengthText = () => {
    const texts = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong']
    return texts[passwordStrength] || ''
  }

  const getPasswordStrengthColor = () => {
    const colors = ['#e53e3e', '#ed8936', '#ecc94b', '#48bb78', '#38a169']
    return colors[passwordStrength] || '#e2e8f0'
  }

  return (
    <div className="register-container">
      <div className="register-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>
      
      <div className="register-card">
        <div className="register-header">
          <div className="logo-container">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M19 7C19 9.76142 16.7614 12 14 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M5 7C5 9.76142 7.23858 12 10 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h1>Create Account</h1>
          </div>
          <p className="register-subtitle">Join us today and get started</p>
        </div>

        <form className="register-form" onSubmit={onSubmit}>
          {err && (
            <div className="error-message">
              <span className="error-icon">⚠</span>
              {err}
            </div>
          )}
           <div className="input-group">
             <div className={`input-container ${isFocused.name ? 'focused' : ''} ${form.name ? 'has-value' : ''}`}>
               <input 
                name="name" 
                type="text"
                value={form.name}
                onChange={onChange}
                onFocus={handleFocus('name')}
                onBlur={handleBlur('name')}
                className="form-input"
                required
              />
              <label className="input-label">Full Name</label>
              <div className="input-underline"></div>
            </div>
          </div>

          <div className="input-group">
            <div className={`input-container ${isFocused.email ? 'focused' : ''} ${form.email ? 'has-value' : ''}`}>
              <input 
                name="email" 
                type="email"
                value={form.email}
                onChange={onChange}
                onFocus={handleFocus('email')}
                onBlur={handleBlur('email')}
                className="form-input"
                required
              />
              <label className="input-label">Email Address</label>
              <div className="input-underline"></div>
            </div>
          </div>

          <div className="input-group">
            <div className={`input-container ${isFocused.password ? 'focused' : ''} ${form.password ? 'has-value' : ''}`}>
              <input 
                name="password" 
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={onChange}
                onFocus={handleFocus('password')}
                onBlur={handleBlur('password')}
                className="form-input"
                required
              />

              
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7s1.95-3.23 5.06-5.06" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M1 1l22 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M9.88 9.88a3 3 0 0 0 4.24 4.24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>


              <label className="input-label">Password</label>
              <div className="input-underline"></div>
            </div>
            
            {form.password && (
              <div className="password-strength">
                <div className="strength-bar">
                  <div 
                    className="strength-fill"
                    style={{
                      width: `${(passwordStrength / 4) * 100}%`,
                      backgroundColor: getPasswordStrengthColor()
                    }}
                  ></div>
                </div>
                <span 
                  className="strength-text"
                  style={{ color: getPasswordStrengthColor() }}
                >
                  {getPasswordStrengthText()}
                </span>
              </div>
            )}
            
            <div className="password-requirements">
              <div className={`requirement ${form.password?.length >= 8 ? 'met' : ''}`}>
                <span className="requirement-icon">
                  {form.password?.length >= 8 ? '✓' : '•'}
                </span>
                At least 8 characters
              </div>
              <div className={`requirement ${/[A-Z]/.test(form.password) ? 'met' : ''}`}>
                <span className="requirement-icon">
                  {/[A-Z]/.test(form.password) ? '✓' : '•'}
                </span>
                One uppercase letter
              </div>
              <div className={`requirement ${/[0-9]/.test(form.password) ? 'met' : ''}`}>
                <span className="requirement-icon">
                  {/[0-9]/.test(form.password) ? '✓' : '•'}
                </span>
                One number
              </div>
              <div className={`requirement ${/[^A-Za-z0-9]/.test(form.password) ? 'met' : ''}`}>
                <span className="requirement-icon">
                  {/[^A-Za-z0-9]/.test(form.password) ? '✓' : '•'}
                </span>
                One special character
              </div>
            </div>
          </div>

          <div className="form-options">
            <label className="terms-agreement">
              <input type="checkbox" required />
              <span className="checkmark"></span>
              I agree to the 
              <button type="button" onClick={() => setShowTermsModal(true)} className="terms-link">
                Terms of Service
              </button> 
              and 
              <button type="button" onClick={() => setShowPrivacyModal(true)} className="terms-link">
                Privacy Policy
              </button>
            </label>
          </div>

          <button 
            type="submit" 
            className={`register-button ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="button-spinner"></div>
                Creating Account...
              </>
            ) : (
              'Create Account'
            )}
          </button>

        <div className="register-divider">
             <span>or sign up with</span>
           </div>

           {/* <div className="social-register">
             <button type="button" className="social-button google" onClick={() => { window.location.href = `${SERVER_URL}/auth/google`; }}>
               <svg className="social-icon" viewBox="0 0 24 24">
                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
               </svg>
               Google
             </button>            
           </div> */}

           <div className="register-footer">
             Already have an account? 
             <Link to="/login" className="login-link">Sign in</Link>
           </div>
        </form>
      </div>

      {/* Terms of Service Modal */}
      <TermsModal 
        isOpen={showTermsModal}
        onClose={() => setShowTermsModal(false)}
      />

      {/* Privacy Policy Modal */}
      <PrivacyModal
        isOpen={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
      />
    </div>
  )
}

// Terms of Service Modal Component
function TermsModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Terms of Service</h2>
          <button onClick={onClose} className="modal-close-btn">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        
        <div className="modal-body">
          <div className="terms-content">
            <section className="terms-section">
              <h3>1. Acceptance of Terms</h3>
              <p>By accessing and using this service, you accept and agree to be bound by the terms and provision of this agreement.</p>
            </section>

            <section className="terms-section">
              <h3>2. Use License</h3>
              <p>Permission is granted to temporarily use this service for personal, non-commercial transitory viewing only.</p>
              <ul>
                <li>You must not modify or copy the materials</li>
                <li>Use the materials for any commercial purpose</li>
                <li>Attempt to decompile or reverse engineer any software</li>
                <li>Remove any copyright or other proprietary notations</li>
              </ul>
            </section>

            <section className="terms-section">
              <h3>3. User Account</h3>
              <p>When you create an account with us, you must provide accurate and complete information. You are responsible for safeguarding your password and for all activities that occur under your account.</p>
            </section>

            <section className="terms-section">
              <h3>4. Content</h3>
              <p>Our service allows you to post, link, store, share and otherwise make available certain information. You are responsible for the content that you post.</p>
            </section>

            <section className="terms-section">
              <h3>5. Termination</h3>
              <p>We may terminate or suspend your account immediately, without prior notice, for conduct that we believe violates these Terms of Service or is harmful to other users.</p>
            </section>

            <section className="terms-section">
              <h3>6. Changes to Terms</h3>
              <p>We reserve the right to modify these terms at any time. We will provide notice of significant changes through our service.</p>
            </section>
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="modal-agree-btn">
            I Understand
          </button>
        </div>
      </div>
    </div>
  )
}

// Privacy Policy Modal Component
function PrivacyModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Privacy Policy</h2>
          <button onClick={onClose} className="modal-close-btn">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        
        <div className="modal-body">
          <div className="privacy-content">
            <section className="privacy-section">
              <h3>1. Information We Collect</h3>
              <p>We collect information you provide directly to us, including:</p>
              <ul>
                <li><strong>Personal Information:</strong> Name, email address, and contact details</li>
                <li><strong>Account Information:</strong> Username, password, and profile information</li>
                <li><strong>Content:</strong> Information you post, upload, or create using our services</li>
              </ul>
            </section>

            <section className="privacy-section">
              <h3>2. How We Use Your Information</h3>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Provide, maintain, and improve our services</li>
                <li>Send you technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Monitor and analyze trends and usage</li>
                <li>Detect, prevent, and address technical issues</li>
              </ul>
            </section>

            <section className="privacy-section">
              <h3>3. Information Sharing</h3>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share information only in the following circumstances:</p>
              <ul>
                <li>With your consent</li>
                <li>To comply with legal obligations</li>
                <li>To protect and defend our rights and property</li>
                <li>With service providers who assist our operations</li>
              </ul>
            </section>

            <section className="privacy-section">
              <h3>4. Data Security</h3>
              <p>We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.</p>
            </section>

            <section className="privacy-section">
              <h3>5. Your Rights</h3>
              <p>You have the right to:</p>
              <ul>
                <li>Access and receive a copy of your personal data</li>
                <li>Rectify or update your personal data</li>
                <li>Delete your personal data</li>
                <li>Restrict or object to our processing of your data</li>
                <li>Data portability</li>
              </ul>
            </section>

            <section className="privacy-section">
              <h3>6. Cookies</h3>
              <p>We use cookies and similar tracking technologies to track activity on our service and hold certain information to improve user experience.</p>
            </section>

            <section className="privacy-section">
              <h3>7. Changes to This Policy</h3>
              <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page.</p>
            </section>

            <section className="privacy-section">
              <h3>8. Contact Us</h3>
              <p>If you have any questions about this Privacy Policy, please contact us at:</p>
              <div className="contact-info">
                <p>Email: privacy@yourapp.com</p>
                <p>Address: 123 Business Street, City, Country</p>
              </div>
            </section>
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="modal-agree-btn">
            I Understand
          </button>
        </div>
      </div>
    </div>
  )
}