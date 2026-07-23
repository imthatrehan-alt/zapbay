import React, { useRef, useState } from 'react'
import { useNavigate, useOutletContext, Link, Navigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { motion } from 'framer-motion'
import { SiFacebook, SiGoogle, SiApple } from 'react-icons/si'
import { Eye, EyeOff } from 'lucide-react'
import large2 from '../../assets/videos/large2.mp4'
import Input from '../reusable-components/Input'
import { useTranslation } from 'react-i18next'

const SignIn = () => {
  const { isLoggedIn, setCurrentUser, users, setUsers } = useOutletContext()
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const { t } = useTranslation()

  const [signInErr, setSignInErr] = useState({})
  const [emailNotExistErr, setEmailNotExistErr] = useState('')
  const [incorrectPassErr, setIncorrectPassErr] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState('')

  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  if (isLoggedIn) {
    return <Navigate to="/" replace />
  }
  const signInValidConfig = {
    email: [
      { required: true, message: 'enter your email' },
      {
        pattern: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
        message: 'enter a valid email',
      },
    ],
    password: [{ required: true, message: 'enter your password' }],
  }

  const validate = (data) => {
    const errors = {}
    Object.entries(signInValidConfig).forEach(([key, rules]) => {
      rules.some((rule) => {
        if (rule.required && !data[key]) {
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

  const handleSigninSubmit = (e) => {
    if (e) e.preventDefault()

    const formElement =
      e.target.tagName === 'FORM' ? e.target : e.target.closest('form')
    const formData = new FormData(formElement)
    const data = Object.fromEntries(formData.entries())

    const errors = validate(data)
    if (Object.keys(errors).length > 0) {
      setSignInErr(errors)
      return
    }

    const matchedUser = users.find(
      (user) => user.email.toLowerCase() === data.email.toLowerCase(),
    )

    if (matchedUser) {
      if (matchedUser.password === data.password) {
        setCurrentUser(matchedUser)

        enqueueSnackbar('Logged in successfully!', { variant: 'success' })
        navigate('/')
      } else {
        setIncorrectPassErr('Incorrect password!')
      }
    } else {
      setEmailNotExistErr("Email doesn't exist. Try signing up!")
    }
  }

  const handleEnter = (e, nextRef) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (nextRef && nextRef.current) {
        nextRef.current.focus()
      } else {
        handleSigninSubmit(e)
      }
    }
  }

  const divClass = 'group relative w-full'
  const inputClass =
    'peer w-full h-[50px] pt-4 pb-1 px-4 bg-white border border-gray-300 rounded-lg focus:border-primary outline-none transition-all placeholder-transparent text-gray-900'
  const labelClass =
    'absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none transition-all duration-200 group-focus-within:top-1 group-focus-within:translate-y-0 group-focus-within:text-[12px] group-focus-within:text-primary group-has-[input:not(:placeholder-shown)]:top-2 group-has-[input:not(:placeholder-shown)]:-translate-y-1 group-has-[input:not(:placeholder-shown)]:text-[12px]'

  return (
    <div className="flex h-screen w-full">
      <div className="w-full lg:w-[45%] flex flex-col items-center justify-center p-8 md:p-20 overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="mb-6">
            <h2 className="text-3xl font-saira font-bold text-gray-900 dark:text-text-dark -ml-1">
              {t('pages.auth.welcome_back')}
            </h2>
            <p className="text-gray-500 mt-1 text-sm">
              New to ZapBay?{' '}
              <Link
                to="/sign-up"
                className="text-primary font-narrow font-bold tracking-wider hover:underline"
              >
                {t('pages.auth.create_account_btn')}
              </Link>
            </p>
          </div>
          <form onSubmit={handleSigninSubmit} className="space-y-4">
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
                setSignInErr({})
                setEmailNotExistErr('')
              }}
              error={signInErr.email || emailNotExistErr}
              errClass="text-[10px] text-red-600 mt-1"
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
                  onChange={() => {
                    setSignInErr({})
                    setIncorrectPassErr('')
                  }}
                  error={signInErr.password || incorrectPassErr}
                  errClass="text-[10px] text-red-600 mt-1"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 z-20 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              <p className="text-primary text-xs font-bold font-narrow cursor-pointer hover:underline text-right">
                {t('pages.auth.forgot_password')}
              </p>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 bg-primary text-white font-saira font-bold rounded-full shadow-md hover:bg-primary/90 transition-all uppercase tracking-wider cursor-pointer"
            >
              {t('pages.auth.sign_in')}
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
            <button className="flex justify-center items-center gap-0.5 h-11.5 border border-gray-300 rounded-full hover:bg-gray-50 transition-all duration-300 hover:[&_svg]:-translate-x-1 hover:[&_p]:block hover:[&_p]:opacity-100 cursor-pointer group">
              <SiGoogle
                className="text-red-500 transition-all duration-300"
                size={18}
              />
              <p className="text-[18px] font-bold font-saira hidden group-hover:block transition-all duration-300">
                {t('pages.auth.google')}
              </p>
            </button>
            <button className="flex justify-center items-center gap-0.5 h-11.5 border border-gray-300 rounded-full hover:bg-gray-50 transition-all duration-300 hover:[&_svg]:-translate-x-1 hover:[&_p]:block hover:[&_p]:opacity-100 cursor-pointer group">
              <SiApple
                className="text-black transition-all duration-300"
                size={18}
              />
              <p className="text-[18px] font-bold font-saira hidden group-hover:block transition-all duration-300">
                {t('pages.auth.apple')}
              </p>
            </button>
            <button className="flex justify-center items-center gap-0.5 h-11.5 border border-gray-300 rounded-full hover:bg-gray-50 transition-all duration-300 hover:[&_svg]:-translate-x-1 hover:[&_p]:block hover:[&_p]:opacity-100 cursor-pointer group">
              <SiFacebook
                className="text-blue-600 transition-all duration-300"
                size={18}
              />
              <p className="text-[18px] font-bold font-saira hidden group-hover:block transition-all duration-300">
                {t('pages.auth.facebook')}
              </p>
            </button>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex w-[55%] p-4">
        <div className="relative w-full h-full overflow-hidden rounded-[2.5rem] shadow-2xl">
          <video
            src={large2}
            autoPlay
            muted
            loop
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute bottom-12 right-12 text-white z-880">
            <h1 className="text-5xl font-saira font-bold mb-2">ZapBay</h1>
            <p className="text-xl opacity-80 font-narrow">
              {t('pages.auth.tagline')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignIn
