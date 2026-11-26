
import { useState, useEffect } from 'react'
import './Academy.css'

const courses = [
  {
    id: 'marketing',
    title: 'Digital Marketing Fundamentals',
    category: 'Marketing',
    description: 'Understand how businesses attract, reach and engage customers online.',
    level: 'Beginner',
    lessons: [
      {
        title: 'Introduction to Digital Marketing',
        content: [
          'Digital marketing is the promotion of products, services or ideas using digital channels such as websites, search engines, social media, email and mobile applications.',
          'Unlike traditional marketing, digital marketing allows businesses to communicate with audiences online, measure results and adjust their strategies.',
          'Examples include promoting a small business on Facebook, advertising products on Instagram, sending email campaigns and creating websites.'
        ],
        quiz: {
          question: 'Which of the following is an example of digital marketing?',
          options: ['A billboard beside a road', 'Promoting a product on Instagram', 'A printed newspaper advertisement', 'A poster on a wall'],
          answer: 1,
          explanation: 'Instagram is a digital platform used to promote products and services online.'
        }
      },
      {
        title: 'Understanding Your Audience',
        content: [
          'A target audience is the group of people a business wants to reach with its products, services or messages.',
          'Marketers research their audience to understand age groups, interests, needs, location, challenges and online behaviour.',
          'When you understand your audience, you can create content that is more relevant and helpful to them.'
        ],
        quiz: {
          question: 'Why should marketers understand their target audience?',
          options: ['To avoid creating content', 'To make all posts identical', 'To create relevant content for the right people', 'To stop measuring results'],
          answer: 2,
          explanation: 'Understanding an audience helps marketers create relevant messages that meet the audience’s needs.'
        }
      },
      {
        title: 'Digital Marketing Channels',
        content: [
          'Digital marketing channels are the online platforms and methods used to reach audiences.',
          'Common channels include social media marketing, search engine optimization (SEO), email marketing, websites, online advertising and content marketing.',
          'Businesses choose channels based on their audience, objectives, budget and the type of content they want to share.'
        ],
        quiz: {
          question: 'Which channel can help a business communicate directly with customers through their inboxes?',
          options: ['Email marketing', 'Road signs', 'Printed flyers only', 'Outdoor banners'],
          answer: 0,
          explanation: 'Email marketing allows businesses to communicate directly with people through email.'
        }
      },
      {
        title: 'Setting Marketing Goals',
        content: [
          'Marketing goals describe what a business wants to achieve through its marketing activities.',
          'Goals may include increasing brand awareness, attracting website visitors, generating leads, improving sales or building customer relationships.',
          'Clear goals help marketers decide what to do and measure whether their work is successful.'
        ],
        quiz: {
          question: 'Which is a useful digital marketing goal?',
          options: ['Post without any purpose', 'Increase website visits by 20%', 'Never check results', 'Ignore customers'],
          answer: 1,
          explanation: 'A measurable goal such as increasing website visits by 20% gives a clear target to work toward.'
        }
      }
    ]
  },
  {
    id: 'content',
    title: 'Content Creation & Creative Design',
    category: 'Creative',
    description: 'Learn to create useful, engaging and attractive digital content.',
    level: 'Beginner',
    lessons: [
      {
        title: 'What Is Digital Content?',
        content: [
          'Digital content is information or media created and shared electronically.',
          'Examples include social media posts, videos, graphics, blog articles, photographs, podcasts and presentations.',
          'Good content should have a clear purpose and provide value to the audience.'
        ],
        quiz: {
          question: 'Which is an example of digital content?',
          options: ['A social media video', 'A physical chair', 'A brick wall', 'A cooking pot'],
          answer: 0,
          explanation: 'A video published online is digital content.'
        }
      },
      {
        title: 'Planning Content',
        content: [
          'Content planning helps creators decide what they will publish, when they will publish it and where it will appear.',
          'A content plan may include the topic, audience, format, platform, publishing date and objective.',
          'Planning ahead helps maintain consistency and reduces the pressure of creating content at the last minute.'
        ],
        quiz: {
          question: 'What is one benefit of having a content plan?',
          options: ['Publishing randomly', 'Being more consistent', 'Avoiding your audience', 'Removing all creativity'],
          answer: 1,
          explanation: 'A content plan supports consistent and organised publishing.'
        }
      },
      {
        title: 'Design Principles',
        content: [
          'Effective design makes information easier to understand and visually appealing.',
          'Important principles include contrast, alignment, spacing, hierarchy, consistency and readability.',
          'Use colours, fonts and images carefully. Avoid overcrowding designs with too much information.'
        ],
        quiz: {
          question: 'Which design principle helps readers identify the most important information?',
          options: ['Visual hierarchy', 'Random placement', 'Overcrowding', 'Using too many fonts'],
          answer: 0,
          explanation: 'Visual hierarchy guides attention toward the most important information.'
        }
      },
      {
        title: 'Creating Content with Purpose',
        content: [
          'Before creating content, identify its purpose. Content may educate, entertain, inspire, inform or encourage an action.',
          'A call to action (CTA) tells the audience what to do next, such as register, learn more, contact us or purchase.',
          'A good creator matches the content format and message to the audience and objective.'
        ],
        quiz: {
          question: 'What is the purpose of a call to action?',
          options: ['Confuse the audience', 'Tell the audience what action to take', 'Hide the main message', 'Replace all content'],
          answer: 1,
          explanation: 'A CTA guides the audience toward a specific next step.'
        }
      }
    ]
  },
  {
    id: 'social',
    title: 'Social Media Marketing & Analytics',
    category: 'Social Media',
    description: 'Build social media strategies and learn how to measure performance.',
    level: 'Beginner',
    lessons: [
      {
        title: 'Social Media Marketing Basics',
        content: [
          'Social media marketing uses platforms such as Facebook, Instagram, TikTok, LinkedIn and others to connect with audiences.',
          'Businesses use social platforms to build awareness, share content, communicate with customers and promote services.',
          'Successful social media marketing requires a clear audience, purpose and consistent communication.'
        ],
        quiz: {
          question: 'What is a common purpose of social media marketing?',
          options: ['Build relationships with audiences', 'Stop communication', 'Avoid customers', 'Remove brand awareness'],
          answer: 0,
          explanation: 'Social media can help businesses communicate and build relationships with audiences.'
        }
      },
      {
        title: 'Building a Social Media Strategy',
        content: [
          'A strategy explains what a business wants to achieve and how it will use social media to achieve it.',
          'A strategy should identify goals, audience, platforms, content types, posting frequency and ways to measure performance.',
          'A business should choose platforms where its intended audience is active rather than trying to use every platform.'
        ],
        quiz: {
          question: 'What should a social media strategy identify?',
          options: ['Only colours', 'Goals, audience and platforms', 'Only passwords', 'Nothing measurable'],
          answer: 1,
          explanation: 'A strategy should define goals, audience, channels, content and measurement.'
        }
      },
      {
        title: 'Understanding Social Media Metrics',
        content: [
          'Metrics are measurements that help you understand how content performs.',
          'Reach measures how many people saw content. Engagement includes interactions such as likes, comments, shares and clicks.',
          'Metrics help creators understand what works and make better decisions about future content.'
        ],
        quiz: {
          question: 'Which is an example of engagement?',
          options: ['A comment on a post', 'A blank page', 'A closed computer', 'A deleted account'],
          answer: 0,
          explanation: 'Comments are one type of interaction and therefore count as engagement.'
        }
      },
      {
        title: 'Improving Performance',
        content: [
          'Analytics help you identify which content performs well and which needs improvement.',
          'Compare results over time. Consider the content format, topic, audience response and publishing time.',
          'Use evidence to improve your next campaign instead of relying only on assumptions.'
        ],
        quiz: {
          question: 'What should you do when analytics show that a certain type of content performs well?',
          options: ['Ignore the results', 'Learn from the results and improve your strategy', 'Stop measuring', 'Delete all content'],
          answer: 1,
          explanation: 'Analytics should inform your decisions and help improve future content.'
        }
      }
    ]
  },
  {
    id: 'copywriting',
    title: 'Copywriting & Communication',
    category: 'Writing',
    description: 'Write clear messages, promotional content and persuasive copy.',
    level: 'Beginner',
    lessons: [
      {
        title: 'Introduction to Copywriting',
        content: [
          'Copywriting is writing intended to communicate a message and encourage a reader to take an action.',
          'Examples include product descriptions, advertisements, social media captions, email campaigns and website landing pages.',
          'Good copy focuses on the audience, communicates value and uses clear language.'
        ],
        quiz: {
          question: 'What is copywriting mainly used for?',
          options: ['Communicating and encouraging action', 'Writing meaningless text', 'Hiding information', 'Avoiding readers'],
          answer: 0,
          explanation: 'Copywriting communicates messages and often encourages readers to take an action.'
        }
      },
      {
        title: 'Writing Clear Messages',
        content: [
          'Clear communication means expressing ideas in a way that people can easily understand.',
          'Use simple language, short sentences, specific information and a logical structure.',
          'Avoid unnecessary jargon. Write with your audience in mind.'
        ],
        quiz: {
          question: 'Which approach makes writing easier to understand?',
          options: ['Use unnecessary complex words', 'Use clear and direct language', 'Write confusing sentences', 'Avoid organising ideas'],
          answer: 1,
          explanation: 'Clear, direct language helps readers understand your message.'
        }
      },
      {
        title: 'Writing Headlines',
        content: [
          'A headline is often the first thing an audience sees. It should capture attention and communicate the main idea.',
          'Useful headlines are specific, relevant, clear and connected to the content.',
          'Avoid misleading headlines. Make sure the headline accurately represents the message.'
        ],
        quiz: {
          question: 'What makes a good headline?',
          options: ['It is relevant and clear', 'It is unrelated to the content', 'It deliberately misleads', 'It hides the topic'],
          answer: 0,
          explanation: 'A good headline attracts attention while accurately communicating the subject.'
        }
      },
      {
        title: 'Calls to Action',
        content: [
          'A call to action invites the reader to do something after reading your message.',
          'Examples include “Register today”, “Send us a message”, “Download the guide” and “Explore our services”.',
          'The CTA should be clear, relevant and easy for the audience to follow.'
        ],
        quiz: {
          question: 'Which is a strong call to action?',
          options: ['Maybe do something someday', 'Register today to join the course', 'Ignore this message', 'No next step'],
          answer: 1,
          explanation: '“Register today to join the course” gives the reader a clear next step.'
        }
      }
    ]
  },
  {
    id: 'seo',
    title: 'SEO & Website Basics',
    category: 'Web',
    description: 'Learn how websites work and how to improve visibility in search engines.',
    level: 'Beginner',
    lessons: [
      {
        title: 'Understanding Websites',
        content: [
          'A website is a collection of connected web pages available through the internet.',
          'Websites can provide information, sell products, offer services, publish articles or help people complete tasks.',
          'Common website elements include navigation menus, headings, text, images, links, forms and buttons.'
        ],
        quiz: {
          question: 'What is a website?',
          options: ['A collection of connected web pages', 'Only a printed document', 'A physical building', 'A keyboard'],
          answer: 0,
          explanation: 'A website consists of connected pages accessible through the internet.'
        }
      },
      {
        title: 'Introduction to SEO',
        content: [
          'Search Engine Optimization (SEO) is the practice of improving a website so that people can find it through search engines.',
          'SEO includes useful content, relevant keywords, clear page titles, good website structure and a positive user experience.',
          'SEO is not only about ranking. It is also about helping visitors find relevant information.'
        ],
        quiz: {
          question: 'What does SEO stand for?',
          options: ['Social Email Organization', 'Search Engine Optimization', 'Simple Electronic Operation', 'Search Education Office'],
          answer: 1,
          explanation: 'SEO stands for Search Engine Optimization.'
        }
      },
      {
        title: 'Keywords and Search Intent',
        content: [
          'Keywords are words or phrases people use when searching for information online.',
          'Search intent describes what a person wants to achieve when they search. They may want to learn, compare, buy or find a particular website.',
          'Content should answer the real questions and needs behind the search.'
        ],
        quiz: {
          question: 'What does search intent describe?',
          options: ['The purpose behind a search', 'The colour of a website', 'The size of a keyboard', 'The number of computers'],
          answer: 0,
          explanation: 'Search intent is the goal or purpose a person has when performing a search.'
        }
      },
      {
        title: 'Creating Helpful Website Content',
        content: [
          'Helpful website content answers visitors’ questions and provides accurate, useful information.',
          'Use descriptive headings, organised paragraphs, relevant links and readable text.',
          'A good website should also be mobile-friendly, accessible and easy to navigate.'
        ],
        quiz: {
          question: 'What makes website content useful?',
          options: ['Accurate and relevant information', 'Broken links everywhere', 'Unclear headings', 'Unrelated text'],
          answer: 0,
          explanation: 'Useful website content is relevant, accurate, understandable and organised.'
        }
      }
    ]
  },
  {
    id: 'career',
    title: 'Freelancing & Career Readiness',
    category: 'Career',
    description: 'Prepare for freelance work, employment and professional opportunities.',
    level: 'Beginner',
    lessons: [
      {
        title: 'Understanding Freelancing',
        content: [
          'Freelancing means offering services to clients independently rather than working only as a permanent employee.',
          'Freelancers may work in graphic design, writing, marketing, programming, video editing, translation and other areas.',
          'Freelancing requires skills, communication, reliability, time management and the ability to find clients.'
        ],
        quiz: {
          question: 'What is freelancing?',
          options: ['Offering services independently to clients', 'Never working', 'Only attending school', 'Avoiding projects'],
          answer: 0,
          explanation: 'Freelancers offer their services independently, often to multiple clients.'
        }
      },
      {
        title: 'Building a Professional Portfolio',
        content: [
          'A portfolio is a collection of examples that demonstrate your skills and work.',
          'It may include designs, writing samples, websites, projects, case studies or other relevant work.',
          'A strong portfolio helps potential employers or clients see what you can do instead of relying only on claims.'
        ],
        quiz: {
          question: 'What is the main purpose of a portfolio?',
          options: ['Show examples of your skills and work', 'Hide your abilities', 'Replace every skill', 'Avoid professional opportunities'],
          answer: 0,
          explanation: 'A portfolio demonstrates your skills through real examples of your work.'
        }
      },
      {
        title: 'Professional Communication',
        content: [
          'Professional communication is respectful, clear, timely and appropriate to the situation.',
          'When communicating with clients or employers, introduce yourself, explain your purpose and respond politely.',
          'Good communication builds trust and can help maintain professional relationships.'
        ],
        quiz: {
          question: 'Which is an example of professional communication?',
          options: ['A clear and respectful email', 'An insulting message', 'An unanswered request', 'A confusing message without purpose'],
          answer: 0,
          explanation: 'Professional communication should be clear, respectful and purposeful.'
        }
      },
      {
        title: 'Preparing for Opportunities',
        content: [
          'Career readiness includes preparing your CV, portfolio, communication skills and understanding of the opportunity.',
          'Before applying, carefully read requirements and customise your application to show how your skills match.',
          'Keep learning, practise interviews and use feedback to improve your chances.'
        ],
        quiz: {
          question: 'What should you do before applying for an opportunity?',
          options: ['Ignore its requirements', 'Read requirements and prepare a relevant application', 'Send an empty CV', 'Never check your portfolio'],
          answer: 1,
          explanation: 'Understanding the requirements helps you prepare a relevant and strong application.'
        }
      }
    ]
  }
]

