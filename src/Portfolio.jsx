
import { useState } from 'react'
import './Portfolio.css'

const STORAGE_KEY = 'bridgeskill_project_lab_v1'

const projectDetails = [
  {
    id: 'social-campaign',
    title: 'Social Media Campaign',
    category: 'Social Media Marketing',
    icon: '📱',
    description:
      'Created a social media campaign for a local bakery, including audience research, content ideas, promotional messaging and campaign success measures.',
  },
  {
    id: 'content-creation',
    title: 'Content Creation Challenge',
    category: 'Content Creation',
    icon: '🎨',
    description:
      'Developed promotional content for a clothing shop, including a headline, poster copy, visual direction and social media caption.',
  },
  {
    id: 'seo-research',
    title: 'SEO & Keyword Research',
    category: 'Search Engine Optimization',
    icon: '🔎',
    description:
      'Prepared keyword ideas, a website title, meta description and recommendations for improving website visibility.',
  },
  {
    id: 'client-proposal',
    title: 'Freelance Client Proposal',
    category: 'Freelancing',
    icon: '💼',
    description:
      'Prepared a client proposal outlining digital marketing services, deliverables, timeline and professional communication.',
  },
]

function readCompletedProjects() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')

    return projectDetails
      .filter((project) => saved[project.id]?.completed)
      .map((project) => ({
        ...project,
        work: saved[project.id]?.draft || '',
        completedAt: saved[project.id]?.completedAt || '',
      }))
  } catch {
    return []
  }
}

function Portfolio({ onNavigate }) {
  const [completedProjects] = useState(readCompletedProjects)
  const [selectedProject, setSelectedProject] = useState(null)

  const totalProjects = projectDetails.length
  const completedCount = completedProjects.length
  const portfolioProgress = Math.round(
    (completedCount / totalProjects) * 100
  )

  return (
    <div className="portfolio-page">
      <div className="portfolio-header">
        <div>
          <span className="portfolio-eyebrow">
            BRIDGESKILL PORTFOLIO BUILDER
          </span>
          <h1>My Portfolio</h1>
          <p>
            Show the world what you can do. Your completed Project Lab work
            automatically appears here.
          </p>
        </div>

        <div className="portfolio-header-icon">🎯</div>
      </div>

      <div className="portfolio-summary">
        <div className="portfolio-summary-card">
          <span>Completed Projects</span>
          <strong>{completedCount}</strong>
        </div>

        <div className="portfolio-summary-card">
          <span>Available Projects</span>
          <strong>{totalProjects}</strong>
        </div>

        <div className="portfolio-summary-card">
          <span>Portfolio Progress</span>
          <strong>{portfolioProgress}%</strong>
        </div>
      </div>

      <div className="portfolio-progress-section">
        <div className="portfolio-progress-heading">
          <div>
            <h2>Your portfolio progress</h2>
            <p>Keep completing projects to grow your professional portfolio.</p>
          </div>

          <strong>{completedCount} of {totalProjects}</strong>
        </div>

        <div className="portfolio-progress-track">
          <div
            className="portfolio-progress-fill"
            style={{ width: `${portfolioProgress}%` }}
          />
        </div>
      </div>

      {selectedProject ? (
        <div className="portfolio-project-detail">
          <button
            className="portfolio-back-button"
            onClick={() => setSelectedProject(null)}
          >
            ← Back to Portfolio
          </button>

          <div className="portfolio-detail-heading">
            <div className="portfolio-project-icon">
              {selectedProject.icon}
            </div>

            <div>
              <span className="portfolio-category">
                {selectedProject.category}
              </span>
              <h2>{selectedProject.title}</h2>
              <span className="portfolio-completed-badge">
                ✓ Completed Project
              </span>
            </div>
          </div>

          <div className="portfolio-detail-card">
            <h3>Project Overview</h3>
            <p>{selectedProject.description}</p>

            {selectedProject.completedAt && (
              <p className="portfolio-completed-date">
                Completed on:{' '}
                {new Date(selectedProject.completedAt).toLocaleDateString()}
              </p>
            )}
          </div>

          <div className="portfolio-detail-card">
            <h3>My Submitted Work</h3>

            <div className="portfolio-work-content">
              {selectedProject.work || 'No saved work found.'}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="portfolio-section-heading">
            <div>
              <h2>My Completed Projects</h2>
              <p>Projects you complete in Project Lab will appear here.</p>
            </div>

            <button
              className="portfolio-lab-button"
              onClick={() => onNavigate?.('Project Lab')}
            >
              + Build a Project
            </button>
          </div>

          {completedProjects.length > 0 ? (
            <div className="portfolio-project-grid">
              {completedProjects.map((project) => (
                <article className="portfolio-project-card" key={project.id}>
                  <div className="portfolio-project-card-top">
                    <div className="portfolio-project-icon">
                      {project.icon}
                    </div>

                    <span className="portfolio-completed-badge">
                      ✓ Completed
                    </span>
                  </div>

                  <span className="portfolio-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="portfolio-card-footer">
                    <span>🏆 Portfolio Project</span>

                    <button
                      className="portfolio-view-button"
                      onClick={() => setSelectedProject(project)}
                    >
                      View My Work →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="portfolio-empty-state">
              <div className="portfolio-empty-icon">🚀</div>
              <h2>Your portfolio is waiting for your first project!</h2>
              <p>
                Complete your first practical challenge in Project Lab.
                Your finished work will automatically appear here.
              </p>

              <button
                className="portfolio-empty-button"
                onClick={() => onNavigate?.('Project Lab')}
              >
                Go to Project Lab →
              </button>

              <div className="portfolio-skills-list">
                <span>📱 Social Media</span>
                <span>🎨 Content Creation</span>
                <span>🔎 SEO</span>
                <span>💼 Freelancing</span>
              </div>
            </div>
          )}
        </>
      )}

      <div className="portfolio-tip">
        <span>💡</span>
        <div>
          <strong>Keep building your experience!</strong>
          <p>
            Every completed project is evidence of your skills. Complete more
            challenges and use your portfolio to demonstrate what you can do.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Portfolio
