import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MENU_CATEGORIES = [
  {
    id: 'sandwiches',
    title: 'سندوتشات تشيكن كيكرز',
    en: 'SANDWICHES',
    accent: '#D61F26',
    items: [
      {
        name: 'كيكرز سبيشال سوبريم',
        en: 'Kickers Special Supreme',
        price: '165 ج.م',
        sizes: { Single: '145 ج.م', Double: '165 ج.م', Triple: '195 ج.م' },
        tag: 'الأكثر مبيعاً',
        desc: 'صدر دجاج مقرمش عملاق، تركي مدخن، جبنة شيدر، أصابع موتزاريلا، خس، خيار مخلل وصوص كيكرز.',
        image: 'images/hero-sandwich.jpeg',
        isWhiteBg: false,
      },
      {
        name: 'تشيزي موتزاريلا كيكرز',
        en: 'Cheesy Mozzarella Kickers',
        price: '155 ج.م',
        sizes: { Single: '135 ج.م', Double: '155 ج.م', Triple: '185 ج.م' },
        tag: 'عشاق الجبنة',
        desc: 'دجاج كرسبي ذهبي مغطى بأصابع الموتزاريلا المقرمشة وتركي مدخن وصوص كريمي غني.',
        image: 'images/sandwich-special.jpeg',
        isWhiteBg: true,
      },
      {
        name: 'كلاسيك كيكرز',
        en: 'Classic Kickers',
        price: '125 ج.م',
        sizes: { Single: '105 ج.م', Double: '125 ج.م', Triple: '155 ج.م' },
        tag: 'كلاسيك',
        desc: 'تتبيلة تشيكن كيكرز الأصلية مع خس فريش، خيار مخلل ومايونيز كريمي في خبز طازج.',
        image: 'images/sandwich-classic.jpeg',
        isWhiteBg: true,
      },
      {
        name: 'هاني مسترد',
        en: 'Honey Mustard',
        price: '135 ج.م',
        sizes: { Single: '115 ج.م', Double: '135 ج.م', Triple: '165 ج.م' },
        tag: 'صوص خاص',
        desc: 'قطعة فراخ مقرمشة غرقانة في صوص الهاني مسترد الحلو مع الخس والمخلل.',
        image: 'images/sandwich-special.jpeg',
        isWhiteBg: true,
      },
      {
        name: 'سموكي كيكرز',
        en: 'Smoky Kickers',
        price: '150 ج.م',
        sizes: { Single: '130 ج.م', Double: '150 ج.م', Triple: '180 ج.م' },
        tag: 'مدخن',
        desc: 'نكهة الشواء المدخنة مع تركي مدخن وجبنة شيدر سايحة وصوص باربيكيو.',
        image: 'images/hero-sandwich.jpeg',
        isWhiteBg: false,
      },
      {
        name: 'مكسيكان دوريتوس',
        en: 'Mexican Doritos',
        price: '145 ج.م',
        sizes: { Single: '125 ج.م', Double: '145 ج.م', Triple: '175 ج.م' },
        tag: 'سبايسي',
        desc: 'قرمشة مضاعفة مع قطع الدوريتوس الحارة وصوص الجبنة الشيدر والهالبينو.',
        image: 'images/sandwich-classic.jpeg',
        isWhiteBg: true,
      },
    ],
  },
  {
    id: 'wrap',
    title: 'قسم الراب',
    en: 'KICKERS WRAP',
    accent: '#F5B82E',
    items: [
      {
        name: 'كيكرز راب سبايسي',
        en: 'Spicy Kickers Wrap',
        price: '115 ج.م',
        tag: 'سبايسي 🔥',
        desc: 'تورتيلا طازجة محشوة ستربس مقرمش حار، شيدر، خيار مخلل وصوص سبايسي نار.',
        image: 'images/kickers-wrap.jpeg',
        isWhiteBg: false,
      },
      {
        name: 'كيكرز راب أوريجينال',
        en: 'Original Kickers Wrap',
        price: '110 ج.م',
        tag: 'أوريجينال',
        desc: 'نفس العظمة لكن بدون شطة — ستربس مقرمش مع صوص كريمي وخس طازج وجبنة.',
        image: 'images/kickers-wrap.jpeg',
        isWhiteBg: false,
      },
    ],
  },
  {
    id: 'family',
    title: 'بوكسات العيلة والميكس',
    en: 'FAMILY BOXES',
    accent: '#D61F26',
    items: [
      {
        name: 'بوكس 8 قطع بروستد',
        en: '8 Broast Box',
        price: '460 ج.م',
        tag: 'مناسب لـ 2-3',
        desc: '8 قطع بروستد مقرمش + بطاطس + كولسلو + خبز + صوصات.',
        image: 'images/kickers-mix.jpeg',
        isWhiteBg: false,
      },
      {
        name: 'بوكس 12 قطعة بروستد',
        en: '12 Broast Box',
        price: '600 ج.م',
        tag: 'لمة الصحاب',
        desc: '12 قطعة بروستد بالتتبيلة السرية + بطاطس + كولسلو + خبز.',
        image: 'images/family-box.jpg',
        isWhiteBg: false,
      },
      {
        name: 'بوكس 16 قطعة ميكس',
        en: '16 Mix Box',
        price: '710 ج.م',
        tag: 'الأوفر 🔥',
        desc: '16 قطعة ميكس بين البروستد والستربس مع كل الإضافات والصوصات.',
        image: 'images/kickers-mix.jpeg',
        isWhiteBg: false,
      },
      {
        name: 'بوكس 21 قطعة بروستد',
        en: '21 Broast Box',
        price: '940 ج.م',
        tag: 'البوكس العملاق',
        desc: 'أكبر بوكس في تشيكن كيكرز للماتشات والعزومات الكبيرة.',
        image: 'images/family-box.jpg',
        isWhiteBg: false,
      },
      {
        name: 'بوكس 12 قطعة ستربس',
        en: '12 Strips Box',
        price: '550 ج.م',
        tag: 'ستربس مقرمش',
        desc: '12 قطعة ستربس طازجة مقرمشة مع بطاطس وصوصات غمس.',
        image: 'images/family-box.jpg',
        isWhiteBg: false,
      },
    ],
  },
  {
    id: 'appetizers',
    title: 'المقبلات والأطباق الجانبية',
    en: 'APPETIZERS',
    accent: '#F5B82E',
    items: [
      {
        name: 'فاير فرايز',
        en: 'Fire Fries',
        price: '75 ج.م',
        tag: 'حار 🔥',
        desc: 'بطاطس مقرمشة مغطاة بصوص حار وتوابل تشيكن كيكرز.',
        image: 'images/fire-fries.jpg',
        isWhiteBg: false,
      },
      {
        name: 'رانشي فرايز',
        en: 'Ranchi Fries',
        price: '70 ج.م',
        tag: 'رانش',
        desc: 'بطاطس ذهبية مع صوص رانش كريمي غني.',
        image: 'images/ranchi-fries.jpg',
        isWhiteBg: false,
      },
      {
        name: 'كولد فرايز',
        en: 'Cold Fries',
        price: '70 ج.م',
        tag: 'مقرمش',
        desc: 'بطاطس مقرمشة بالتتبيلة الكلاسيكية.',
        image: 'images/fire-fries.jpg',
        isWhiteBg: false,
      },
    ],
  },
]

