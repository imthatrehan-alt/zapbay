import React, { useRef, useState, useMemo } from 'react'
import { useNavigate, useOutletContext, Link, Navigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { motion } from 'framer-motion'
import { SiFacebook, SiGoogle, SiApple } from 'react-icons/si'
import { Eye, EyeOff } from 'lucide-react'
import large from '../../assets/videos/large.mp4'
import Input from '../reusable-components/Input'
import { useTranslation } from 'react-i18next'

const SignUp = () => {
  const { isLoggedIn, setCurrentUser, users, setUsers } = useOutletContext()
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const { t } = useTranslation()

  const [signUpErr, setSignUpErr] = useState({})
  const [emailExistErr, setEmailExistErr] = useState('')
  const [isAgreed, setIsAgreed] = useState(false)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const firstNameRef = useRef(null)
  const lastNameRef = useRef(null)
  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  if (isLoggedIn) {
    return <Navigate to="/" replace />
  }

  const signUpValidConfig = {
    firstName: [
      { required: true, message: 'enter your first name' },
      { minLength: 3, message: 'at least 3 characters long' },
    ],
    lastName: [
      { required: true, message: 'enter your last name' },
      { minLength: 3, message: 'at least 3 characters long' },
    ],
    email: [
      { required: true, message: 'enter your email' },
      {
        pattern: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
        message: 'enter a valid email',
      },
    ],
    password: [
      { required: true, message: 'enter a password' },
      {
        pattern: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
        message: 'at least 8 chars with 1 letter & 1 number',
      },
    ],
  }

  const validate = (data) => {
    const errors = {}
    Object.entries(signUpValidConfig).forEach(([key, rules]) => {
      rules.some((rule) => {
        if (rule.required && !data[key]) {
          errors[key] = rule.message
          return true
        }
        if (rule.minLength && data[key].length < rule.minLength) {
          errors[key] = rule.message
          return true
        }
        if (rule.pattern && !rule.pattern.test(data[key])) {
          errors[key] = rule.message
          return true
        }
        return false
      })
    })
    return errors
  }

  const randomColor = () =>
    '#' + Math.floor(Math.random() * 16777215).toString(16)

  const handleSignupSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    const data = {}
    for (const [key, value] of formData.entries()) {
      if (key !== 'checkbox') data[key] = value.trim()
    }

    const errors = validate(data)
    if (Object.keys(errors).length > 0) {
      setSignUpErr(errors)
      return
    }

    if (!isAgreed) {
      enqueueSnackbar('Please agree to the terms and conditions.', {
        variant: 'warning',
      })
      return
    }

    const isExisting = users.some(
      (user) => user.email.toLowerCase() === data.email.toLowerCase(),
    )
    if (isExisting) {
      setEmailExistErr('Email Already Registered!')
      return
    }

    const newUser = {
      ...data,
      profileImage: '',
      avatarBg: randomColor(),
      avatarText: randomColor(),
      id: Date.now(),
    }

    setUsers([...users, newUser])
    setCurrentUser(newUser)

    enqueueSnackbar('Account created successfully!', { variant: 'success' })
    navigate('/')
  }

  const handleEnter = (e, nextRef) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (nextRef && nextRef.current) {
        nextRef.current.focus()
      } else {
        handleSignupSubmit(e)
      }
    }
  }

  const passwordStrength = useMemo(() => {
    if (!password) return 0
    let strength = 0
    if (password.length >= 8) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++
    return strength
  }, [password])

  const strengthConfig = [
    { label: '', color: 'bg-gray-200' },
    { label: 'Weak', color: 'bg-red-500' },
    { label: 'Fair', color: 'bg-orange-400' },
    { label: 'Good', color: 'bg-yellow-400' },
    { label: 'Strong', color: 'bg-green-500' },
  ]

  const divClass = 'group relative w-full'
  const labelClass =
    'absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none transition-all duration-200 ' +
    'group-focus-within:top-1 group-focus-within:translate-y-0 group-focus-within:text-[12px] group-focus-within:text-primary ' +
    'group-has-[input:not(:placeholder-shown)]:top-2 group-has-[input:not(:placeholder-shown)]:-translate-y-1 group-has-[input:not(:placeholder-shown)]:text-[12px] ' +
    'group-has-[data-has-error="true"]:top-2 group-has-[data-has-error="true"]:-translate-y-2 group-has-[data-has-error="true"]:text-[16px]'

  const inputClass =
    'peer w-full h-[50px] pt-4 pb-1 px-4 bg-white border border-gray-300 rounded-lg focus:border-primary outline-none transition-all placeholder-transparent text-gray-900'

  return (
    <div className="flex h-screen w-full">
      <div className="hidden lg:flex w-[55%] p-4">
        <div className="relative w-full h-full overflow-hidden rounded-[2.5rem] shadow-2xl">
          <video
            src={large}
            autoPlay
            muted
            loop
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute bottom-12 left-12 text-white z-880">
            <h1 className="text-5xl font-saira font-bold mb-2">ZapBay</h1>
            <p className="text-xl opacity-80 font-narrow">
              {t('pages.auth.tagline')}
            </p>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-[45%] flex flex-col items-center justify-center p-8 md:p-20 overflow-y-auto no-scrollbar">
        <div className="w-full max-w-md">
          <div className="mb-6">
            <h2 className="text-3xl font-saira font-bold text-gray-900 dark:text-text-dark -ml-1">
              {t('pages.auth.create_account')}
            </h2>
            <p className="text-gray-500 mt-1 text-sm">
              Already a member?{' '}
              <Link
                to="/sign-in"
                className="text-primary font-narrow font-bold tracking-wider hover:underline"
              >
                {t('pages.auth.sign_in')}
              </Link>
            </p>
          </div>

          <form onSubmit={handleSignupSubmit} className="space-y-4">
            <div className="flex gap-3">
              <Input
                name="firstName"
                id="firstName"
                label={t('pages.auth.first_name')}
                placeholder=" "
                divClass={divClass}
                inputClass={inputClass}
                labelClass={labelClass}
                inputRef={firstNameRef}
                onKeyDown={(e) => handleEnter(e, lastNameRef)}
                onChange={() => setSignUpErr({ ...signUpErr, firstName: '' })}
                error={signUpErr.firstName}
                errClass="text-[10px] text-red-600 mt-0.75 translate-x-1"
              />
              <Input
                name="lastName"
                id="lastName"
                label={t('pages.auth.last_name')}
                placeholder=" "
                divClass={divClass}
                inputClass={inputClass}
                labelClass={labelClass}
                inputRef={lastNameRef}
                onKeyDown={(e) => handleEnter(e, emailRef)}
                onChange={() => setSignUpErr({ ...signUpErr, lastName: '' })}
                error={signUpErr.lastName}
                errClass="text-[10px] text-red-600 mt-0.75 translate-x-1"
              />
            </div>

            <Input
              name="email"
              id="email"
              label={t('pages.auth.email')}
              placeholder=" "
              divClass={divClass}
              inputClass={inputClass}
              labelClass={labelClass}
              inputRef={emailRef}
              onKeyDown={(e) => handleEnter(e, passwordRef)}
              onChange={() => {
                setSignUpErr({ ...signUpErr, email: '' })
                setEmailExistErr('')
              }}
              error={signUpErr.email || emailExistErr}
              errClass="text-[10px] text-red-600 mt-0.75"
            />

            <div className="space-y-2">
              <div className="relative group">
                <Input
                  name="password"
                  id="password"
                  label={t('pages.auth.password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder=" "
                  divClass={divClass}
                  inputClass={inputClass}
                  labelClass={labelClass}
                  inputRef={passwordRef}
                  onKeyDown={(e) => handleEnter(e, null)}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setSignUpErr({ ...signUpErr, password: '' })
                  }}
                  error={signUpErr.password}
                  errClass="text-[10px] text-red-600 mt-0.75"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 z-20 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {password && (
                <div className="px-1">
                  <div className="flex gap-1.5 h-1 mt-2">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`h-full flex-1 rounded-full transition-all duration-500 ${
                          level <= passwordStrength
                            ? strengthConfig[passwordStrength].color
                            : 'bg-gray-100'
                        }`}
                      />
                    ))}
                  </div>
                  <p
                    className={`text-[11px] font-medium mt-1.5 ${passwordStrength > 0 ? 'text-gray-700' : 'text-gray-400'}`}
                  >
                    {strengthConfig[passwordStrength].label}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-start gap-3 py-2">
              <input
                type="checkbox"
                id="agree"
                name="checkbox"
                checked={isAgreed}
                onChange={(e) => setIsAgreed(e.target.checked)}
                className="mt-1 accent-blue-600 w-4 h-4 cursor-pointer"
              />
              <label
                htmlFor="agree"
                className="text-[12px] text-gray-500 leading-tight cursor-pointer"
              >
                By creating an account, you agree to our{' '}
                <span
                  onClick={() => {
                    navigate('/terms')
                    window.scrollTo(0, 0)
                  }}
                  className="text-primary hover:underline"
                >
                  {t('pages.auth.user_agreement')}
                </span>{' '}
                and{' '}
                <span
                  onClick={() => {
                    navigate('/privacy-policy')
                    window.scrollTo(0, 0)
                  }}
                  className="text-primary hover:underline"
                >
                  {t('pages.auth.privacy_policy')}
                </span>
                .
              </label>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full cursor-pointer py-3 bg-primary text-white font-saira font-bold rounded-full shadow-md hover:bg-primary/90 transition-all uppercase tracking-wider"
            >
              {t('pages.auth.create_account_btn')}
            </motion.button>
          </form>
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200"></span>
            </div>
            <div className="relative flex justify-center text-[12px] uppercase tracking-widest">
              <span className="bg-white dark:bg-bg-dark px-4 text-gray-500 font-narrow font-bold">
                {t('pages.auth.or_continue_with')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <button className="flex justify-center items-center gap-0.5 h-11.5 border border-gray-300 rounded-full hover:bg-gray-50 transition-all duration-300 hover:[&_svg]:-translate-x-1 hover:[&_p]:block hover:[&_p]:opacity-100 cursor-pointer">
              <SiGoogle
                className="text-red-500 transition-all duration-300"
                size={18}
              />
              <p className="text-[18px] font-bold font-saira hidden transition-all duration-300 opacity-0">
                {t('pages.auth.google')}
              </p>
            </button>
            <button className="flex justify-center items-center gap-0.5 h-11.5 border border-gray-300 rounded-full hover:bg-gray-50 transition-all duration-300 hover:[&_svg]:-translate-x-1 hover:[&_p]:block hover:[&_p]:opacity-100 cursor-pointer">
              <SiApple
                className="text-black transition-all duration-300"
                size={18}
              />
              <p className="text-[18px] font-bold font-saira hidden transition-all duration-300 opacity-0">
                {t('pages.auth.apple')}
              </p>
            </button>
            <button className="flex justify-center items-center gap-0.5 h-11.5 border border-gray-300 rounded-full hover:bg-gray-50 transition-all duration-300 hover:[&_svg]:-translate-x-1 hover:[&_p]:block hover:[&_p]:opacity-100 cursor-pointer">
              <SiFacebook
                className="text-blue-600 transition-all duration-300"
                size={18}
              />
              <p className="text-[18px] font-bold font-saira hidden transition-all duration-300 opacity-0">
                {t('pages.auth.facebook')}
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignUp
