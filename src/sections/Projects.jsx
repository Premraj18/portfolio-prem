import data from '../utils/data'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="h2 mb-6">Projects</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.projects.map(p => (
          <article key={p.title} className="card flex flex-col">
            <header className="mb-3">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-xs text-neutral-400">{p.period}</p>
            </header>
            <p className="text-neutral-300 flex-1">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.stack.map(s => <span key={s} className="badge">{s}</span>)}
            </div>
            <div className="mt-4 flex gap-3">
              {p.live && <a className="link" href={p.live} target="_blank" rel="noreferrer">Live</a>}
              {p.code && <a className="link" href={p.code} target="_blank" rel="noreferrer">Code</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
