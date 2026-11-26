
import { useState } from 'react'
import Academy from './Academy.jsx'
import ProjectLab from './ProjectLab.jsx'
import Portfolio from './Portfolio.jsx'
import './App.css'

const ACADEMY_KEY = 'bridgeskill_academy_progress_v1'
const PROJECT_KEY = 'bridgeskill_project_lab_v1'

const menuItems = [
  { name: 'Dashboard', icon: '🏠' },
  { name: 'Academy', icon: '📚' },
  { name: 'Project Lab', icon: '🛠️' },
  { name: 'Portfolio', icon: '🎯' },
  { name: 'Career Bridge', icon: '💼' },
  { name: 'My Profile', icon: '👤' },
  { name: 'Settings', icon: '⚙️' },
]

const dashboardCourses = [
  {
    id: 'marketing',
    emoji: '📱',
    theme: 'marketing-cover',
    category: 'DIGITAL MARKETING',
    title: 'Digital Marketing Fundamentals',
    description: 'Learn the foundations of digital marketing and online growth.',
  },
  {
    id: 'content',
    emoji: '🎨',
    theme: 'design-cover',
    category: 'CONTENT CREATION',
    title: 'Content Creation & Creative Design',
    description: 'Create engaging social media content and visual designs.',
  },
  {
    id: 'social',
    emoji: '📊',
    theme: 'analytics-cover',
    category: 'SOCIAL MEDIA',
    title: 'Social Media Marketing & Analytics',
    description: 'Understand engagement, reach, insights, and performance.',
  },
]

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || {}
  } catch {
    return {}
  }
}