const storageKey = 'bridgeskill_academy_progress_v1'

function getSavedProgress() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {}
  } catch {
    return {}
  }
}

export default function Academy({ onNavigate }) {
  const [progress, setProgress] = useState(getSavedProgress)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [lessonIndex, setLessonIndex] = useState(0)
  const [quizAnswer, setQuizAnswer] = useState(null)
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [view, setView] = useState('courses')

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(progress))
  }, [progress])

  const courseProgress = (course) => {
    const completed = progress[course.id]?.completed || []
    return Math.round((completed.length / course.lessons.length) * 100)
  }

  const totalLessons = courses.reduce((sum, course) => sum + course.lessons.length, 0)
  const completedLessons = courses.reduce((sum, course) => {
    return sum + (progress[course.id]?.completed?.length || 0)
  }, 0)

  function openCourse(course) {
    setSelectedCourse(course)
    const saved = progress[course.id]?.lastLesson || 0
    setLessonIndex(Math.min(saved, course.lessons.length - 1))
    setQuizAnswer(null)
    setQuizSubmitted(false)
    setView('lesson')
  }

  function markComplete() {
    if (!selectedCourse) return

    setProgress((previous) => {
      const old = previous[selectedCourse.id] || { completed: [], quizScores: [] }
      const completed = [...new Set([...old.completed, lessonIndex])]
      return {
        ...previous,
        [selectedCourse.id]: {
          ...old,
          completed,
          lastLesson: lessonIndex
        }
      }
    })
  }

  function moveLesson(nextIndex) {
    setLessonIndex(nextIndex)
    setQuizAnswer(null)
    setQuizSubmitted(false)
    setProgress((previous) => ({
      ...previous,
      [selectedCourse.id]: {
        ...(previous[selectedCourse.id] || { completed: [], quizScores: [] }),
        lastLesson: nextIndex
      }
    }))
  }

  function submitQuiz() {
    if (quizAnswer === null) return
    setQuizSubmitted(true)

    const correct = quizAnswer === currentLesson.quiz.answer

    setProgress((previous) => {
      const old = previous[selectedCourse.id] || { completed: [], quizScores: [] }
      const scores = [...(old.quizScores || [])]
      scores[lessonIndex] = correct ? 100 : 0

      return {
        ...previous,
        [selectedCourse.id]: {
          ...old,
          quizScores: scores
        }
      }
    })
  }

  function backToCourses() {
    setSelectedCourse(null)
    setView('courses')
    setLessonIndex(0)
    setQuizAnswer(null)
    setQuizSubmitted(false)
  }

  const currentLesson = selectedCourse?.lessons[lessonIndex]
  const selectedProgress = selectedCourse ? courseProgress(selectedCourse) : 0
  const lessonCompleted = selectedCourse?.id && progress[selectedCourse.id]?.completed?.includes(lessonIndex)

  if (view === 'lesson' && selectedCourse && currentLesson) {
    const quiz = currentLesson.quiz

    return (
      <div className="academy-page">
        <button className="academy-back" onClick={backToCourses}>← Back to Academy</button>

        <div className="academy-learning-layout">
          <aside className="academy-lesson-sidebar">
            <div className="academy-sidebar-title">
              <span className="academy-label">LEARNING PATH</span>
              <h3>{selectedCourse.title}</h3>
            </div>

            <div className="academy-progress-track">
              <div className="academy-progress-fill" style={{ width: `${selectedProgress}%` }} />
            </div>
            <p className="academy-progress-text">{selectedProgress}% course completed</p>

            <div className="academy-lesson-list">
              {selectedCourse.lessons.map((lesson, index) => {
                const completed = progress[selectedCourse.id]?.completed?.includes(index)
                return (
                  <button
                    key={lesson.title}
                    className={`academy-lesson-list-item ${index === lessonIndex ? 'active' : ''} ${completed ? 'completed' : ''}`}
                    onClick={() => moveLesson(index)}
                  >
                    <span className="academy-lesson-number">
                      {completed ? '✓' : index + 1}
                    </span>
                    <span>{lesson.title}</span>
                  </button>
                )
              })}
            </div>
          </aside>

          <main className="academy-lesson-content">
            <div className="academy-lesson-topline">
              <span>Lesson {lessonIndex + 1} of {selectedCourse.lessons.length}</span>
              <span>{selectedCourse.level}</span>
            </div>

            <h1>{currentLesson.title}</h1>

            <div className="academy-lesson-reading">
              {currentLesson.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <section className="academy-quiz-box">
              <div className="academy-quiz-heading">
                <span>KNOWLEDGE CHECK</span>
                <h2>Test your understanding</h2>
              </div>

              <p className="academy-quiz-question">{quiz.question}</p>

              <div className="academy-quiz-options">
                {quiz.options.map((option, index) => (
                  <button
                    key={option}
                    disabled={quizSubmitted}
                    className={`academy-quiz-option ${quizAnswer === index ? 'selected' : ''} ${
                      quizSubmitted && index === quiz.answer ? 'correct' : ''
                    } ${quizSubmitted && quizAnswer === index && index !== quiz.answer ? 'incorrect' : ''}`}
                    onClick={() => setQuizAnswer(index)}
                  >
                    <span className="academy-option-letter">{String.fromCharCode(65 + index)}</span>
                    <span>{option}</span>
                  </button>
                ))}
              </div>

              {!quizSubmitted ? (
                <button className="academy-primary-button" onClick={submitQuiz} disabled={quizAnswer === null}>
                  Submit Answer
                </button>
              ) : (
                <div className={`academy-quiz-feedback ${quizAnswer === quiz.answer ? 'success' : 'error'}`}>
                  <strong>{quizAnswer === quiz.answer ? 'Correct answer!' : 'Not quite. Try to remember this.'}</strong>
                  <p>{quiz.explanation}</p>
                  <button
                    className="academy-secondary-button"
                    onClick={() => {
                      setQuizAnswer(null)
                      setQuizSubmitted(false)
                    }}
                  >
                    Try Again
                  </button>
                </div>
              )}
            </section>

            <div className="academy-lesson-actions">
              <button
                className="academy-secondary-button"
                disabled={lessonIndex === 0}
                onClick={() => moveLesson(lessonIndex - 1)}
              >
                ← Previous Lesson
              </button>

              <button
                className="academy-complete-button"
                onClick={markComplete}
              >
                {lessonCompleted ? '✓ Lesson Completed' : '✓ Mark Lesson Complete'}
              </button>

              <button
                className="academy-primary-button"
                disabled={lessonIndex === selectedCourse.lessons.length - 1}
                onClick={() => moveLesson(lessonIndex + 1)}
              >
                Next Lesson →
              </button>
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="academy-page">
      <section className="academy-hero">
        <div>
          <span className="academy-label">BRIDGESKILL LEARNING HUB</span>
          <h1>Learn skills that open doors.</h1>
          <p>Explore practical digital skills, learn at your own pace, and build the knowledge you need for real opportunities.</p>
        </div>
        <div className="academy-hero-icon">🎓</div>
      </section>

      <section className="academy-summary">
        <div className="academy-summary-card">
          <span className="academy-summary-icon">📚</span>
          <div><strong>{courses.length}</strong><span>Learning Paths</span></div>
        </div>
        <div className="academy-summary-card">
          <span className="academy-summary-icon">📝</span>
          <div><strong>{totalLessons}</strong><span>Total Lessons</span></div>
        </div>
        <div className="academy-summary-card">
          <span className="academy-summary-icon">✅</span>
          <div><strong>{completedLessons}/{totalLessons}</strong><span>Lessons Completed</span></div>
        </div>
        <div className="academy-summary-card">
          <span className="academy-summary-icon">📈</span>
          <div><strong>{totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0}%</strong><span>Overall Progress</span></div>
        </div>
      </section>

      <div className="academy-section-heading">
        <div>
          <h2>Your Learning Paths</h2>
          <p>Choose a course and start learning today.</p>
        </div>
      </div>

      <div className="academy-course-grid">
        {courses.map((course, index) => {
          const percent = courseProgress(course)
          const completedCount = progress[course.id]?.completed?.length || 0
          return (
            <article className="academy-course-card" key={course.id}>
              <div className={`academy-course-icon course-icon-${index}`}>{['📣', '🎨', '📱', '✍️', '🔎', '💼'][index]}</div>
              <div className="academy-course-category">{course.category} · {course.level}</div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>

              <div className="academy-course-meta">
                <span>📖 {course.lessons.length} lessons</span>
                <span>🧠 {course.lessons.length} quizzes</span>
              </div>

              <div className="academy-card-progress">
                <div className="academy-progress-track">
                  <div className="academy-progress-fill" style={{ width: `${percent}%` }} />
                </div>
                <span>{percent}%</span>
              </div>

              <div className="academy-course-footer">
                <span>{completedCount} of {course.lessons.length} completed</span>
                <button onClick={() => openCourse(course)}>
                  {percent === 100 ? 'Review Course →' : completedCount > 0 ? 'Continue Learning →' : 'Start Learning →'}
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <section className="academy-bottom-banner">
        <div>
          <h2>Learning is just the beginning.</h2>
          <p>When you finish learning, put your skills into practice in the Project Lab.</p>
        </div>
        <button onClick={() => onNavigate?.('Project Lab')}>Explore Project Lab →</button>
      </section>
    </div>
  )
}
