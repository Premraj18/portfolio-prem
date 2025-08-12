import data from '../utils/data'

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <h2 className="h2 mb-6">Achievements</h2>
      <ul className="space-y-4">
        {data.achievements.map((a, i) => (
          <li key={i} className="card">
            <p className="font-medium">{a.text}</p>
            {a.link && <a className="link" href={a.link} target="_blank" rel="noreferrer">View Proof</a>}
          </li>
        ))}
      </ul>
    </section>
  )
}
