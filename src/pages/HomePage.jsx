import { useEffect } from 'react'
import Hero from '../sections/Hero'
import HowItWorks from '../sections/HowItWorks'
import Brands from '../sections/Brands'
import MemoryGuide from '../sections/MemoryGuide'
import Faq from '../sections/Faq'
import CallToAction from '../sections/CallToAction'

export default function HomePage() {
  useEffect(() => {
    document.title = 'Главная | AIFE'
  }, [])

  return (
    <>
      <Hero />
      <HowItWorks />
      <Brands />
      <MemoryGuide />
      <Faq />
      <CallToAction />
    </>
  )
}
