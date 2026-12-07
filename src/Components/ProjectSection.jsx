import { ArrowRight, ExternalLink, Github } from 'lucide-react'
import React from 'react'



const projects = [
  {
    id: 1,
    Title: "AJ Gems — Gemstone Catalogue & Enquiry",
    description: "A responsive Next.js 16 and TypeScript catalogue for a Jaipur gemstone dealer featuring 9 typed stones across 4 categories (~110 images), prefilled WhatsApp enquiry links, FAQ, and SEO metadata.",
    image: "/projects/aj-gems.jpg",
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS"],
    demoUrl: "https://aj-gem.netlify.app/",
    githubUrl: "https://github.com/vanshika-jain3107/aj_gems"
  },
  {
    id: 2,
    Title: "Sentosa: The Coffee Unit",
    description: "A responsive single-page café website with a video hero, QR-code menu, WebP gallery, WhatsApp table reservation flow, and embedded Google Map, animated with GSAP, Framer Motion, and Lenis.",
    image: "/projects/sentosa.jpg",
    tags: ["Next.js 16", "TypeScript", "GSAP", "Framer Motion"],
    demoUrl: "https://sentosacafe.netlify.app/",
    githubUrl: "https://github.com/vanshika-jain3107/Sentosa"
  }
]
const ProjectSection = () => {
  return (
    <section id='projects' className='py-17 px-4 relative'>
      <div className='container mx-auto max-w-5xl '>
        <h2 className='text-3xl md:text-4xl font-bold mb-4 text-center'>
          Featured <span className='text-primary'>Projects</span>
        </h2>
        <p className='text-center text-foreground mb-12 max-w-2xl mx-auto'>
          Here are some of my recent projects. Each project was carefully crafted with attention to detail, performance, and user experience.
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {projects.map((project, key) => {
            return <div key={key} className='group bg-card rounded-lg overflow-hidden shadow-xs card-hover'>
              <div className='h-50 overflow-hidden'>
                <img src={project.image} alt={project.Title} className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110' />
              </div>
              <div className='p-6 '>
                <div className="flex flex-wrap gap-2 mb-4 text-center items-center">
                  {project.tags.map((tag) => {
                    return <span key={tag} className='text-foreground px-2 py-1 text-sm font-medium rounded-full bg-secondary text-secondary-foreground border  '>{tag}</span>
                  })}
                </div>
              
              <h3 className='text-xl font-semibold mb-2'>{project.Title}</h3>
              <p className='text-foreground text-sm mb-4'>{project.description}</p>
              <div className='flex justify-between items-center '>
                <div className='flex space-x-3'>
                  <a href={project.demoUrl} target='_blank' rel='noopener noreferrer' aria-label={`${project.Title} live demo`} className='text-foreground/80 hover:text-primary transition-colors duration-300'>
                    <ExternalLink size={20} />
                  </a>
                  <a href={project.githubUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={`${project.Title} GitHub repository`}
                  className='text-foreground/80 hover:text-primary transition-colors duration-300'>
                    <Github size={20}/>
                  </a>
                </div>
              </div>
            </div>
            </div>
          })}
        </div>

        <div className='text-center mt-12'>
          <a href="https://github.com/vanshika-jain3107" className='cosmic-button w-fit flex items-center mx-auto gap-2' target='_blank' rel='noopener noreferrer'>
            Check My GitHub <ArrowRight size={16}/>
          </a>
        </div>
      </div>

    </section>
  )
}

export default ProjectSection