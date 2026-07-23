import React, { useState, useEffect, useRef, useMemo } from 'react'
import {
  motion,
  AnimatePresence,
  useAnimationControls,
  useSpring,
  useMotionValue,
  useTransform,
} from 'framer-motion'
import {
  Send,
  Trash2,
  X,
  Bot,
  Sparkles,
  User,
  MessageCircle,
} from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useTranslation } from 'react-i18next'

const RobotIcon = ({ isOpen }) => {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 1500, damping: 60, mass: 0.5 }
  const eyeX = useSpring(
    useTransform(mouseX, [0, window.innerWidth], [-12, 12]),
    springConfig,
  )
  const eyeY = useSpring(
    useTransform(mouseY, [0, window.innerHeight], [-12, 12]),
    springConfig,
  )
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <div className="relative flex items-center justify-center pointer-events-none">
      <svg
        width={isDesktop ? 40 : 30}
        height="40"
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-md"
      >
        <path
          d="M290.215 59.3438C294.856 60.0683 299.307 60.1136 304 60C304 60.66 304 61.32 304 62C310.486 63.7894 316.234 65.1381 323 65C325.938 66 325.938 66 328 67C328 67.66 328 68.32 328 69C329.25 69.0645 330.501 69.1289 331.789 69.1953C337.852 69.8721 342.909 72.2851 348.375 74.875C349.359 75.3223 350.342 75.7696 351.355 76.2305C358.601 79.5907 358.601 79.5907 360.549 81.5903C362.324 83.3145 363.612 83.4776 366 84C368.807 85.4604 371.45 87.1861 374.125 88.875C375.218 89.546 375.218 89.546 376.332 90.2305C377.029 90.6675 377.727 91.1045 378.445 91.5547C379.08 91.9516 379.714 92.3484 380.368 92.7573C382 94 382 94 384 97C384.99 97.33 385.98 97.66 387 98C387.33 98.66 387.66 99.32 388 100C388.639 100.289 389.279 100.578 389.938 100.875C392 102 392 102 393 104.063C393.33 104.702 393.66 105.341 394 106C394.639 106.144 395.279 106.289 395.938 106.438C398 107 398 107 399.379 109.305C401.022 112.037 402.618 113.599 405 115.688C411.855 122.398 416.343 130.696 421 139C421.381 139.675 421.762 140.35 422.154 141.045C437.046 167.871 442.399 199.85 446 230C447.174 230.073 447.174 230.073 448.371 230.148C449.383 230.223 450.395 230.298 451.438 230.375C452.447 230.445 453.456 230.514 454.496 230.586C455.322 230.723 456.149 230.859 457 231C457.33 231.66 457.66 232.32 458 233C459.65 233 461.3 233 463 233C463 233.66 463 234.32 463 235C463.784 235.083 464.568 235.165 465.375 235.25C466.241 235.498 467.108 235.745 468 236C468.673 237.33 469.338 238.664 470 240C471.427 241.611 472.911 243.171 474.438 244.688C475.22 245.475 476.002 246.263 476.809 247.074C478.935 249.194 478.935 249.194 482 250C482.37 251.324 482.698 252.659 483 254C484.252 255.941 484.252 255.941 485.836 257.828C486.406 258.546 486.975 259.264 487.563 260.004C488.76 261.488 489.961 262.97 491.164 264.449C496.91 271.709 499.342 278.269 500.188 287.438C500.267 288.266 500.347 289.094 500.429 289.948C501.144 298.579 501.184 307.22 501.188 315.875C501.189 316.917 501.189 316.917 501.191 317.98C501.185 353.598 501.185 353.598 491.152 363.914C490.103 364.944 489.052 365.972 488 367C485.555 369.423 483.114 371.85 480.676 374.279C478.95 375.994 477.217 377.701 475.477 379.4C474.671 380.194 473.865 380.987 473.035 381.805C472.307 382.516 471.579 383.227 470.828 383.96C468.927 385.892 468.927 385.892 467.935 388.2C467 390 467 390 464 391C462.86 392.173 461.722 393.347 460.59 394.527C457.146 397.718 452.611 401.551 447.91 402.359C445.759 402.84 445.759 402.84 444.777 405.234C442.193 409.255 438.669 410.947 434.563 413.25C433.799 413.696 433.035 414.142 432.248 414.602C426.556 417.871 426.556 417.871 423.812 418.507C423.214 418.67 422.616 418.832 422 419C421.67 419.66 421.34 420.32 421 421C418.677 421.701 416.342 422.365 414 423C411.691 423.99 410.093 424.92 408.188 426.562C405.225 428.509 402.485 428.665 399 429C399 429.66 399 430.32 399 431C397.35 431 395.7 431 394 431C394 431.66 394 432.32 394 433C393.237 433.144 392.474 433.289 391.688 433.438C388.363 434.133 386.435 434.566 384 437C380.875 437.125 380.875 437.125 378 437C378 437.66 378 438.32 378 439C375.03 439.33 372.06 439.66 369 440C369 440.66 369 441.32 369 442C367.989 441.959 366.979 441.918 365.938 441.875C361.819 442.006 358.882 442.733 355 444C355 444.66 355 445.32 355 446C350.969 447.152 347.834 448.028 343.613 447.887C337.843 447.816 332.319 449.209 326.7 450.394C279.366 460.245 230.629 459.949 183.347 449.982C177.069 448.679 171.402 447.786 165 448C162.237 447.522 159.704 446.773 157 446C157 445.34 157 444.68 157 444C156.325 443.867 155.649 443.734 154.953 443.598C154.061 443.421 153.169 443.244 152.25 443.062C150.927 442.801 150.927 442.801 149.578 442.535C148.727 442.359 147.877 442.182 147 442C146.294 441.854 145.587 441.709 144.859 441.559C143 441 143 441 140 439C136.875 438.833 136.875 438.833 134 439C134 438.34 134 437.68 134 437C132.577 437.062 132.577 437.062 131.125 437.125C128 437 128 437 126 435C123.326 434.109 120.763 433.523 118 433C118 432.34 118 431.68 118 431C116.35 431 114.7 431 113 431C113 430.34 113 429.68 113 429C111.928 428.897 110.855 428.794 109.75 428.688C106.026 428.005 104.769 427.387 102 425C99.409 423.481 97.273 422.815 94.3125 422.062C93.2194 421.712 92.1263 421.361 91 421C90.505 419.515 90.505 419.515 90 418C88.7703 417.901 88.7703 417.901 87.5157 417.801C82.9576 416.763 79.6554 414.687 75.75 412.188C75.0307 411.749 74.3114 411.31 73.5703 410.857C72.5378 410.207 72.5378 410.207 71.4844 409.543C70.8628 409.151 70.2411 408.76 69.6006 408.356C68 407 68 407 66.9659 404.919C65.6434 402.291 63.8586 402.051 61.2149 401.051C56.3854 398.76 49.4375 394.875 47 390C46.3607 389.711 45.7213 389.423 45.0625 389.125C43 388 43 388 42.2049 386.271C40.555 383.161 38.1641 380.957 35.6602 378.535C35.1374 378.02 34.6147 377.505 34.0761 376.974C31.8483 374.779 29.6089 372.596 27.3704 370.411C25.7337 368.811 24.1031 367.204 22.4727 365.598C21.9695 365.111 21.4663 364.624 20.9478 364.123C9.67723 353.01 10.927 336.957 10.8171 322.095C10.8095 320.022 10.8093 317.949 10.8125 315.875C10.8131 315.158 10.8137 314.441 10.8144 313.702C10.8343 304.951 10.9543 296.221 11.75 287.5C11.8117 286.75 11.8733 285.999 11.9368 285.226C12.8483 276.959 16.3868 270.3 21.5 263.812C27.1271 256.91 27.1271 256.91 31 249C32.3257 248.318 33.6607 247.654 35 247C36.6107 245.573 38.1711 244.089 39.6875 242.562C40.4751 241.78 41.2628 240.998 42.0743 240.191C44.1942 238.065 44.1942 238.065 45 235C48.4352 232.71 49.9854 232.822 54 233C54.33 232.34 54.66 231.68 55 231C57.5039 230.586 57.5039 230.586 60.5625 230.375C62.0804 230.263 62.0804 230.263 63.6289 230.148C64.4114 230.099 65.1939 230.05 66 230C66.1201 229.162 66.2401 228.323 66.3638 227.459C70.796 196.886 75.8985 166.343 91 139C91.54 138.015 91.54 138.015 92.0909 137.01C96.3524 129.329 100.827 122.513 106.957 116.148C109.974 112.975 112.573 109.641 115 106C115.639 105.876 116.279 105.753 116.938 105.625C119.959 104.709 120.473 102.656 122 100C122.99 99.67 123.98 99.34 125 99C125.495 98.01 125.495 98.01 126 97C126.99 96.67 127.98 96.34 129 96C129.588 95.4057 130.176 94.8115 130.781 94.1992C133.452 91.5524 136.294 89.7721 139.5 87.8125C140.069 87.4574 140.637 87.1022 141.223 86.7363C145.512 84.1137 145.512 84.1137 148.094 83.5117C150.194 83.0896 150.194 83.0896 152.141 81.2305C156.042 78.1874 160.253 76.3313 164.75 74.3125C165.606 73.9097 166.462 73.5068 167.344 73.0918C172.995 70.5358 177.804 69.37 184 69C184 68.34 184 67.68 184 67C186.883 65.6024 188.831 64.9965 192.063 65.0625C197.614 64.9744 202.67 63.4702 208 62C208 61.34 208 60.68 208 60C209.277 60.0309 210.555 60.0619 211.871 60.0938C216.129 60.0938 220.145 59.6078 224.342 58.9321C246.116 55.4737 268.479 55.8443 290.215 59.3438Z"
          fill="#3F61CE"
        />
        <path
          d="M247 128C253.762 135.741 252.48 150.111 253 160C255.31 160 257.62 160 260 160C260 166.6 260 173.2 260 180C253.25 182.25 253.25 182.25 250 183C249.879 183.808 249.758 184.616 249.633 185.449C249.381 187.052 249.381 187.052 249.125 188.688C248.881 190.271 248.881 190.271 248.633 191.887C248 195 248 195 246.93 197.52C245.649 200.495 245.649 200.495 246 206C253.92 206.33 261.84 206.66 270 207C270 207.99 270 208.98 270 210C270.66 210 271.32 210 272 210C271.34 208.35 270.68 206.7 270 205C270.66 205 271.32 205 272 205C273.109 206.772 274.136 208.596 275.125 210.438C278.073 215.682 281.327 219.939 285.496 224.258C287 226 287 226 287 228C287.592 228.267 288.183 228.534 288.793 228.809C291.038 230.021 292.491 231.291 294.312 233.062C313.137 249.733 340.121 257.08 364.875 256.132C382.494 255.039 398.217 250.188 412 239C413.485 238.01 413.485 238.01 415 237C414.67 237.763 414.34 238.526 414 239.312C412.826 241.991 412.826 241.991 413 245C414.664 246.769 414.664 246.769 416.812 248.438C422.322 252.923 422.322 252.923 424 256C424.074 259.426 424.074 259.426 423.688 263.312C423.335 267.061 422.998 270.714 423.02 274.48C423 278 423 278 422.51 281.612C421.898 286.325 421.841 290.985 421.826 295.733C421.82 296.672 421.813 297.612 421.806 298.579C421.792 300.605 421.78 302.631 421.77 304.657C421.754 307.864 421.73 311.071 421.705 314.278C421.635 323.392 421.574 332.506 421.523 341.619C421.491 347.205 421.45 352.79 421.403 358.375C421.387 360.501 421.375 362.626 421.366 364.752C421.354 367.72 421.33 370.687 421.303 373.655C421.302 374.532 421.302 375.408 421.301 376.311C421.25 380.604 421.15 384.159 419 388C415.984 390.455 413.567 391.85 409.801 392.844C405.443 394.17 401.831 396.097 397.875 398.312C390.743 402.201 383.666 405.29 376 408C374.813 408.459 373.626 408.918 372.402 409.391C335.313 423.307 295.48 428.235 256.062 428.188C254.781 428.187 254.781 428.187 253.473 428.187C239.563 428.166 225.823 427.654 212 426C211.075 425.893 210.151 425.786 209.198 425.675C170.42 421.086 132.491 410.764 99.0781 390.039C98.3656 389.6 97.6531 389.162 96.9189 388.709C93.4995 385.663 92.1485 382.163 91.5746 377.668C91.5512 376.449 91.5278 375.229 91.5037 373.973C91.4868 373.289 91.47 372.605 91.4527 371.9C91.4007 369.621 91.3699 367.342 91.3398 365.062C91.3084 363.425 91.2761 361.788 91.2429 360.151C91.1579 355.701 91.0941 351.251 91.0368 346.801C90.9998 343.985 90.9583 341.17 90.9158 338.354C90.757 327.576 90.6505 316.799 90.6072 306.02C90.5865 300.946 90.5533 295.871 90.4924 290.797C90.4324 285.775 90.4015 280.753 90.3918 275.73C90.3833 273.842 90.3645 271.953 90.3351 270.065C90.2963 267.457 90.2951 264.851 90.303 262.242C90.283 261.477 90.263 260.711 90.2424 259.923C90.282 257.02 90.3901 254.709 92.332 252.451C93.8231 251.218 95.4092 250.102 97 249C98.7913 246.508 99.0559 245.559 98.75 242.5C98.0447 240.149 97.1232 238.173 96 236C96.4731 236.364 96.9462 236.727 97.4336 237.102C98.8446 238.174 100.266 239.233 101.695 240.281C103.119 241.343 104.517 242.441 105.867 243.594C121.332 255.767 151.087 254.51 169.471 252.766C173.742 252.173 177.859 251.189 182 250C183.061 249.698 184.122 249.397 185.215 249.086C190.995 247.293 196.324 245.021 201.648 242.148C204 241 204 241 206.953 240.109C221.421 234.842 232.353 218.774 238.777 205.535C243.304 195.732 245.293 185.609 247 175C247.196 173.942 247.392 172.883 247.594 171.793C248.233 165.827 248.143 159.86 248.125 153.875C248.129 152.613 248.133 151.351 248.137 150.051C248.135 148.835 248.134 147.62 248.133 146.367C248.131 144.714 248.131 144.714 248.129 143.027C248.01 140.228 247.579 137.732 247 135C246.962 132.667 246.954 130.333 247 128Z"
          fill="#252FA5"
        />
        <g>
          <motion.circle
            cx="204.3"
            cy="330.1"
            r="28"
            fill="#17F8FA"
            style={{ x: eyeX, y: eyeY }}
          />
          <motion.circle
            cx="307.2"
            cy="330.1"
            r="28"
            fill="#11F8F9"
            style={{ x: eyeX, y: eyeY }}
          />
        </g>
      </svg>
    </div>
  )
}

