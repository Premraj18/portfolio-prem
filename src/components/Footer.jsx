export default function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-800/80">
      <div className="section py-8 text-sm text-neutral-400 flex items-center justify-between">
        <p>© {new Date().getFullYear()} Prem Raj Prasad</p>
        <p>Built with React & Tailwind</p>
      </div>
    </footer>
  )
}
