import ProjectCard from '../components/ProjectCard'
import projects from '../data/projects'

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-900">
      {/* Header */}
      <header className="px-6 py-8 max-w-5xl mx-auto">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-mono font-bold text-accent-blue">
            &lt;Ario /&gt;
          </h1>
          <nav className="hidden sm:flex gap-6">
            <a href="#about" className="hover:text-accent-blue transition">About</a>
            <a href="#projects" className="hover:text-accent-blue transition">Projects</a>
            <a href="#contact" className="hover:text-accent-blue transition">Contact</a>
          </nav>
        </div>
      </header>

      <main className="px-6 max-w-5xl mx-auto space-y-24 pb-24">

        {/* Hero */}
        <section id="about" className="py-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-accent-purple font-mono mb-2">Hi, my name is</p>
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Muhamad Ario Isnandar.
              </h2>
              <p className="text-gray-400 text-lg mb-4">
                I build <span className="text-accent-blue">Web3 experiences</span> and 
                {' '}<span className="text-accent-purple">Vibe-coded apps</span>. 
                Currently a 6th-semester Informatics Engineering student at UNPAM, 
                Ambassador for CoinEx & Arbitrum, and DeFi researcher focusing on Solana DLMM.
              </p>
              <p className="text-gray-400 text-sm mb-6 font-mono">
                Stack: Tailwind CSS, React, Node.js, Solana, DeFi protocols.
                Currently leveling up: manual HTML/CSS/JS fundamentals.
              </p>
              <div className="flex gap-4">
                <a href="https://github.com/metaminer49" target="_blank" rel="noopener noreferrer" 
                   className="px-5 py-2 bg-dark-800 border border-dark-700 rounded hover:border-accent-blue transition font-mono">
                  GitHub
                </a>
                <a href="https://t.me/metaminer49" target="_blank" rel="noopener noreferrer"
                   className="px-5 py-2 bg-dark-800 border border-dark-700 rounded hover:border-accent-blue transition font-mono">
                  Telegram
                </a>
              </div>
            </div>
            <div className="bg-dark-800 p-8 rounded-lg border border-dark-700 font-mono text-sm text-gray-300">
              <p className="mb-2 text-accent-purple">{'// Quick intro'}</p>
              <p className="mb-1">const ario = {'{'}</p>
              <p className="ml-4 mb-1">role: ['Student', 'Ambassador', 'DeFi Researcher'],</p>
              <p className="ml-4 mb-1">stack: ['Tailwind', 'React', 'Node.js', 'Solana'],</p>
              <p className="ml-4 mb-1">focus: 'Efficient, impactful code',</p>
              <p className="ml-4 mb-1">motto: 'One brain, sharp logic'</p>
              <p className="mb-1">{'}'}</p>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <h3 className="text-2xl font-bold mb-8 font-mono">Selected Projects</h3>
          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project, idx) => (
              <ProjectCard key={idx} project={project} />
            ))}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer id="contact" className="border-t border-dark-700 pt-8 pb-12 max-w-5xl mx-auto px-6 mt-12">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h4 className="font-bold text-lg mb-2">Let's build something.</h4>
            <p className="text-gray-400 text-sm max-w-md">
              Currently open for Web3 ambassadorship collabs and SE gigs. 
              Hit me up on Telegram or GitHub.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm text-gray-300">
            <div><span className="text-gray-500">Name:</span> Muhamad Ario Isnandar</div>
            <div><span className="text-gray-500">Univ:</span> Universitas Pamulang (UNPAM)</div>
            <div><span className="text-gray-500">Location:</span> Tangerang, Indonesia (WIB)</div>
          </div>
        </div>
        <div className="mt-8 text-center text-gray-600 text-xs font-mono">
          Built with Next.js + Tailwind — sharp logic, clean design.
        </div>
      </footer>
    </div>
  )
}
