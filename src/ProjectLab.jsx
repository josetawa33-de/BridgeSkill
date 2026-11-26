
import { useEffect, useState } from 'react'
import './ProjectLab.css'

const STORAGE_KEY = 'bridgeskill_project_lab_v1'

const projects = [
  {
    id: 'social-campaign',
    title: 'Social Media Campaign',
    category: 'Social Media Marketing',
    level: 'Beginner',
    duration: '2–3 hours',
    icon: '📱',
    description:
      'Create a social media marketing campaign for a small local business to help it attract customers and grow online.',
    scenario:
      'A small bakery in Kakuma sells cakes, bread, mandazi, and snacks. The owner wants more customers but does not know how to use social media effectively. You have been hired to help.',
    objectives: [
      'Understand a business and its target customers.',
      'Create a simple social media campaign.',
      'Develop engaging content ideas.',
      'Choose suitable social media platforms.',
    ],
    tasks: [
      'Give the bakery a business name.',
      'Describe its target audience.',
      'Choose two social media platforms and explain why.',
      'Create three content ideas for the bakery.',
      'Write one promotional post with a call to action.',
      'Explain how you would measure campaign success.',
    ],
    template:
      'BUSINESS NAME:\n\nTARGET AUDIENCE:\n\nSOCIAL MEDIA PLATFORMS:\n\nCONTENT IDEA 1:\n\nCONTENT IDEA 2:\n\nCONTENT IDEA 3:\n\nPROMOTIONAL POST:\n\nCALL TO ACTION:\n\nHOW I WILL MEASURE SUCCESS:',
  },
  {
    id: 'content-creation',
    title: 'Content Creation Challenge',
    category: 'Content Creation',
    level: 'Beginner',
    duration: '2 hours',
    icon: '🎨',
    description:
      'Develop creative content for a business using simple design and communication principles.',
    scenario:
      'A small clothing shop wants to announce a weekend sale. It needs attractive content that will make people interested in visiting the shop.',
    objectives: [
      'Understand the purpose of marketing content.',
      'Write a clear headline.',
      'Create content that attracts attention.',
      'Use a call to action.',
    ],
    tasks: [
      'Choose a name for the clothing shop.',
      'Describe the weekend sale.',
      'Write a catchy headline.',
      'Write the text for a promotional poster.',
      'Describe the colours and images you would use.',
      'Write a caption to accompany the poster.',
    ],
    template:
      'SHOP NAME:\n\nSALE DETAILS:\n\nHEADLINE:\n\nPOSTER TEXT:\n\nCOLOURS AND IMAGES:\n\nSOCIAL MEDIA CAPTION:\n\nCALL TO ACTION:',
  },
  {
    id: 'seo-research',
    title: 'SEO & Keyword Research',
    category: 'Search Engine Optimization',
    level: 'Beginner',
    duration: '2–3 hours',
    icon: '🔎',
    description:
      'Learn how customers search online and develop a simple keyword and website improvement plan.',
    scenario:
      'A local computer training centre offers computer courses but does not appear easily when people search online. You have been asked to help improve its online visibility.',
    objectives: [
      'Understand basic SEO.',
      'Identify keywords that customers may search for.',
      'Improve website titles and descriptions.',
      'Create a simple SEO improvement plan.',
    ],
    tasks: [
      'Describe the computer training centre and its courses.',
      'Identify five keywords potential learners may search for.',
      'Write an SEO-friendly website title.',
      'Write a short meta description.',
      'Suggest three improvements to the website.',
      'Explain how you would check whether SEO is improving.',
    ],
    template:
      'TRAINING CENTRE NAME:\n\nCOURSES OFFERED:\n\nKEYWORD 1:\n\nKEYWORD 2:\n\nKEYWORD 3:\n\nKEYWORD 4:\n\nKEYWORD 5:\n\nWEBSITE TITLE:\n\nMETA DESCRIPTION:\n\nSEO IMPROVEMENTS:\n\nHOW I WILL MEASURE RESULTS:',
  },
  {
    id: 'client-proposal',
    title: 'Freelance Client Proposal',
    category: 'Freelancing',
    level: 'Beginner',
    duration: '2–3 hours',
    icon: '💼',
    description:
      'Prepare a professional proposal offering digital marketing services to a potential client.',
    scenario:
      'A small restaurant needs help with its online presence. The owner wants more people to discover the restaurant and visit it. You are a beginner digital marketer preparing your first proposal.',
    objectives: [
      'Understand a client’s needs.',
      'Identify suitable digital marketing services.',
      'Prepare a professional proposal.',
      'Communicate value and deliverables.',
    ],
    tasks: [
      'Introduce yourself as a digital marketing freelancer.',
      'Describe the restaurant’s problem.',
      'Suggest three digital marketing services.',
      'Explain what you will deliver in one month.',
      'Prepare a simple timeline.',
      'Write a professional closing message to the client.',
    ],
    template:
      'YOUR NAME:\n\nCLIENT BUSINESS NAME:\n\nCLIENT NEED:\n\nABOUT MY SERVICES:\n\nSERVICE 1:\n\nSERVICE 2:\n\nSERVICE 3:\n\nMONTHLY DELIVERABLES:\n\nPROJECT TIMELINE:\n\nMESSAGE TO THE CLIENT:',
  },
]