export default function ChatBot({
  currentUser,
  setCurrentUser,
  users,
  setUsers,
}) {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true)
    window.addEventListener('open-chat', handleOpenChat)
    return () => window.removeEventListener('open-chat', handleOpenChat)
  }, [])

  const PREMADE_QA = useMemo(
    () => [
      {
        q: t('pages.chat.faq_cheap_products'),
        a: t('pages.chat.faq_cheap_products_answer'),
      },
      {
        q: t('pages.chat.faq_how_to_buy'),
        a: t('pages.chat.faq_how_to_buy_answer'),
      },
      {
        q: t('pages.chat.faq_free_shipping'),
        a: t('pages.chat.faq_free_shipping_answer'),
      },
      {
        q: t('pages.chat.faq_track_order'),
        a: t('pages.chat.faq_track_order_answer'),
      },
      {
        q: t('pages.chat.faq_return_policy'),
        a: t('pages.chat.faq_return_policy_answer'),
      },
      {
        q: t('pages.chat.faq_payment_methods'),
        a: t('pages.chat.faq_payment_methods_answer'),
      },
      {
        q: t('pages.chat.faq_original_products'),
        a: t('pages.chat.faq_original_products_answer'),
      },
      {
        q: t('pages.chat.faq_contact_support'),
        a: t('pages.chat.faq_contact_support_answer'),
      },
    ],
    [t],
  )

  const chatKey = currentUser?.id ? `chat_${currentUser.id}` : 'chat_guest'
  const [messages, setMessages] = useLocalStorage(chatKey, [
    {
      id: 1,
      sender: 'bot',
      text: t('pages.chat.greeting'),
      time: new Date().toISOString(),
    },
  ])

  const scrollRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current)
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, isTyping])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }
    if (isOpen) document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const handleSend = () => {
    if (!inputValue) return
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputValue,
      time: new Date().toISOString(),
    }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)

    const question = PREMADE_QA.find((qa) => qa.q === inputValue)
    setInputValue('')
    setIsTyping(true)

    setTimeout(() => {
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: question ? question.a : t('pages.chat.select_question'),
        time: new Date().toISOString(),
      }
      const finalMessages = [...newMessages, botMsg]
      setMessages(finalMessages)
      setIsTyping(false)
    }, 1500)
  }

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        sender: 'bot',
        text: t('pages.chat.chat_cleared'),
        time: new Date().toISOString(),
      },
    ])
  }

  const formatTime = (iso) => {
    const diff = Math.floor((new Date() - new Date(iso)) / 1000)
    const safeT = (key, fallback) => {
      const result = t(key)
      return result !== key ? result : fallback
    }

    if (diff < 60) return safeT('pages.chat.time_just_now', 'just now')

    const minutes = Math.floor(diff / 60)
    if (minutes < 60) {
      const key = safeT('pages.chat.time_m_ago', 'm ago')
      return `${minutes} ${key}`
    }

    const hours = Math.floor(minutes / 60)
    if (hours < 24) {
      const key = safeT('pages.chat.time_h_ago', 'hr ago')
      return `${hours} ${key}`
    }

    const days = Math.floor(hours / 24)
    if (days < 7) {
      const key = safeT('pages.chat.time_d_ago', 'days ago')
      return `${days} ${key}`
    }

    const weeks = Math.floor(days / 7)
    if (weeks < 4) {
      const key = safeT('pages.chat.time_w_ago', 'weeks ago')
      return `${weeks} ${key}`
    }

    const months = Math.floor(days / 30)
    if (months < 12) {
      const key = safeT('pages.chat.time_mo_ago', 'months ago')
      return `${months} ${key}`
    }

    const years = Math.floor(days / 365)
    const key = safeT('pages.chat.time_y_ago', 'years ago')
    return `${years} ${key}`
  }

  return (
    <div ref={containerRef}>
      {!isOpen && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-18 lg:bottom-10 right-5 lg:right-10 z-9999 cursor-pointer w-10 lg:w-14 h-10 lg:h-14 bg-primary text-white rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.3)] flex items-center justify-center overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
        >
          <MessageCircle size={20} className="absolute -z-1 text-red-700" />
          <RobotIcon isOpen={isOpen} />
        </motion.div>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-18 lg:bottom-6 right-4 lg:right-6 z-9999 w-[90%] sm:w-95 lg:w-90 h-[70vh] sm:h-112.5 lg:h-150 bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden"
          >
            <div className="px-2 lg:px-3 py-2 bg-linear-to-r from-primary to-[#6366f1] text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <div className=" rounded-full backdrop-blur-sm overflow-hidden w-10 h-10 flex items-center justify-center">
                  <RobotIcon isOpen={isOpen} />
                </div>
                <div className="flex flex-col mt-0.5">
                  <h3 className="font-bold text-[12px] lg:text-[14px] font-saira leading-none mb-0.5">
                    {t('pages.chat.support_title')}
                  </h3>
                  <span className="text-[9px] text-emerald-400 font-narrow font-bold uppercase tracking-widest">
                    {t('pages.chat.status_online')}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={clearChat}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                >
                  <Trash2 size={18} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-2 lg:px-3 py-6 space-y-4 bg-bg-light dark:bg-bg-dark no-scrollbar"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`flex items-start gap-1.5 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 -mt-3 ${msg.sender === 'user' ? 'bg-gray-200 text-gray-600' : 'bg-primary/10 text-primary'}`}
                    >
                      {msg.sender === 'user' ? (
                        <User size={16} />
                      ) : (
                        <Bot size={18} />
                      )}
                    </div>

                    <div
                      className={`px-2.5 py-1.5 rounded-2xl text-[13px] lg:text-[14px] leading-tight shadow-sm ${msg.sender === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'}`}
                    >
                      <p className="font-narrow">{msg.text}</p>
                      <span
                        className={`text-[9px] lg:text-[10px] mt-px block opacity-70 font-narrow ${msg.sender === 'user' ? 'text-left text-white' : 'text-right text-gray-700'}`}
                      >
                        {formatTime(msg.time)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center bg-primary/10 text-primary shrink-0 -mt-6">
                      <Bot size={14} />
                    </div>
                    <div className="bg-white border border-gray-100 p-2 rounded-2xl rounded-tl-none shadow-sm">
                      <div className="flex gap-1.5 py-0.5">
                        <motion.div
                          animate={{ y: [0, -6, 0] }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.6,
                            ease: 'easeInOut',
                          }}
                          className="w-1.5 h-1.5 bg-gray-500 rounded-full"
                        />
                        <motion.div
                          animate={{ y: [0, -6, 0] }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.6,
                            ease: 'easeInOut',
                            delay: 0.1,
                          }}
                          className="w-1.5 h-1.5 bg-gray-500 rounded-full"
                        />
                        <motion.div
                          animate={{ y: [0, -6, 0] }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.6,
                            ease: 'easeInOut',
                            delay: 0.2,
                          }}
                          className="w-1.5 h-1.5 bg-gray-500 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="py-2 flex flex-col dark:bg-bg-dark gap-2 overflow-hidden relative">
              <div className="absolute inset-y-0 left-0 w-8 bg-linear-to-r from-bg-light dark:from-bg-dark to-transparent z-10 pointer-events-none"></div>
              <div className="absolute inset-y-0 right-0 w-8 bg-linear-to-l from-bg-light dark:from-bg-dark  to-transparent z-10 pointer-events-none"></div>
              <MarqueeRow
                items={PREMADE_QA.slice(0, 3)}
                speed={90}
                direction="left"
                setInput={setInputValue}
              />
              <MarqueeRow
                items={PREMADE_QA.slice(3, 6)}
                speed={150}
                direction="right"
                setInput={setInputValue}
              />
              <MarqueeRow
                items={PREMADE_QA.slice(6)}
                speed={90}
                direction="left"
                setInput={setInputValue}
              />
            </div>
            <div className="p-3 bg-gray-300 border-t border-gray-100 flex items-center gap-2">
              <div className="flex-1 relative">
                <input
                  readOnly
                  value={inputValue}
                  placeholder={t('pages.chat.select_question')}
                  className="w-full px-3 py-2 pr-10 bg-gray-50 border border-gray-600 rounded-xl text-[13px] lg:text-sm outline-none text-gray-500 font-medium"
                />
                <Sparkles
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-primary/40"
                />
              </div>
              <button
                onClick={handleSend}
                disabled={!inputValue || isTyping}
                className="p-2 cursor-pointer bg-primary text-white rounded-xl shadow-lg hover:bg-primary/90 disabled:opacity-50 transition-all"
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const TypingIndicator = () => (
  <div className="flex gap-1 bg-white border border-gray-100 p-3 rounded-2xl w-fit">
    {[0, 0.1, 0.2].map((d) => (
      <motion.div
        key={d}
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 0.6, delay: d }}
        className="w-1.5 h-1.5 bg-gray-400 rounded-full"
      />
    ))}
  </div>
)

