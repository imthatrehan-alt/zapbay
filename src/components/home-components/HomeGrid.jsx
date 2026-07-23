import { Gamepad2Icon, Headphones, LaptopMinimal, Watch } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-fade'

function HomeGrid() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [isHovered1, setIsHovered1] = useState(false)
  const [isHovered2, setIsHovered2] = useState(false)

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const initialCards = [
    {
      id: 1,
      gradient: 'from-[#1F4E79] via-[#5E89B3] to-[#DCE8F3]',
      badge: t('pages.home.grid_badge_1'),
      badgeColor: 'bg-sky-600/50 text-blue-200 border border-sky-900/40',
      title: t('pages.home.grid_title_1'),
      desc: t('pages.home.grid_desc_1'),
      cta: t('pages.home.grid_cta_1'),
      rotate: 'rotate-0',
      Icon: LaptopMinimal,
      navigate: 'laptops',
    },
    {
      id: 2,
      gradient: 'from-[#1F6A4A] via-[#5A9078] to-[#DDEBE4]',
      badge: t('pages.home.grid_badge_2'),
      badgeColor:
        'bg-emerald-500/30 text-emerald-200 border border-emerald-500/10',
      title: t('pages.home.grid_title_2'),
      desc: t('pages.home.grid_desc_2'),
      cta: t('pages.home.grid_cta_2'),
      rotate: 'rotate-0',
      Icon: Gamepad2Icon,
      navigate: 'gaming-consoles',
    },
    {
      id: 3,
      gradient: 'from-[#6A4B2F] via-[#A67C52] to-[#E6D0A8]',
      badge: t('pages.home.grid_badge_3'),
      badgeColor:
        'bg-yellow-600/30 text-yellow-200 border border-yellow-500/10',
      title: t('pages.home.grid_title_3'),
      desc: t('pages.home.grid_desc_3'),
      cta: t('pages.home.grid_cta_3'),
      rotate: 'rotate-0',
      Icon: Headphones,
      navigate: 'headphones',
    },
    {
      id: 4,
      gradient: 'from-[#3E356C] via-[#6A6FB0] to-[#D7D8F8]',
      badge: t('pages.home.grid_badge_4'),
      badgeColor:
        'bg-purple-600/30 text-purple-200 border border-purple-500/10',
      title: t('pages.home.grid_title_4'),
      desc: t('pages.home.grid_desc_4'),
      cta: t('pages.home.grid_cta_4'),
      rotate: 'rotate-15',
      Icon: Watch,
      navigate: 'smartwatches',
    },
  ]

  const [cards, setCards] = useState(() => {
    return [...initialCards].sort(() => 0.5 - Math.random())
  })

  const shuffleCards = () => {
    setIsHovered1(false)
    setIsHovered2(false)
    setCards([...cards].sort(() => 0.5 - Math.random()))
  }

  const createRipple = (event) => {
    const button = event.currentTarget
    const circle = document.createElement('span')
    const diameter = Math.max(button.clientWidth, button.clientHeight)
    const radius = diameter / 2
    const rect = button.getBoundingClientRect()

    circle.style.width = `${diameter}px`
    circle.style.height = `${diameter}px`
    circle.style.left = `${event.clientX - rect.left - radius}px`
    circle.style.top = `${event.clientY - rect.top - radius}px`
    circle.style.position = 'absolute'
    circle.style.borderRadius = '50%'
    circle.style.backgroundColor = '#aed1f53c'
    circle.style.transform = 'scale(0)'
    circle.style.animation = 'ripple-effect 600ms ease-out'
    circle.style.pointerEvents = 'none'

    const ripple = button.getElementsByClassName('ripple-effect')[0]
    if (ripple) ripple.remove()
    circle.classList.add('ripple-effect')
    button.appendChild(circle)
  }

  const Icon1 = cards[0].Icon
  const Icon2 = cards[1].Icon
  const Icon3 = cards[2].Icon
  const Icon4 = cards[3].Icon

  return (
    <>
        <div className="hidden md:grid grid-cols-1 md:grid-cols-12 gap-4 px-0 max-w-full lg:max-w-7xl mx-auto w-full">
          <div
            className={`${isHovered1 ? 'md:col-span-6' : 'md:col-span-7'} bg-linear-to-r ${cards[0].gradient} rounded-2xl p-4 py-6 lg:py-6 lg:p-8 flex items-center justify-center min-h-52 lg:min-h-58 transition-all ease-linear duration-1000`}
          >
            <div className="flex items-center justify-between gap-4 w-full">
              <div className="flex items-center justify-start flex-col gap-y-2 w-[60%]">
                <div className="flex justify-start items-center w-full">
                  <div
                    className={`flex items-center gap-1.5 w-fit ml-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cards[0].badgeColor}`}
                  >
                    {cards[0].badge}
                  </div>
                </div>
                <div className="flex justify-start items-center w-full mt-1 text-text-dark font-semibold font-saira text-[20px] lg:text-[26px] tracking-tight leading-tight">
                  <span dangerouslySetInnerHTML={{ __html: cards[0].title }} />
                </div>
                <div className="flex justify-start items-center w-full -mt-2 text-text-dark font-narrow text-[16px] tracking-wide">
                  <span>{cards[0].desc}</span>
                </div>
                <div className="flex justify-start items-center w-full mt-1 ml-6 lg:ml-12 text-text-dark font-saira text-[13px] lg:text-[15px] tracking-tighter">
                  <button
                    onClick={() => {
                      window.scrollTo(0, 0)
                      navigate(`/category/${cards[0].navigate}`)
                      return createRipple
                    }}
                    className="cursor-pointer relative overflow-hidden px-1.5 py-0.75 border-[0.5px] border-text-dark hover:bg-gray-200/30 rounded-md"
                  >
                    {cards[0].cta}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-end w-[40%]">
                <Icon1
                  className={`text-white opacity-50 mr-5 ${cards[0].rotate}`}
                  size={140}
                />
              </div>
            </div>
          </div>
          <div
            onMouseEnter={() => setIsHovered1(true)}
            onMouseLeave={() => setIsHovered1(false)}
            className={`${isHovered1 ? 'md:col-span-6' : 'md:col-span-5'} bg-linear-to-r ${cards[1].gradient} rounded-2xl px-4 py-6 lg:py-6 lg:px-6 flex items-center justify-center min-h-52 lg:min-h-58 transition-all ease-linear duration-1000`}
          >
            <div className="flex items-center justify-between gap-4 w-full">
              <div className="flex items-center justify-start flex-col gap-y-2 w-[60%]">
                <div className="flex justify-start items-center w-full">
                  <div
                    className={`flex items-center gap-1.5 w-fit ml-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cards[1].badgeColor}`}
                  >
                    {cards[1].badge}
                  </div>
                </div>
                <div className="flex justify-start items-center w-full mt-1 text-text-dark font-semibold font-saira text-[20px] lg:text-[26px] tracking-tight leading-tight">
                  <span dangerouslySetInnerHTML={{ __html: cards[1].title }} />
                </div>
                <div className="flex justify-start items-center w-full -mt-2 text-text-dark font-narrow text-[16px] tracking-wide">
                  <span>{cards[1].desc}</span>
                </div>
                <div className="flex justify-start items-center w-full mt-1 ml-6 lg:ml-12 text-text-dark font-saira text-[13px] lg:text-[15px] tracking-tighter">
                  <button
                    onClick={() => {
                      window.scrollTo(0, 0)
                      navigate(`/category/${cards[1].navigate}`)
                      return createRipple
                    }}
                    className="cursor-pointer relative overflow-hidden px-1.5 py-0.75 border-[0.5px] border-text-dark hover:bg-gray-200/30 rounded-md"
                  >
                    {cards[1].cta}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-end w-[40%]">
                <Icon2
                  className={`text-white opacity-50 mr-5 ${cards[1].rotate}`}
                  size={140}
                />
              </div>
            </div>
          </div>
          <div
            onMouseEnter={() => setIsHovered2(true)}
            onMouseLeave={() => setIsHovered2(false)}
            className={`${isHovered2 ? 'md:col-span-6' : 'md:col-span-5'} bg-linear-to-r ${cards[2].gradient} rounded-2xl p-4 py-6 lg:py-6 lg:p-6 flex items-center justify-center min-h-52 lg:min-h-58 transition-all ease-linear duration-1000`}
          >
            <div className="flex items-center justify-between gap-4 w-full">
              <div className="flex items-center justify-start flex-col gap-y-2 w-[60%]">
                <div className="flex justify-start items-center w-full">
                  <div
                    className={`flex items-center gap-1.5 w-fit ml-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cards[2].badgeColor}`}
                  >
                    {cards[2].badge}
                  </div>
                </div>
                <div className="flex justify-start items-center w-full mt-1 text-text-dark font-semibold font-saira text-[20px] lg:text-[26px] tracking-tight leading-tight">
                  <span dangerouslySetInnerHTML={{ __html: cards[2].title }} />
                </div>
                <div className="flex justify-start items-center w-full -mt-2 text-text-dark font-narrow text-[16px] tracking-wide">
                  <span>{cards[2].desc}</span>
                </div>
                <div className="flex justify-start items-center w-full mt-1 ml-6 lg:ml-12 text-text-dark font-saira text-[13px] lg:text-[15px] tracking-tighter">
                  <button
                    onClick={() => {
                      window.scrollTo(0, 0)
                      navigate(`/category/${cards[2].navigate}`)
                      return createRipple
                    }}
                    className="cursor-pointer relative overflow-hidden px-1.5 py-0.75 border-[0.5px] border-text-dark hover:bg-gray-200/30 rounded-md"
                  >
                    {cards[2].cta}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-end w-[40%]">
                <Icon3
                  className={`text-white opacity-50 mr-5 ${cards[2].rotate}`}
                  size={140}
                />
              </div>
            </div>
          </div>
          <div
            className={`${isHovered2 ? 'md:col-span-6' : 'md:col-span-7'} bg-linear-to-r ${cards[3].gradient} rounded-2xl p-4 py-6 lg:py-6 lg:p-6 flex items-center justify-center min-h-52 lg:min-h-58 transition-all ease-linear duration-1000`}
          >
            <div className="flex items-center justify-between gap-4 w-full">
              <div className="flex items-center justify-start flex-col gap-y-2 w-[60%]">
                <div className="flex justify-start items-center w-full">
                  <div
                    className={`flex items-center gap-1.5 w-fit ml-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cards[3].badgeColor}`}
                  >
                    {cards[3].badge}
                  </div>
                </div>
                <div className="flex justify-start items-center w-full mt-1 text-text-dark font-semibold font-saira text-[20px] lg:text-[26px] tracking-tight leading-tight">
                  <span dangerouslySetInnerHTML={{ __html: cards[3].title }} />
                </div>
                <div className="flex justify-start items-center w-full -mt-2 text-text-dark font-narrow text-[16px] tracking-wide">
                  <span>{cards[3].desc}</span>
                </div>
                <div className="flex justify-start items-center w-full mt-1 ml-6 lg:ml-12 text-text-dark font-saira text-[13px] lg:text-[15px] tracking-tighter">
                  <button
                    onClick={() => {
                      window.scrollTo(0, 0)
                      navigate(`/category/${cards[3].navigate}`)
                      return createRipple
                    }}
                    className="cursor-pointer relative overflow-hidden px-1.5 py-0.75 border-[0.5px] border-text-dark hover:bg-gray-200/30 rounded-md"
                  >
                    {cards[3].cta}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-end w-[40%]">
                <Icon4
                  className={`text-white opacity-50 mr-5 ${cards[3].rotate}`}
                  size={140}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="block md:hidden gap-4 px-0 max-w-full lg:max-w-7xl mx-auto w-full">
          <Swiper
            effect={'fade'}
            modules={[Autoplay, Pagination, Navigation, EffectFade]}
            autoplay={{
              delay: 5500,
              disableOnInteraction: false,
            }}
            className="w-full h-full"
          >
            <SwiperSlide
              key={1}
              className="flex items-center justify-center w-full"
            >
              <div
                className={` bg-linear-to-r ${cards[0].gradient} rounded-2xl p-4 py-6 lg:py-6 lg:p-8 flex items-center justify-center min-h-55.5 lg:min-h-58 transition-all ease-linear duration-1000`}
              >
                <div className="flex items-center justify-between gap-4 w-full">
                  <div className="flex items-center justify-start flex-col gap-y-2 w-[60%]">
                    <div className="flex justify-start items-center w-full">
                      <div
                        className={`flex items-center gap-1.5 w-fit ml-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cards[0].badgeColor}`}
                      >
                        {cards[0].badge}
                      </div>
                    </div>
                    <div className="flex justify-start items-center w-full mt-1 text-text-dark font-semibold font-saira text-[20px] lg:text-[26px] tracking-tight leading-tight">
                      <span
                        dangerouslySetInnerHTML={{ __html: cards[0].title }}
                      />
                    </div>
                    <div className="flex justify-start items-center w-full -mt-2 text-text-dark font-narrow text-[16px] tracking-wide">
                      <span>{cards[0].desc}</span>
                    </div>
                    <div className="flex justify-start items-center w-full mt-1 ml-6 lg:ml-12 text-text-dark font-saira text-[13px] lg:text-[15px] tracking-tighter">
                      <button
                        onClick={() => {
                          window.scrollTo(0, 0)
                          navigate(`/category/${cards[0].navigate}`)
                          return createRipple
                        }}
                        className="cursor-pointer relative overflow-hidden px-1.5 py-0.75 border-[0.5px] border-text-dark hover:bg-gray-200/30 rounded-md"
                      >
                        {cards[0].cta}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-end w-[40%]">
                    <Icon1
                      className={`text-white opacity-50 mr-5 ${cards[0].rotate}`}
                      size={140}
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide
              key={2}
              className="flex items-center justify-center w-full"
            >
              <div
                onMouseEnter={() => setIsHovered1(true)}
                onMouseLeave={() => setIsHovered1(false)}
                className={`bg-linear-to-r ${cards[1].gradient} rounded-2xl px-4 py-6 lg:py-6 lg:px-6 flex items-center justify-center min-h-55.5 lg:min-h-58 transition-all ease-linear duration-1000`}
              >
                <div className="flex items-center justify-between gap-4 w-full">
                  <div className="flex items-center justify-start flex-col gap-y-2 w-[60%]">
                    <div className="flex justify-start items-center w-full">
                      <div
                        className={`flex items-center gap-1.5 w-fit ml-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cards[1].badgeColor}`}
                      >
                        {cards[1].badge}
                      </div>
                    </div>
                    <div className="flex justify-start items-center w-full mt-1 text-text-dark font-semibold font-saira text-[20px] lg:text-[26px] tracking-tight leading-tight">
                      <span
                        dangerouslySetInnerHTML={{ __html: cards[1].title }}
                      />
                    </div>
                    <div className="flex justify-start items-center w-full -mt-2 text-text-dark font-narrow text-[16px] tracking-wide">
                      <span>{cards[1].desc}</span>
                    </div>
                    <div className="flex justify-start items-center w-full mt-1 ml-6 lg:ml-12 text-text-dark font-saira text-[13px] lg:text-[15px] tracking-tighter">
                      <button
                        onClick={() => {
                          window.scrollTo(0, 0)
                          navigate(`/category/${cards[1].navigate}`)
                          return createRipple
                        }}
                        className="cursor-pointer relative overflow-hidden px-1.5 py-0.75 border-[0.5px] border-text-dark hover:bg-gray-200/30 rounded-md"
                      >
                        {cards[1].cta}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-end w-[40%]">
                    <Icon2
                      className={`text-white opacity-50 mr-5 ${cards[1].rotate}`}
                      size={140}
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide
              key={3}
              className="flex items-center justify-center w-full"
            >
              <div
                onMouseEnter={() => setIsHovered2(true)}
                onMouseLeave={() => setIsHovered2(false)}
                className={` bg-linear-to-r ${cards[2].gradient} rounded-2xl p-4 py-6 lg:py-6 lg:p-6 flex items-center justify-center min-h-55.5 lg:min-h-58 transition-all ease-linear duration-1000`}
              >
                <div className="flex items-center justify-between gap-4 w-full">
                  <div className="flex items-center justify-start flex-col gap-y-2 w-[60%]">
                    <div className="flex justify-start items-center w-full">
                      <div
                        className={`flex items-center gap-1.5 w-fit ml-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cards[2].badgeColor}`}
                      >
                        {cards[2].badge}
                      </div>
                    </div>
                    <div className="flex justify-start items-center w-full mt-1 text-text-dark font-semibold font-saira text-[20px] lg:text-[26px] tracking-tight leading-tight">
                      <span
                        dangerouslySetInnerHTML={{ __html: cards[2].title }}
                      />
                    </div>
                    <div className="flex justify-start items-center w-full -mt-2 text-text-dark font-narrow text-[16px] tracking-wide">
                      <span>{cards[2].desc}</span>
                    </div>
                    <div className="flex justify-start items-center w-full mt-1 ml-6 lg:ml-12 text-text-dark font-saira text-[13px] lg:text-[15px] tracking-tighter">
                      <button
                        onClick={() => {
                          window.scrollTo(0, 0)
                          navigate(`/category/${cards[2].navigate}`)
                          return createRipple
                        }}
                        className="cursor-pointer relative overflow-hidden px-1.5 py-0.75 border-[0.5px] border-text-dark hover:bg-gray-200/30 rounded-md"
                      >
                        {cards[2].cta}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-end w-[40%]">
                    <Icon3
                      className={`text-white opacity-50 mr-5 ${cards[2].rotate}`}
                      size={140}
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide
              key={4}
              className="flex items-center justify-center w-full"
            >
              <div
                className={` bg-linear-to-r ${cards[3].gradient} rounded-2xl p-4 py-6 lg:py-6 lg:p-6 flex items-center justify-center min-h-55.5 lg:min-h-58 transition-all ease-linear duration-1000`}
              >
                <div className="flex items-center justify-between gap-4 w-full">
                  <div className="flex items-center justify-start flex-col gap-y-2 w-[60%]">
                    <div className="flex justify-start items-center w-full">
                      <div
                        className={`flex items-center gap-1.5 w-fit ml-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cards[3].badgeColor}`}
                      >
                        {cards[3].badge}
                      </div>
                    </div>
                    <div className="flex justify-start items-center w-full mt-1 text-text-dark font-semibold font-saira text-[20px] lg:text-[26px] tracking-tight leading-tight">
                      <span
                        dangerouslySetInnerHTML={{ __html: cards[3].title }}
                      />
                    </div>
                    <div className="flex justify-start items-center w-full -mt-2 text-text-dark font-narrow text-[16px] tracking-wide">
                      <span>{cards[3].desc}</span>
                    </div>
                    <div className="flex justify-start items-center w-full mt-1 ml-6 lg:ml-12 text-text-dark font-saira text-[13px] lg:text-[15px] tracking-tighter">
                      <button
                        onClick={() => {
                          window.scrollTo(0, 0)
                          navigate(`/category/${cards[3].navigate}`)
                          return createRipple
                        }}
                        className="cursor-pointer relative overflow-hidden px-1.5 py-0.75 border-[0.5px] border-text-dark hover:bg-gray-200/30 rounded-md"
                      >
                        {cards[3].cta}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-end w-[40%]">
                    <Icon4
                      className={`text-white opacity-50 mr-5 ${cards[3].rotate}`}
                      size={140}
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
    </>
  )
}

export default HomeGrid