function getDashboardData() {
  const academy = readStorage(ACADEMY_KEY)
  const projects = readStorage(PROJECT_KEY)

  const courseIds = ['marketing', 'content', 'social', 'copywriting', 'seo', 'career']
  const lessonsPerCourse = 4

  let completedLessons = 0
  let completedCourses = 0
  let enrolledCourses = 0

  courseIds.forEach((id) => {
    const completed = academy[id]?.completed || []
    const count = completed.length

    completedLessons += count

    if (count > 0) enrolledCourses += 1
    if (count >= lessonsPerCourse) completedCourses += 1
  })

  const completedProjects = Object.values(projects).filter(
    (project) => project?.completed === true
  ).length

  const achievements = []

  if (completedLessons >= 1) {
    achievements.push('First Lesson')
  }

  if (completedLessons >= 5) {
    achievements.push('Learning Explorer')
  }

  if (completedLessons >= 10) {
    achievements.push('Knowledge Builder')
  }

  if (completedLessons >= 20) {
    achievements.push('Dedicated Learner')
  }

  if (completedCourses >= 1) {
    achievements.push('Course Graduate')
  }

  if (completedProjects >= 1) {
    achievements.push('First Project')
  }

  if (completedProjects >= 3) {
    achievements.push('Project Creator')
  }

  return {
    enrolledCourses,
    completedLessons,
    completedCourses,
    completedProjects,
    achievements: achievements.length,
    courseProgress: dashboardCourses.map((course) => {
      const completed = academy[course.id]?.completed || []
      return {
        ...course,
        completedLessons: completed.length,
        progress: Math.round((completed.length / lessonsPerCourse) * 100),
      }
    }),
  }
}

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const dashboardData = getDashboardData()

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">BS</div>
          <div>
            <h2>BridgeSkill</h2>
            <p>Learn. Build. Grow.</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-label">MENU</p>

          {menuItems.slice(0, 5).map((item) => (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? 'active' : ''}`}
              onClick={() => setActivePage(item.name)}
            >
              {item.icon} {item.name}
            </button>
          ))}

          <p className="nav-label second-label">PERSONAL</p>

          {menuItems.slice(5).map((item) => (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? 'active' : ''}`}
              onClick={() => setActivePage(item.name)}
            >
              {item.icon} {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">💡</div>
            <h3>Keep growing!</h3>
            <p>Small steps today lead to bigger opportunities tomorrow.</p>
          </div>

          <div className="user-profile">
            <div className="avatar">JS</div>
            <div>
              <strong>Student</strong>
              <p>Learning journey</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="welcome-label">YOUR LEARNING JOURNEY</p>
            <h1>
              {activePage === 'Dashboard'
                ? 'Welcome back, Student 👋'
                : activePage}
            </h1>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" aria-label="Notifications">
              🔔
            </button>
            <div className="avatar">JS</div>
          </div>
        </header>

        {/* DASHBOARD */}
        {activePage === 'Dashboard' && (
          <>
            <section className="hero-banner">
              <div className="hero-content">
                <p className="hero-tag">YOUR FUTURE STARTS HERE</p>
                <h2>
                  Learn skills.
                  <br />
                  Create opportunities.
                </h2>
                <p>
                  Build practical digital skills and turn your knowledge into
                  real-world experience.
                </p>
                <button
                  className="primary-button"
                  onClick={() => setActivePage('Academy')}
                >
                  Explore Learning Paths →
                </button>
              </div>

              <div className="hero-illustration">
                <div className="illustration-circle">
                  <div className="illustration-icon">🚀</div>
                </div>
                <div className="floating-badge">✨ Start today</div>
              </div>
            </section>

            {/* DYNAMIC STATISTICS */}
            <section className="stats-grid">
              <div className="stat-card">
                <span>📚</span>
                <p>Courses enrolled</p>
                <h3>{dashboardData.enrolledCourses}</h3>
              </div>

              <div className="stat-card">
                <span>🎯</span>
                <p>Projects completed</p>
                <h3>{dashboardData.completedProjects}</h3>
              </div>

              <div className="stat-card">
                <span>🔥</span>
                <p>Learning streak</p>
                <h3>Not tracked</h3>
              </div>

              <div className="stat-card">
                <span>🏆</span>
                <p>Achievements</p>
                <h3>{dashboardData.achievements}</h3>
              </div>
            </section>

            {/* CONTINUE LEARNING */}
            <section className="section-block" id="academy">
              <div className="section-heading">
                <div>
                  <p className="section-label">YOUR LEARNING</p>
                  <h2>Continue learning</h2>
                </div>

                <button
                  className="view-link"
                  onClick={() => setActivePage('Academy')}
                >
                  View all →
                </button>
              </div>

              <div className="course-grid">
                {dashboardData.courseProgress.map((course) => (
                  <CourseCard
                    key={course.id}
                    emoji={course.emoji}
                    theme={course.theme}
                    category={course.category}
                    title={course.title}
                    description={course.description}
                    progress={course.progress}
                    completedLessons={course.completedLessons}
                    onClick={() => setActivePage('Academy')}
                  />
                ))}
              </div>
            </section>

            {/* PROJECT LAB */}
            <section className="section-block" id="projects">
              <div className="section-heading">
                <div>
                  <p className="section-label">PRACTICE YOUR SKILLS</p>
                  <h2>Project Lab</h2>
                </div>

                <button
                  className="view-link"
                  onClick={() => setActivePage('Project Lab')}
                >
                  Explore projects →
                </button>
              </div>

              <div className="project-banner">
                <div>
                  <span className="project-tag">BEGINNER CHALLENGE</span>
                  <h3>Create a social media campaign</h3>
                  <p>
                    Practice marketing by designing a campaign for a local small
                    business.
                  </p>
                  <button
                    className="primary-button"
                    onClick={() => setActivePage('Project Lab')}
                  >
                    Start challenge →
                  </button>
                </div>

                <div className="project-emoji">💡</div>
              </div>
            </section>

            {/* PORTFOLIO */}
            <section className="section-block" id="career">
              <div className="career-card">
                <div>
                  <p className="section-label">YOUR NEXT STEP</p>
                  <h2>Build your portfolio</h2>
                  <p>
                    Turn your completed projects into a portfolio that shows
                    employers what you can do.
                  </p>
                  <button
                    className="primary-button"
                    onClick={() => setActivePage('Portfolio')}
                  >
                    Build my portfolio →
                  </button>
                </div>

                <div className="career-emoji">💼</div>
              </div>
            </section>
          </>
        )}

        {/* ACADEMY */}
        {activePage === 'Academy' && (
          <Academy onNavigate={setActivePage} />
        )}

        {/* PROJECT LAB */}
        {activePage === 'Project Lab' && (
          <ProjectLab onNavigate={setActivePage} />
        )}

        {/* PORTFOLIO */}
        {activePage === 'Portfolio' && (
          <Portfolio onNavigate={setActivePage} />
        )}

        {/* CAREER BRIDGE */}
        {activePage === 'Career Bridge' && <CareerPage />}

        {/* PROFILE */}
        {activePage === 'My Profile' && <ProfilePage />}

        {/* SETTINGS */}
        {activePage === 'Settings' && <SettingsPage />}

        <footer className="page-footer">
          <p>© 2026 BridgeSkill · Learn. Build. Grow.</p>
        </footer>
      </main>
    </div>
  )
}

