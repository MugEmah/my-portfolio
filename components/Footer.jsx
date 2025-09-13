javascript
import { Mail, Github, Linkedin } from 'lucide-react'

export default function Footer(){
  return (
    <footer id="contact" className="py-12 px-6 bg-gray-800 mt-8">
      <div className="max-w-4xl mx-auto text-center">
        <p className="mb-4">Let’s talk tech, networking, or collaborations — <a href="mailto:youremail@example.com" className="underline">youremail@example.com</a></p>

        <div className="flex items-center justify-center space-x-4">
          <a href="#" aria-label="GitHub"><Github /></a>
          <a href="#" aria-label="LinkedIn"><Linkedin /></a>
          <a href="mailto:youremail@example.com" aria-label="Email"><Mail /></a>
        </div>

        <p className="mt-6 text-sm opacity-70">© {new Date().getFullYear()} Muge Emma</p>
      </div>
    </footer>
  )
}
