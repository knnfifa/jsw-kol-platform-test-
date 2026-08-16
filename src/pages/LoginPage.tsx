import { useState } from 'react'
import './LoginPage.css'
import influImage from '../assets/influ.jpg'
import { Link } from 'react-router-dom'

import { en } from '../languages/en'
import { th } from '../languages/th'

import {
  Lock,
  Mail,
  Eye,
  EyeOff,
} from 'lucide-react'


type LoginPageProps = {
  language: 'en' | 'th'
  setLanguage: (language: 'en' | 'th') => void
}


function LoginPage({
  language,
  setLanguage,
}: LoginPageProps) {

  const text = language === 'en' ? en : th

  const [usernameOrEmail, setUsernameOrEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [errors, setErrors] = useState({
    usernameOrEmail: '',
    password: '',
  })


  // VALIDATION

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault()

    const newErrors = {
      usernameOrEmail: '',
      password: '',
    }


    // Username / Email

    if (!usernameOrEmail.trim()) {

      newErrors.usernameOrEmail =
        text.validation.usernameOrEmailRequired

    } else if (
      usernameOrEmail.includes('@') &&
      !/\S+@\S+\.\S+/.test(usernameOrEmail)
    ) {

      newErrors.usernameOrEmail =
        text.validation.invalidEmail
    }


    // Password

    if (!password) {

      newErrors.password =
        text.validation.passwordRequired

    } else if (password.length < 8) {

      newErrors.password =
        text.validation.passwordMinLength
    }


    setErrors(newErrors)

    const hasError =
      Object.values(newErrors).some(
        (error) => error !== ''
      )


    if (!hasError) {
      console.log('Login successful')
    }
  }


  return (
    <main className="login-page">


      {/* LEFT SIDE */}

      <section className="login-left">

        <div className="left-content">


          {/* Influencer Image */}

          <div className="influ-image-wrapper">

            <img
              src={influImage}
              alt="Influencer"
              className="influ-image"
            />


            {/* Floating Emoji */}

            <div className="floating-badge emoji-heart">
              😍
            </div>

            <div className="floating-badge emoji-fire">
              🔥
            </div>

            <div className="floating-badge emoji-purple">
              💜
            </div>

            <div className="floating-badge emoji-sparkle">
              ✨
            </div>


            {/* Live Creator */}

            <div className="live-badge">
              <span className="live-dot" />
              Live creator
            </div>


            {/* Reach */}

            <div className="reach-badge">

              <strong>
                4.8M
              </strong>

              <span>
                TOTAL REACH
              </span>

            </div>

          </div>


          {/* Intro Text */}

          <div className="intro-text">

            <span className="intro-label">
              JSW KOL PLATFORM
            </span>

            <h2>
              Make creator
              <br />
              work <span>work.</span>
            </h2>

            <p>
              A simpler way to manage campaigns, creators,
              approvals, and results.
            </p>

          </div>

        </div>


        <div className="left-footer">
          © JSW All rights reserved
        </div>


        {/* Scroll Down */}

        <button
          type="button"
          className="mobile-scroll-hint"
          onClick={() => {
            document
              .querySelector('.login-section')
              ?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              })
          }}
        >
          <span>SCROLL DOWN</span>
          <b>Join</b>
        </button>

      </section>



      {/* RIGHT SIDE */}

      <section className="login-section">


        {/* Language Switcher */}

        <div className="language-switcher">

          <button
            type="button"
            className={language === 'en' ? 'active' : ''}
            onClick={() => setLanguage('en')}
          >
            EN
          </button>

          <button
            type="button"
            className={language === 'th' ? 'active' : ''}
            onClick={() => setLanguage('th')}
          >
            ไทย
          </button>

        </div>



        {/* LOGIN CONTENT */}

        <div className="login-content">


          {/* LOGIN PAGE HEADING */}

          <div className="login-page-heading">

            <div className="login-icon">

              <Lock
                size={24}
                strokeWidth={1.8}
              />

            </div>


            <h1>
              {text.login.title}
            </h1>

          </div>



          {/* LOGIN CARD */}

          <form
            className="login-card"
            onSubmit={handleSubmit}
          >


            {/* Description */}

            <div className="login-card-head">

              <p className="form-description">
                {text.login.description}
              </p>

            </div>



            {/* FORM FIELDS */}

            <div className="login-form-fields">


              {/* Username / Email */}

              <div className="form-group">

                <label htmlFor="usernameOrEmail">
                  {text.login.usernameOrEmail}
                </label>


                <div className="input-wrapper">

                  <Mail
                    className="input-icon"
                    size={17}
                    strokeWidth={1.8}
                  />


                  <input
                    id="usernameOrEmail"
                    type="text"
                    placeholder="Enter username or email"
                    value={usernameOrEmail}
                    onChange={(e) =>
                      setUsernameOrEmail(e.target.value)
                    }
                  />

                </div>


                {errors.usernameOrEmail && (

                  <p className="error-message">
                    {errors.usernameOrEmail}
                  </p>

                )}

              </div>



              {/* Password */}

              <div className="form-group">

                <label htmlFor="password">
                  {text.login.password}
                </label>


                <div className="input-wrapper">

                  <Lock
                    className="input-icon"
                    size={17}
                    strokeWidth={1.8}
                  />


                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    className="password-input"
                  />


                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(
                        (current) => !current
                      )
                    }
                    aria-label={
                      showPassword
                        ? 'Hide password'
                        : 'Show password'
                    }
                  >

                    {showPassword ? (

                      <EyeOff
                        size={17}
                        strokeWidth={1.8}
                      />

                    ) : (

                      <Eye
                        size={17}
                        strokeWidth={1.8}
                      />

                    )}

                  </button>

                </div>


                {errors.password && (

                  <p className="error-message">
                    {errors.password}
                  </p>

                )}

              </div>



              {/* Forgot Password */}

              <a
                className="forgot-password"
                href="#"
              >
                {text.login.forgotPassword}
              </a>



              {/* Sign In */}

              <button
                className="sign-in-button"
                type="submit"
              >
                {text.login.signIn} →
              </button>

            </div>



            {/* REGISTER LINKS */}

            <div className="register-links">

              <p>
                {text.login.staffMember}{' '}

                <Link to="/register">
                  {text.login.registerAccount}
                </Link>
              </p>


              <p>
                {text.login.kolInfluencer}{' '}

                <a href="#">
                  {text.login.registerKol}
                </a>
              </p>

            </div>

          </form>

        </div>


        {/* FOOTER */}

        <div className="login-mobile-footer">
          <a href="/login#privacy">Privacy</a>

          <span></span>

          <a href="/login#terms">Terms</a>

          <span></span>

          <a href="/login#help">Help Center</a>
        </div>

      </section>

    </main>
  )
}


export default LoginPage