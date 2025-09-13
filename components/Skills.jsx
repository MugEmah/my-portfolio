javascript
export default function Skills(){
  const skills = [
    'Networking', 'Systems Administration', 'Cloud Engineering', 'Cybersecurity',
    'Digital Signage', 'Livestreaming', 'Python', 'Technical Support'
  ]

  return (
    <section className="py-20 px-6 bg-gray-800">
      <h2 className="text-3xl font-bold text-center mb-10">Skills & Tools</h2>
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map(s => (
          <div key={s} className="p-4 glass rounded shadow-inner text-center">{s}</div>
        ))}
      </div>
    </section>
  )
}
