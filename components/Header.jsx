javascript
import Link from 'next/link'

export default function Header({ onOpenResume }) {
  return (
    <header className="w-full py-4 px-6 flex justify-between items-center glass">
      <div className="text-xl font-bold">Muge Emma</div>
      <nav className="space-x-4">
        <a href="#" onClick={(e)=>{e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'})}} className="hover:underline">Home</a>
        <a href="#projects" className="hover:underline">Projects</a>
        <a href="#contact" className="hover:underline">Contact</a>
        <button onClick={onOpenResume} className="ml-4 bg-brand px-4 py-2 rounded">Resume</button>
      </nav>
    </header>
  )
}
