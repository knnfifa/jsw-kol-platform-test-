import { useState } from 'react'
import { Link } from 'react-router-dom'

import { en } from '../languages/en'
import { th } from '../languages/th'

import influImage from '../assets/influ.jpg'

import './LoginPage.css'
import './RegisPage.css'

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Building2,
  ShieldCheck,
} from 'lucide-react'


type RegisPageProps = {
  language: 'en' | 'th'
  setLanguage: (language: 'en' | 'th') => void
}


function RegisPage({
  language,
  setLanguage,
}: RegisPageProps) {

  const text = language === 'en' ? en : th

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [position, setPosition] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [confirmPassword, setConfirmPassword] = useState('')


  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    position: '',
    password: '',
    confirmPassword: '',
  })


  // VALIDATION

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault()

    const newErrors = {
      firstName: '',
      lastName: '',
      email: '',
      position: '',
      password: '',
      confirmPassword: '',
    }


    if (!firstName.trim()) {
      newErrors.firstName =
        text.validation.firstNameRequired
    }


    if (!lastName.trim()) {
      newErrors.lastName =
        text.validation.lastNameRequired
    }


    if (!email.trim()) {

      newErrors.email =
        text.validation.emailRequired

    } else if (!/\S+@\S+\.\S+/.test(email)) {

      newErrors.email =
        text.validation.invalidEmail
    }


    if (!position) {
      newErrors.position =
        text.validation.positionRequired
    }


    if (!password) {

      newErrors.password =
        text.validation.passwordRequired

    } else if (password.length < 8) {

      newErrors.password =
        text.validation.passwordMinLength
    }


    // CONFIRM PASSWORD
    if (password && !confirmPassword) {
      newErrors.confirmPassword =
        text.validation.confirmPasswordRequired
    } else if (
      password &&
      confirmPassword &&
      confirmPassword !== password
    ) {
      newErrors.confirmPassword =
        text.validation.passwordsNotMatch
    }

    setErrors(newErrors)


    const hasError =
      Object.values(newErrors).some(
        (error) => error !== ''
      )


    if (!hasError) {
      console.log('Registration successful')
    }
  }


  return (

    <main className="register-page">


      {/* LEFT SIDE */}

      <section className="login-left">

        <div className="left-content">

          <div className="influ-image-wrapper">

            <img
              src={influImage}
              alt="Influencer"
              className="influ-image"
            />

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


            <div className="live-badge">
              <span className="live-dot" />
              Live creator
            </div>


            <div className="reach-badge">
              <strong>4.8M</strong>
              <span>TOTAL REACH</span>
            </div>

          </div>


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

        <button
          type="button"
          className="mobile-scroll-hint"
          onClick={() => {
            document
              .querySelector('.register-section')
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

      <section className="register-section">


        {/* LANGUAGE */}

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



        <div className="register-content">


          {/* HEADING */}

          <div className="register-page-heading">
            <h1>
              {text.register.title}
            </h1>
          </div>



          {/* REGISTER CARD */}

          <form
            className="register-card"
            onSubmit={handleSubmit}
          >


            <div className="register-card-head">

              <p className="register-description">
                {text.register.description}
              </p>

            </div>



            <div className="register-form-fields">


              {/* FIRST + LAST NAME */}

              <div className="register-name-row">


                {/* FIRST NAME */}

                <div className="register-form-group">

                  <label htmlFor="firstName">
                    {text.register.firstName}
                  </label>

                  <div className="register-input-wrapper">

                    <User
                      className="register-input-icon"
                      size={17}
                      strokeWidth={1.8}
                    />

                    <input
                      id="firstName"
                      type="text"
                      placeholder={text.register.firstName}
                      value={firstName}
                      onChange={(e) =>
                        setFirstName(e.target.value)
                      }
                    />

                  </div>


                  {errors.firstName && (
                    <p className="error-message">
                      {errors.firstName}
                    </p>
                  )}

                </div>



                {/* LAST NAME */}

                <div className="register-form-group">

                  <label htmlFor="lastName">
                    {text.register.lastName}
                  </label>

                  <div className="register-input-wrapper">

                    <User
                      className="register-input-icon"
                      size={17}
                      strokeWidth={1.8}
                    />

                    <input
                      id="lastName"
                      type="text"
                      placeholder={text.register.lastName}
                      value={lastName}
                      onChange={(e) =>
                        setLastName(e.target.value)
                      }
                    />

                  </div>


                  {errors.lastName && (
                    <p className="error-message">
                      {errors.lastName}
                    </p>
                  )}

                </div>

              </div>



              {/* EMAIL */}

              <div className="register-form-group">

                <label htmlFor="email">
                  {text.register.email}
                </label>

                <div className="register-input-wrapper">

                  <Mail
                    className="register-input-icon"
                    size={17}
                    strokeWidth={1.8}
                  />

                  <input
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                  />

                </div>


                {errors.email && (
                  <p className="error-message">
                    {errors.email}
                  </p>
                )}

              </div>



              {/* POSITION */}

              <div className="register-form-group">

                <label htmlFor="position">
                  {text.register.position}
                </label>

                <div className="register-input-wrapper">

                  <Building2
                    className="register-input-icon"
                    size={17}
                    strokeWidth={1.8}
                  />

                  <select
                    id="position"
                    value={position}
                    onChange={(e) =>
                      setPosition(e.target.value)
                    }
                    className={
                      position === ''
                        ? 'placeholder'
                        : ''
                    }
                  >

                    <option value="" disabled>
                      {text.register.selectPosition}
                    </option>

                    <option value="marketing">
                      Marketing
                    </option>

                    <option value="sales">
                      Marketing Manager
                    </option>

                    <option value="developer">
                      Director
                    </option>

                    <option value="other">
                      Accounting
                    </option>

                  </select>

                </div>


                {errors.position && (
                  <p className="error-message">
                    {errors.position}
                  </p>
                )}

              </div>



              {/* PASSWORD */}

              <div className="register-form-group">

                <label htmlFor="registerPassword">
                  {text.register.password}
                </label>

                <div className="register-input-wrapper">

                  <Lock
                    className="register-input-icon"
                    size={17}
                    strokeWidth={1.8}
                  />

                  <input
                    id="registerPassword"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={text.register.passwordPlaceholder}
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() =>
                      setShowPassword((current) => !current)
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


                {errors.password ? (
                  <p className="error-message">
                    {errors.password}
                  </p>
                ) : (
                  <span className="password-hint">
                    {text.register.passwordHint}
                  </span>
                )}

              </div>



              {/* CONFIRM PASSWORD */}

              <div className="register-form-group">

                <label htmlFor="confirmPassword">
                  {text.register.confirmPassword}
                </label>

                <div className="register-input-wrapper">

                  <Lock
                    className="register-input-icon"
                    size={17}
                    strokeWidth={1.8}
                  />

                  <input
                    id="confirmPassword"
                    type="password"
                    placeholder={
                      text.register.confirmPasswordPlaceholder
                    }
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                  />

                </div>


                {errors.confirmPassword && (
                  <p className="error-message">
                    {errors.confirmPassword}
                  </p>
                )}

              </div>



              {/* APPROVAL */}

              <div className="register-approval">

                <ShieldCheck
                  className="register-approval-icon"
                  size={17}
                  strokeWidth={1.8}
                />

                <span>
                  {text.register.approval}
                </span>

              </div>



              {/* SUBMIT */}

              <button
                type="submit"
                className="register-submit-button"
              >
                {text.register.submit} →
              </button>

            </div>



            {/* SIGN IN */}

            <div className="register-login-link">

              <p>
                {text.register.alreadyAccount}{' '}

                <Link to="/login">
                  {text.register.signIn}
                </Link>
              </p>

            </div>


          </form>

        </div>


      </section>

    </main>
  )
}


export default RegisPage