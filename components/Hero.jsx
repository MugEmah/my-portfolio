javascript
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl"
      >
        <img src="/profile.png" alt="Muge Emma" className="w-36 h-36 rounded-full mx-auto mb-6 object-cover shadow-2xl" />
        <h1 className="text-5xl font-extrabold mb-4">Muge Emma</h1>
        <p className="text-xl mb-6">IT Support Specialist • Network & Systems • Cloud Engineer in training</p>

        <div className="space-x-3">
          <a href="#projects" className="inline-block bg-brand px-6 py-3 rounded-lg font-semibold">See Projects</a>
          <a href="mailto:youremail@example.com" className="inline-block px-6 py-3 rounded-lg border">Contact</a>
        </div>
      </motion.div>
    </section>
  )
}
