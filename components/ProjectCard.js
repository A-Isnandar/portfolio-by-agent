export default function ProjectCard({ project }) {
  return (
    <article className="bg-dark-800 border border-dark-700 p-6 rounded-lg hover:border-accent-blue transition group">
      <div className="flex justify-between items-start mb-3">
        <h4 className="text-lg font-bold text-accent-blue">{project.title}</h4>
        <span className="text-xs font-mono text-gray-500 whitespace-nowrap">{project.year}</span>
      </div>
      <p className="text-gray-300 text-sm mb-4 leading-relaxed">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag, i) => (
          <span key={i} className="px-2 py-1 bg-dark-900 border border-dark-700 rounded text-xs font-mono text-gray-300">
            {tag}
          </span>
        ))}
      </div>
      <div className="flex gap-3">
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" 
             className="text-xs hover:text-accent-blue transition font-mono">
            Code
          </a>
        )}
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer"
             className="text-xs hover:text-accent-purple transition font-mono">
            Live Demo
          </a>
        )}
      </div>
    </article>
  )
}