const MarqueeRow = ({ items, speed, direction, setInput }) => {
  const controls = useAnimationControls()
  const duplicatedItems = [...items, ...items, ...items, ...items]

  useEffect(() => {
    controls.start({
      x: direction === 'left' ? '-50%' : 0,
      transition: { duration: speed, ease: 'linear', repeat: Infinity },
    })
  }, [controls, direction, speed])

  return (
    <div
      className="flex w-full overflow-hidden"
      onMouseEnter={() => controls.stop()}
      onMouseLeave={() => {
        controls.start({
          x: direction === 'left' ? '-50%' : 0,
          transition: { duration: speed, ease: 'linear', repeat: Infinity },
        })
      }}
    >
      <motion.div
        initial={{ x: direction === 'left' ? 0 : '-50%' }}
        animate={controls}
        className="flex gap-2 px-2 whitespace-nowrap"
      >
        {duplicatedItems.map((item, i) => (
          <button
            key={i}
            onClick={() => setInput(item.q)}
            className="px-2 lg:px-3 py-1 lg:py-1.25 cursor-pointer bg-primary/5 dark:bg-bg-light hover:bg-primary hover:text-white text-[9px] lg:text-[10px] font-bold rounded-full transition-all border border-gray-200 whitespace-nowrap"
          >
            {item.q}
          </button>
        ))}
      </motion.div>
    </div>
  )
}