/* DASHBOARD COURSE CARD */
function CourseCard({
  emoji,
  theme,
  category,
  title,
  description,
  progress,
  completedLessons,
  onClick,
}) {
  return (
    <article className="course-card">
      <div className={`course-cover ${theme}`}>
        <span>{emoji}</span>
        <small>{category}</small>
      </div>

      <div className="course-info">
        <span className="course-category">{category}</span>
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="course-progress">
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span>
            {progress > 0
              ? `${completedLessons}/4 lessons · ${progress}% complete`
              : 'Not started'}
          </span>
        </div>

        <button className="course-button" onClick={onClick}>
          {progress > 0 ? 'Continue course →' : 'Start learning →'}
        </button>
      </div>
    </article>
  )
}

/* CAREER BRIDGE PAGE */
function CareerPage() {
  return (
    <section className="section-block page-section">
      <div className="page-intro">
        <p className="section-label">CAREER BRIDGE</p>
        <h2>Turn your skills into opportunities</h2>
        <p>
          Explore the next steps toward internships, entry-level jobs, freelance
          work and professional growth.
        </p>
      </div>

      <div className="career-grid">
        <article className="career-step">
          <span>01</span>
          <h3>Prepare your CV</h3>
          <p>Present your skills, learning achievements and practical projects.</p>
        </article>

        <article className="career-step">
          <span>02</span>
          <h3>Build your portfolio</h3>
          <p>Show evidence of what you can create and deliver.</p>
        </article>

        <article className="career-step">
          <span>03</span>
          <h3>Prepare for interviews</h3>
          <p>
            Practice introductions, interview questions and professional
            communication.
          </p>
        </article>

        <article className="career-step">
          <span>04</span>
          <h3>Find opportunities</h3>
          <p>Explore entry-level, internship and freelance pathways.</p>
        </article>
      </div>
    </section>
  )
}

/* PROFILE PAGE */
function ProfilePage() {
  return (
    <section className="section-block page-section">
      <div className="page-intro">
        <p className="section-label">STUDENT PROFILE</p>
        <h2>Your learning profile</h2>
        <p>
          Your profile will help track your learning journey and showcase your
          skills.
        </p>
      </div>

      <div className="profile-card">
        <div className="avatar profile-avatar">JS</div>
        <h3>Student Profile</h3>
        <p>BridgeSkill learner</p>

        <div className="profile-details">
          <div>
            <span>Learning status</span>
            <strong>Getting started</strong>
          </div>

          <div>
            <span>Courses</span>
            <strong>6 available</strong>
          </div>

          <div>
            <span>Projects</span>
            <strong>0 completed</strong>
          </div>
        </div>
      </div>
    </section>
  )
}

/* SETTINGS PAGE */
function SettingsPage() {
  return (
    <section className="section-block page-section">
      <div className="page-intro">
        <p className="section-label">SETTINGS</p>
        <h2>Platform settings</h2>
        <p>Personalize your BridgeSkill learning experience.</p>
      </div>

      <div className="settings-card">
        <h3>Learning preferences</h3>

        <div className="setting-row">
          <span>Learning mode</span>
          <strong>Self-paced</strong>
        </div>

        <div className="setting-row">
          <span>Difficulty</span>
          <strong>Beginner</strong>
        </div>

        <div className="setting-row">
          <span>Platform version</span>
          <strong>BridgeSkill 1.0</strong>
        </div>
      </div>
    </section>
  )
}

export default App