const MARQUEE_WORDS = [
  'CHICKEN KICKERS',
  'HOTLINE 15497',
  'WORTH THE MESS',
  'قرمشة على أصولها',
  'KICKERS WRAP',
  'FAMILY BOXES',
  '15497',
]

export function App() {
  const rootRef = useRef(null)
  const [introDone, setIntroDone] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const [selectedSizes, setSelectedSizes] = useState({})

  const getItemPrice = (item) => {
    if (!item.sizes) return item.price
    const chosen = selectedSizes[item.name] || 'Single'
    return item.sizes[chosen] || item.price
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 0) SCROLL PROGRESS BAR
      gsap.to('.scroll-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })

      // 1) EXPLOSIVE INTRO TIMELINE
      const introTl = gsap.timeline({
        onComplete: () => setIntroDone(true),
      })

      introTl
        .fromTo(
          '.intro-logo',
          { scale: 0, rotation: -25, opacity: 0 },
          { scale: 1.1, rotation: 0, opacity: 1, duration: 0.55, ease: 'back.out(2.2)' }
        )
        .fromTo(
          '.intro-ring',
          { scale: 0.2, opacity: 1 },
          { scale: 4.5, opacity: 0, duration: 0.75, ease: 'power3.out' },
          '-=0.25'
        )
        .fromTo(
          '.intro-hotline',
          { y: 40, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.7)' },
          '-=0.55'
        )
        .to('.intro-logo', { scale: 1.25, duration: 0.18, ease: 'power2.in' }, '+=0.25')
        .to('.intro-content', { opacity: 0, scale: 1.4, duration: 0.25, ease: 'power2.in' }, '<')
        .to('.intro-curtain-top', { yPercent: -100, duration: 0.65, ease: 'expo.inOut' }, '-=0.05')
        .to('.intro-curtain-bottom', { yPercent: 100, duration: 0.65, ease: 'expo.inOut' }, '<')

      // 2) HERO KINETIC ENTRANCE (synced right as curtains open)
      const heroTl = gsap.timeline({ delay: 1.55, defaults: { ease: 'power4.out' } })
      heroTl
        .from('.hero-slam', {
          y: 80,
          opacity: 0,
          skewY: 4,
          duration: 0.8,
          stagger: 0.1,
        })
        .from(
          '.poster-card',
          {
            scale: 0.65,
            opacity: 0,
            rotation: (i) => (i % 2 === 0 ? -12 : 12),
            duration: 0.85,
            stagger: 0.12,
            ease: 'back.out(1.6)',
          },
          '-=0.6'
        )

      // 3) CONTINUOUS FLOATING POSTERS
      gsap.to('.poster-float-1', { y: -14, rotation: -3, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.poster-float-2', { y: 12, rotation: 3, duration: 3.1, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.poster-float-3', { y: -10, rotation: 1.5, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut' })

      // 4) SCROLL PARALLAX ON HERO POSTERS + MARQUEE SKEW
      gsap.to('.hero-parallax-wrap', {
        y: -85,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hotline-pulse', {
        scale: 1.06,
        duration: 0.85,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // 5) MENU CATEGORY REVEALS (snappy lift + scale, never stuck invisible)
      gsap.utils.toArray('.menu-section-block').forEach((block) => {
        gsap.from(block.querySelectorAll('.menu-item-card'), {
          y: 45,
          scale: 0.92,
          duration: 0.65,
          stagger: 0.07,
          ease: 'back.out(1.4)',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: block,
            start: 'top 92%',
            once: true,
          },
        })
      })
      // 6) FIERY SPARK CURSOR TRAIL & HERO PARALLAX
      const glowX = gsap.quickTo('.mouse-glow', 'x', { duration: 0.45, ease: 'power3.out' })
      const glowY = gsap.quickTo('.mouse-glow', 'y', { duration: 0.45, ease: 'power3.out' })
      const p1X = gsap.quickTo('.poster-float-1', 'x', { duration: 0.6, ease: 'power2.out' })
      const p1Y = gsap.quickTo('.poster-float-1', 'y', { duration: 0.6, ease: 'power2.out' })
      const p3X = gsap.quickTo('.poster-float-3', 'x', { duration: 0.5, ease: 'power2.out' })
      const p3Y = gsap.quickTo('.poster-float-3', 'y', { duration: 0.5, ease: 'power2.out' })
      const p2X = gsap.quickTo('.poster-float-2', 'x', { duration: 0.4, ease: 'power2.out' })
      const p2Y = gsap.quickTo('.poster-float-2', 'y', { duration: 0.4, ease: 'power2.out' })

      const colors = ['#F5B82E', '#D61F26', '#ff6b4a', '#ffffff']
      let lastSpark = 0

      const spawnSpark = (x, y, burst = false) => {
        const count = burst ? 10 : 1
        for (let i = 0; i < count; i++) {
          const spark = document.createElement('span')
          const size = burst ? Math.random() * 8 + 4 : Math.random() * 6 + 3
          spark.style.position = 'fixed'
          spark.style.left = `${x}px`
          spark.style.top = `${y}px`
          spark.style.width = `${size}px`
          spark.style.height = `${size}px`
          spark.style.borderRadius = '9999px'
          spark.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
          spark.style.boxShadow = `0 0 10px ${spark.style.backgroundColor}`
          spark.style.pointerEvents = 'none'
          spark.style.zIndex = '110'
          document.body.appendChild(spark)

          const angle = Math.random() * Math.PI * 2
          const dist = burst ? Math.random() * 65 + 25 : Math.random() * 28 + 8
          gsap.to(spark, {
            x: Math.cos(angle) * dist,
            y: Math.sin(angle) * dist - (burst ? 15 : 22),
            scale: 0,
            opacity: 0,
            duration: burst ? 0.65 : 0.5,
            ease: 'power2.out',
            onComplete: () => spark.remove(),
          })
        }
      }

      const handleMouseMove = (e) => {
        glowX(e.clientX - 180)
        glowY(e.clientY - 180)
        const now = performance.now()
        if (now - lastSpark > 24) {
          spawnSpark(e.clientX, e.clientY, false)
          lastSpark = now
        }
        const nx = (e.clientX / window.innerWidth - 0.5) * 2
        const ny = (e.clientY / window.innerHeight - 0.5) * 2
        p1X(nx * -18)
        p1Y(ny * -14)
        p3X(nx * 14)
        p3Y(ny * 10)
        p2X(nx * 26)
        p2Y(ny * 18)
      }

      const handleClick = (e) => {
        spawnSpark(e.clientX, e.clientY, true)
      }

      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('click', handleClick)

      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('click', handleClick)
      }
    }, rootRef)

    return () => ctx.revert()
  }, [])

  const visibleCategories =
    activeTab === 'all'
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((cat) => cat.id === activeTab)

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#0a0a0b] text-white">
      {/* EXPLOSIVE INTRO OVERLAY */}
      {!introDone && (
        <div className="fixed inset-0 z-[100] overflow-hidden">
          <div className="intro-curtain-top absolute inset-x-0 top-0 h-1/2 bg-[#D61F26]" />
          <div className="intro-curtain-bottom absolute inset-x-0 bottom-0 h-1/2 bg-[#0a0a0b]" />

          <div className="intro-content absolute inset-0 flex flex-col items-center justify-center">
            <div className="intro-ring pointer-events-none absolute h-48 w-48 rounded-full border-[10px] border-[#F5B82E]" />
            <img
              src="images/logo.jpeg"
              alt="Chicken Kickers"
              className="intro-logo relative h-36 w-36 rounded-full border-4 border-[#F5B82E] bg-white object-contain p-2 shadow-2xl shadow-black/70 sm:h-44 sm:w-44"
            />
            <div className="intro-hotline mt-5 rounded-xl border-2 border-[#F5B82E] bg-black px-6 py-2 text-center shadow-2xl">
              <span className="block text-xs font-extrabold tracking-widest text-[#F5B82E]">
                HOTLINE
              </span>
              <span dir="ltr" className="block text-4xl font-black tracking-wider text-white">
                15497
              </span>
            </div>
          </div>
        </div>
      )}

      {/* MOUSE SPOTLIGHT GLOW */}
      <div className="mouse-glow pointer-events-none fixed top-0 left-0 z-30 hidden h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(214,31,38,0.22)_0%,rgba(245,184,46,0.08)_45%,transparent_75%)] blur-2xl md:block" />

      {/* SCROLL PROGRESS BAR */}
      <div className="scroll-progress-bar fixed inset-x-0 top-0 z-50 h-1 origin-right scale-x-0 bg-gradient-to-l from-[#F5B82E] via-[#D61F26] to-[#F5B82E]" />

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a0b]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <img
              src="images/logo.jpeg"
              alt="Chicken Kickers"
              className="h-11 w-11 rounded-full border-2 border-[#D61F26] bg-white object-contain p-0.5"
            />
            <span className="text-xl font-black tracking-tight text-white">
              CHICKEN <span className="text-[#D61F26]">KICKERS</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-extrabold md:flex">
            <a href="#home" className="transition hover:text-[#F5B82E]">
              الرئيسية
            </a>
            <a href="#menu" className="transition hover:text-[#F5B82E]">
              المنيو الإلكتروني
            </a>
            <a href="#contact" className="transition hover:text-[#F5B82E]">
              الفروع
            </a>
          </nav>

          <a
            href="tel:15497"
            className="hotline-pulse inline-flex items-center gap-2 rounded-xl bg-[#D61F26] px-5 py-2.5 text-sm font-black text-white shadow-lg shadow-[#D61F26]/40 transition hover:bg-[#F5B82E] hover:text-black"
          >
            <span>اطلب</span>
            <span dir="ltr">15497</span>
          </a>
        </div>
      </header>

      {/* KINETIC EXPLOSIVE HERO */}
      <section
        id="home"
        className="halftone-bg relative overflow-hidden bg-gradient-to-b from-[#1e0506] via-[#0a0a0b] to-[#0a0a0b] pt-10 pb-20 lg:pt-14 lg:pb-24"
      >
        <div className="pointer-events-none absolute top-0 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#D61F26]/20 blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Typography Side */}
          <div className="text-center lg:col-span-5 lg:text-right">
            <p className="hero-slam inline-block -rotate-2 rounded-lg bg-[#F5B82E] px-4 py-1 text-sm font-black text-black shadow-lg">
              🔥 قرمشة تضرب في الدماغ
            </p>

            <h1 className="hero-slam mt-5 text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              تشيكن
              <br />
              <span className="text-[#D61F26]">كيكرز</span>
            </h1>

            <p className="hero-slam mt-3 text-2xl font-black tracking-wider text-stroke-gold">
              WORTH THE MESS
            </p>

            <p className="hero-slam mx-auto mt-5 max-w-md text-base font-semibold leading-relaxed text-zinc-300 lg:mx-0">
              أقوى سندوتشات كرسبي، راب سبايسي وأوريجينال، وبوكسات بروستد تكفي
              اللمة كلها.
            </p>

            <div className="hero-slam mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#menu"
                className="rounded-xl bg-[#D61F26] px-8 py-4 text-base font-black text-white shadow-xl shadow-[#D61F26]/40 transition hover:-translate-y-1 hover:bg-[#b8181f]"
              >
                خش على المنيو 👇
              </a>
              <a
                href="tel:15497"
                dir="ltr"
                className="rounded-xl border-2 border-[#F5B82E] bg-black/50 px-7 py-3.5 text-lg font-black text-[#F5B82E] transition hover:bg-[#F5B82E] hover:text-black"
              >
                ☎ 15497
              </a>
            </div>
          </div>

          {/* 3-Poster Dynamic Stack Side (Uses all 3 dramatic uploaded photos!) */}
          <div className="hero-parallax-wrap relative mx-auto grid h-[440px] w-full max-w-xl grid-cols-12 items-center sm:h-[520px] lg:col-span-7">
            {/* Left Poster: Kickers Wrap */}
            <div className="poster-card poster-float-1 col-span-5 -ml-4 z-10 overflow-hidden rounded-3xl border-2 border-[#F5B82E]/70 bg-black shadow-2xl shadow-black">
              <img
                src="images/kickers-wrap.jpeg"
                alt="Kickers Wrap"
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>

            {/* Center Hero Poster: Signature Sandwich */}
            <div className="poster-card poster-float-3 col-span-7 z-20 overflow-hidden rounded-3xl border-4 border-[#D61F26] bg-black shadow-[0_25px_70px_rgba(214,31,38,0.45)]">
              <img
                src="images/hero-sandwich.jpeg"
                alt="Chicken Kickers Signature"
                className="h-80 w-full object-cover sm:h-[420px]"
              />
            </div>

            {/* Floating Mini Poster: Kickers Mix */}
            <div className="poster-card poster-float-2 absolute -bottom-4 left-6 z-30 w-40 overflow-hidden rounded-2xl border-2 border-white/80 bg-[#D61F26] shadow-2xl sm:w-48">
              <img
                src="images/kickers-mix.jpeg"
                alt="Kickers Mix"
                className="h-28 w-full object-cover sm:h-32"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DIAGONAL MARQUEE TAPE */}
      <div className="relative z-20 -mx-2 my-4 -rotate-1 overflow-hidden border-y-2 border-black bg-[#F5B82E] py-3 text-black shadow-2xl">
        <div className="animate-marquee flex items-center gap-10 text-xl font-black tracking-widest uppercase">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <span key={idx} className="inline-flex items-center gap-10">
              <span>{word}</span>
              <span className="text-[#D61F26]">★</span>
            </span>
          ))}
        </div>
      </div>

      {/* VISUAL CATEGORIZED MENU WITH PHOTOS */}
      <section id="menu" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-8 md:flex-row">
          <div className="text-center md:text-right">
            <span className="text-sm font-black tracking-widest text-[#F5B82E]">
              CHICKEN KICKERS MENU
            </span>
            <h2 className="mt-1 text-4xl font-black sm:text-5xl">
              المنيو <span className="text-[#D61F26]">بالصور</span>
            </h2>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { id: 'all', label: 'الكل' },
              { id: 'sandwiches', label: 'سندوتشات' },
              { id: 'wrap', label: 'راب' },
              { id: 'family', label: 'بوكسات العيلة' },
              { id: 'appetizers', label: 'مقبلات' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-black transition ${
                  activeTab === tab.id
                    ? 'bg-[#D61F26] text-white shadow-lg shadow-[#D61F26]/40'
                    : 'border border-white/15 bg-[#161618] text-zinc-300 hover:border-[#F5B82E] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Sections */}
        <div className="mt-14 space-y-20">
          {visibleCategories.map((cat) => (
            <div key={cat.id} className="menu-section-block">
              <div className="mb-8 flex items-end justify-between border-r-4 pr-4" style={{ borderColor: cat.accent }}>
                <div>
                  <span className="block text-xs font-black tracking-widest text-zinc-400">
                    {cat.en}
                  </span>
                  <h3 className="text-2xl font-black text-white sm:text-3xl">
                    {cat.title}
                  </h3>
                </div>
                <span className="hidden text-3xl font-black text-stroke-white sm:block">
                  {cat.en}
                </span>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((item, idx) => (
                  <article
                    key={`${cat.id}-${idx}`}
                    className="menu-item-card group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#141416] transition duration-300 hover:-translate-y-2 hover:border-[#F5B82E] hover:shadow-2xl hover:shadow-[#D61F26]/20"
                  >
                    <div
                      className={`relative h-56 overflow-hidden ${
                        item.isWhiteBg ? 'bg-white' : 'bg-black'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`h-full w-full transition duration-500 group-hover:scale-110 ${
                          item.isWhiteBg ? 'object-contain p-3' : 'object-cover'
                        }`}
                      />
                      <span className="absolute top-3 right-3 rounded-lg bg-[#D61F26] px-3 py-1 text-xs font-black text-white shadow-md">
                        {item.tag}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-lg font-black text-white">
                            {item.name}
                          </h4>
                          <p className="text-xs font-bold text-[#F5B82E]">
                            {item.en}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-lg bg-white/10 px-3 py-1 text-xs font-black text-white">
                          {getItemPrice(item)}
                        </span>
                      </div>

                      {item.sizes && (
                        <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-black/40 p-1">
                          {Object.keys(item.sizes).map((size) => {
                            const isActive = (selectedSizes[item.name] || 'Single') === size
                            return (
                              <button
                                key={size}
                                type="button"
                                onClick={() =>
                                  setSelectedSizes((prev) => ({ ...prev, [item.name]: size }))
                                }
                                className={`cursor-pointer rounded-lg py-1.5 text-[11px] font-black tracking-wide transition ${
                                  isActive
                                    ? 'bg-[#F5B82E] text-black shadow'
                                    : 'text-zinc-400 hover:text-white'
                                }`}
                              >
                                {size}
                              </button>
                            )
                          })}
                        </div>
                      )}

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                        {item.desc}
                      </p>

                      <a
                        href="tel:15497"
                        className="mt-5 block w-full rounded-xl bg-[#D61F26] py-2.5 text-center text-sm font-black text-white transition hover:bg-[#F5B82E] hover:text-black"
                      >
                        اطلب الآن • 15497
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="border-t-4 border-[#D61F26] bg-[#070708] py-14"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 text-center sm:px-6 md:flex-row md:text-right lg:px-8">
          <div className="flex items-center gap-4">
            <img
              src="images/logo.jpeg"
              alt="Chicken Kickers"
              className="h-16 w-16 rounded-full border-2 border-[#D61F26] bg-white object-contain p-1"
            />
            <div>
              <h3 className="text-2xl font-black text-white">CHICKEN KICKERS</h3>
              <p className="text-xs font-bold text-[#F5B82E]">
                قناة السويس • المشاية • يومياً 12 ظهراً - 3 فجراً
              </p>
            </div>
          </div>

          <a
            href="tel:15497"
            dir="ltr"
            className="rounded-2xl bg-[#D61F26] px-8 py-4 text-3xl font-black text-white shadow-xl shadow-[#D61F26]/40 transition hover:scale-105 hover:bg-[#F5B82E] hover:text-black"
          >
            HOTLINE 15497
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
