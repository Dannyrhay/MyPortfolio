import { CalendarDays, ScanFace } from "lucide-react"

import newsScreenshot from "../../Asserts/NewsDetectorApp.png"
import eaglesLogo from "@/assets/eagles-logo.webp"
import onaStudio from "@/assets/ona-studio.webp"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { apiProjects, featuredProjects, otherProjects, type Project } from "@/content/portfolio"

const projectArtwork: Partial<Record<string, { src: string; alt: string; className: string }>> = {
  ona: { src: onaStudio, alt: "Recording microphone and pop filter from the ONA Play site", className: "art-ona" },
  eagles: { src: eaglesLogo, alt: "", className: "art-eagles" },
  news: {
    src: newsScreenshot,
    alt: "News Detector’s Streamlit interface for submitting a news article",
    className: "art-news",
  },
}

function ProjectArtwork({ id }: { id: string }) {
  const artwork = projectArtwork[id]
  if (!artwork) return null

  return (
    <figure className={`project-art ${artwork.className}`}>
      <img src={artwork.src} alt={artwork.alt} loading="lazy" decoding="async" />
    </figure>
  )
}

function ProjectStack({ project }: { project: Project }) {
  return (
    <ul className="tag-list" aria-label="Technologies">
      {project.stack.map(tool => <li key={tool}><Badge variant="outline">{tool}</Badge></li>)}
    </ul>
  )
}

function ProjectLinks({ project, promoteLive = false }: { project: Project; promoteLive?: boolean }) {
  return project.links?.map(link => (
    <Button
      key={link.url}
      asChild
      size="inline"
      variant={promoteLive && link.label === "Live site" ? "default" : "outline"}
    >
      <a href={link.url} target="_blank" rel="noopener noreferrer">
        {link.label}
        <span className="sr-only"> for {project.title} (opens in a new tab)</span>
      </a>
    </Button>
  ))
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="inline" aria-label={`View details for ${project.title}`}>
          Details
        </Button>
      </DialogTrigger>
      <DialogContent>
        <div className="dialog-heading">
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription>{project.summary}</DialogDescription>
        </div>
        <div>
          <h3 className="dialog-subheading">Project highlights</h3>
          <ul className="project-contributions">
            {project.contributions.map(contribution => <li key={contribution}>{contribution}</li>)}
          </ul>
        </div>
        <ProjectStack project={project} />
        <div className="project-actions"><ProjectLinks project={project} promoteLive /></div>
      </DialogContent>
    </Dialog>
  )
}

function ProjectCard({ project, lead = false }: { project: Project; lead?: boolean }) {
  return (
    <article className="project-card project-lead" id={lead ? "featured-projects" : undefined}>
      <ProjectArtwork id={project.id} />
      <div className="project-card-body">
        <h3 className="title-mask"><span>{project.title}</span></h3>
        <p className="project-category">{project.category}</p>
        <p className="project-summary">{project.summary}</p>
        <ProjectStack project={project} />
        <div className="project-actions">
          <ProjectLinks project={project} promoteLive={lead} />
          <ProjectDetails project={project} />
        </div>
      </div>
    </article>
  )
}

function ApiProjects() {
  return (
    <section data-scene="APIs" id="apis" aria-labelledby="api-heading">
      <div className="page-wrap scene-inner">
        <h2 className="display-heading title-mask" id="api-heading"><span>APIs</span></h2>
        <div className="api-grid">
          {apiProjects.map(project => {
            const Icon = project.id === "kyc" ? ScanFace : CalendarDays
            return (
              <article className="api-project" key={project.id}>
                <Icon aria-hidden="true" />
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="project-actions">
                  <ProjectLinks project={project} />
                  <ProjectDetails project={project} />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function MoreProjects() {
  return (
    <section data-scene="More projects" id="more-projects" aria-labelledby="more-projects-heading">
      <div className="page-wrap scene-inner more-projects">
        <h2 className="display-heading title-mask" id="more-projects-heading"><span>More projects</span></h2>
        <ul>
          {otherProjects.map(project => (
            <li className="project-row" key={project.id}>
              <div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              <div className="project-actions">
                <ProjectLinks project={project} />
                <ProjectDetails project={project} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ProjectWork() {
  return (
    <>
      {featuredProjects.map((project, index) => (
        <section className="work-scene" data-scene={project.title} key={project.id}
          id={index === 0 ? "projects" : project.id} aria-label={project.title}>
          <div className="page-wrap scene-inner">
            {index === 0 && (
              <div className="section-heading">
                <h2 className="display-heading" id="projects-heading">Projects</h2>
                <nav className="work-index" aria-label="Project sections">
                  <a href="#featured-projects">Featured</a>
                  <a href="#apis">APIs</a>
                  <a href="#more-projects">More projects</a>
                </nav>
              </div>
            )}
            <ProjectCard project={project} lead={index === 0} />
          </div>
        </section>
      ))}
      <ApiProjects />
      <MoreProjects />
    </>
  )
}