function ProjectLab({ onNavigate }) {
  const [savedProjects, setSavedProjects] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
    } catch {
      return {}
    }
  })

  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [workspace, setWorkspace] = useState('')
  const [view, setView] = useState('projects')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProjects))
  }, [savedProjects])

  const completedCount = projects.filter(
    (project) => savedProjects[project.id]?.completed
  ).length

  const startedCount = projects.filter(
    (project) =>
      savedProjects[project.id]?.draft?.trim() &&
      !savedProjects[project.id]?.completed
  ).length

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  )

  function openProject(project) {
    setSelectedProjectId(project.id)
    setWorkspace(savedProjects[project.id]?.draft || project.template)
    setView('workspace')
  }

  function saveDraft() {
    if (!selectedProject) return

    setSavedProjects((previous) => ({
      ...previous,
      [selectedProject.id]: {
        ...previous[selectedProject.id],
        draft: workspace,
        completed: previous[selectedProject.id]?.completed || false,
        updatedAt: new Date().toISOString(),
      },
    }))
  }

  function completeProject() {
    if (!selectedProject) return

    if (workspace.trim().length < 100) {
      alert('Please complete more of your project before submitting. Your work should contain at least 100 characters.')
      return
    }

    setSavedProjects((previous) => ({
      ...previous,
      [selectedProject.id]: {
        ...previous[selectedProject.id],
        draft: workspace,
        completed: true,
        completedAt: new Date().toISOString(),
      },
    }))

    alert('Congratulations! Your project has been marked as completed.')
    setView('projects')
    setSelectedProjectId(null)
  }

  function resetProject() {
    if (!selectedProject) return

    const confirmed = window.confirm(
      'Are you sure you want to reset this project? Your saved work will be deleted.'
    )

    if (!confirmed) return

    setSavedProjects((previous) => {
      const updated = { ...previous }
      delete updated[selectedProject.id]
      return updated
    })

    setWorkspace(selectedProject.template)
  }

  function backToProjects() {
    saveDraft()
    setView('projects')
    setSelectedProjectId(null)
  }

  return (
    <div className="project-lab-page">
      {view === 'projects' && (
        <>
          <div className="project-lab-header">
            <div>
              <span className="project-lab-eyebrow">PRACTICE • CREATE • BUILD</span>
              <h1>Project Lab</h1>
              <p>
                Turn your learning into real projects. Practice your digital
                skills, save your work, and build your portfolio.
              </p>
            </div>

            <div className="project-lab-header-icon">🧪</div>
          </div>

          <div className="project-lab-stats">
            <div className="project-lab-stat">
              <span>Available Projects</span>
              <strong>{projects.length}</strong>
            </div>
            <div className="project-lab-stat">
              <span>Projects Started</span>
              <strong>{startedCount}</strong>
            </div>
            <div className="project-lab-stat">
              <span>Projects Completed</span>
              <strong>{completedCount}</strong>
            </div>
          </div>

          <div className="project-lab-section-heading">
            <div>
              <h2>Practical Challenges</h2>
              <p>Choose a project and start practicing.</p>
            </div>
          </div>

          <div className="project-lab-grid">
            {projects.map((project) => {
              const saved = savedProjects[project.id]
              const isCompleted = saved?.completed
              const hasDraft = Boolean(saved?.draft?.trim())

              return (
                <article className="project-lab-card" key={project.id}>
                  <div className="project-lab-card-top">
                    <div className="project-lab-icon">{project.icon}</div>
                    {isCompleted ? (
                      <span className="project-lab-status completed">
                        ✓ Completed
                      </span>
                    ) : hasDraft ? (
                      <span className="project-lab-status started">
                        In Progress
                      </span>
                    ) : (
                      <span className="project-lab-status new">Not Started</span>
                    )}
                  </div>

                  <span className="project-lab-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p className="project-lab-description">{project.description}</p>

                  <div className="project-lab-card-meta">
                    <span>📊 {project.level}</span>
                    <span>⏱ {project.duration}</span>
                  </div>

                  {hasDraft && (
                    <div className="project-lab-mini-progress">
                      <div className="project-lab-mini-bar">
                        <div
                          className="project-lab-mini-fill"
                          style={{
                            width: isCompleted ? '100%' : '50%',
                          }}
                        />
                      </div>
                      <span>{isCompleted ? 'Completed' : 'Work saved'}</span>
                    </div>
                  )}

                  <button
                    className="project-lab-open-button"
                    onClick={() => openProject(project)}
                  >
                    {isCompleted
                      ? 'Review Project'
                      : hasDraft
                        ? 'Continue Project'
                        : 'Start Project'}
                    <span>→</span>
                  </button>
                </article>
              )
            })}
          </div>

          <div className="project-lab-bottom-note">
            <span>💡</span>
            <div>
              <strong>Your work is saved on this device.</strong>
              <p>
                You can return to your projects later using the same browser.
              </p>
            </div>
          </div>
        </>
      )}

      {view === 'workspace' && selectedProject && (
        <div className="project-lab-workspace">
          <button className="project-lab-back-button" onClick={backToProjects}>
            ← Back to Projects
          </button>

          <div className="project-lab-workspace-header">
            <div className="project-lab-icon large">{selectedProject.icon}</div>
            <div>
              <span className="project-lab-category">
                {selectedProject.category}
              </span>
              <h1>{selectedProject.title}</h1>
              <p>
                {selectedProject.level} · {selectedProject.duration}
              </p>
            </div>
          </div>

          <div className="project-lab-scenario">
            <h2>📌 Your Scenario</h2>
            <p>{selectedProject.scenario}</p>
          </div>

          <div className="project-lab-objectives">
            <h2>🎯 Learning Objectives</h2>
            <ul>
              {selectedProject.objectives.map((objective, index) => (
                <li key={index}>{objective}</li>
              ))}
            </ul>
          </div>

          <div className="project-lab-tasks">
            <h2>📝 Your Tasks</h2>
            <ol>
              {selectedProject.tasks.map((task, index) => (
                <li key={index}>{task}</li>
              ))}
            </ol>
          </div>

          <div className="project-lab-editor">
            <div className="project-lab-editor-heading">
              <div>
                <h2>My Project Workspace</h2>
                <p>Write your answers and develop your project below.</p>
              </div>
              <span className="project-lab-save-indicator">
                💾 Saved on this device
              </span>
            </div>

            <textarea
              className="project-lab-textarea"
              value={workspace}
              onChange={(event) => {
                setWorkspace(event.target.value)
                setSavedProjects((previous) => ({
                  ...previous,
                  [selectedProject.id]: {
                    ...previous[selectedProject.id],
                    draft: event.target.value,
                    completed: previous[selectedProject.id]?.completed || false,
                  },
                }))
              }}
              placeholder="Start writing your project here..."
              rows={18}
            />

            <div className="project-lab-editor-footer">
              <span>{workspace.length} characters</span>
              <div className="project-lab-editor-actions">
                <button
                  className="project-lab-reset-button"
                  onClick={resetProject}
                >
                  Reset
                </button>
                <button
                  className="project-lab-save-button"
                  onClick={saveDraft}
                >
                  Save Work
                </button>
                <button
                  className="project-lab-submit-button"
                  onClick={completeProject}
                >
                  Mark as Completed ✓
                </button>
              </div>
            </div>
          </div>

          {savedProjects[selectedProject.id]?.completed && (
            <div className="project-lab-completed-message">
              🎉 You have completed this project! You can still review and edit
              your work.
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ProjectLab
