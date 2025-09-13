javascript
import { motion } from 'framer-motion'

export default function ProjectCard({ title, description, link }){
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="block p-6 rounded-lg glass shadow hover:scale-[1.02] transform transition"
      whileHover={{ scale: 1.02 }}
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-sm opacity-80">{description}</p>
    </motion.a>
  )
}
