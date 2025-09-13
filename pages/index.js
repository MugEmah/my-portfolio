javascript
import Head from 'next/head'
import { useState } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Footer from '../components/Footer'
import ResumeModal from '../components/ResumeModal'

export default function Home() {
  const [showResume, setShowResume] = useState(false)

  return (
    <>
      <Head>
        <title>Muge Emma — IT Support Specialist</title>
        <meta name="description" content="Muge Emma — Network, Systems, Cloud & Digital Signage" />
      </Head>

      <div className="min-h-screen flex flex-col">
        <Header onOpenResume={() => setShowResume(true)} />
        <main className="flex-1">
          <Hero />
          <Skills />
          <Projects />
        </main>
        <Footer />
      </div>

      <ResumeModal open={showResume} onClose={() => setShowResume(false)} />
    </>
  )
}
