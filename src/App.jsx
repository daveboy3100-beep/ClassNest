
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Layers3,
  Menu,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
  FileText,
  BarChart3
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Study Assistant",
    description:
      "Understand difficult topics, summarize learning materials and get help with your studies."
  },
  {
    icon: BookOpen,
    title: "Academic Resources",
    description:
      "Discover, organize and access useful notes, course materials and study documents."
  },
  {
    icon: Target,
    title: "Exam Preparation",
    description:
      "Practise questions, take mock exams and understand where you need to improve."
  },
  {
    icon: CalendarDays,
    title: "Study Planner",
    description:
      "Manage assignments, examination dates, study goals and academic deadlines."
  },
  {
    icon: Users,
    title: "Student Community",
    description:
      "Connect with other students, exchange ideas and learn together."
  },
  {
    icon: BarChart3,
    title: "Academic Analytics",
    description:
      "Understand your study habits and track your progress through clear visual reports."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <GraduationCap size={24} />
          </span>
          <span>ClassNest</span>
        </a>

        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#platform" onClick={closeMenu}>Platform</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#membership" onClick={closeMenu}>Membership</a>
        </nav>

        <div className="header-actions">
          <a href="#membership" className="login-link">
            Membership
          </a>
          <a href="#features" className="button button-primary">
            Explore ClassNest <ArrowRight size={16} />
          </a>
        </div>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={15} />
              YOUR ACADEMIC JOURNEY, REIMAGINED
            </div>

            <h1>
              Your goals deserve
              <span> a smarter space.</span>
            </h1>

            <p className="hero-description">
              From understanding difficult topics to preparing
              for examinations and organizing your academic life,
              ClassNest brings your essential study tools together.
            </p>

            <div className="hero-actions">
              <a href="#features" className="button button-primary">
                Explore the platform <ArrowRight size={17} />
              </a>
              <a href="#how-it-works" className="button button-secondary">
                Discover how it works
              </a>
            </div>

            <div className="trust-note">
              <ShieldCheck size={17} />
              Designed around the everyday needs of students
            </div>
          </div>

          <div className="hero-visual" id="platform">
            <div className="dashboard-preview">
              <div className="dashboard-preview-header">
                <div>
                  <span className="preview-label">STUDENT WORKSPACE</span>
                  <h3>Your learning at a glance.</h3>
                </div>
                <span className="preview-symbol">
                  <GraduationCap size={23} />
                </span>
              </div>

              <div className="preview-stat-grid">
                <div className="preview-stat">
                  <span className="stat-icon">
                    <BookOpen size={17} />
                  </span>
                  <span className="stat-number">Courses</span>
                  <strong>Organized</strong>
                </div>

                <div className="preview-stat">
                  <span className="stat-icon">
                    <TrendingUp size={17} />
                  </span>
                  <span className="stat-number">Progress</span>
                  <strong>Tracked</strong>
                </div>
              </div>

              <div className="preview-chart">
                <div className="chart-heading">
                  <div>
                    <strong>Study activity</strong>
                    <span>Weekly overview</span>
                  </div>
                  <BarChart3 size={20} />
                </div>

                <div className="chart-bars">
                  {[42, 70, 52, 88, 62, 96, 76].map((height, index) => (
                    <div className="chart-bar-column" key={index}>
                      <div
                        className="chart-bar"
                        style={{ height: `${height}%` }}
                      />
                      <span>
                        {["M", "T", "W", "T", "F", "S", "S"][index]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="preview-progress">
                <div className="progress-heading">
                  <strong>Course progress</strong>
                  <span>Illustrative</span>
                </div>
                <div className="progress-line">
                  <span />
                </div>
                <div className="progress-footer">
                  <span>Learning journey</span>
                  <strong>Progress tracking</strong>
                </div>
              </div>

              <div className="preview-bottom">
                <Sparkles size={16} />
                A clearer picture of your academic journey.
              </div>
            </div>
          </div>
        </section>

        <section className="intro-strip">
          <div>
            <span className="eyebrow">ONE CONNECTED EXPERIENCE</span>
            <h2>Less switching. More learning.</h2>
          </div>
          <p>
            Your learning resources, study support, academic
            organization and progress tools belong in one place.
          </p>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="eyebrow">THE CLASSNEST EXPERIENCE</span>
            <h2>Everything you need to study with purpose.</h2>
            <p>
              A connected collection of tools designed to support
              the different parts of your academic journey.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="feature-card" key={feature.title}>
                  <span className="feature-card-icon">
                    <Icon size={23} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <span className="feature-card-note">
                    Part of the ClassNest experience
                    <ArrowRight size={15} />
                  </span>
                </article>
              );
            })}
          </div>
        </section>

        <section className="platform-section">
          <div className="platform-content">
            <span className="eyebrow">YOUR PERSONAL STUDY SPACE</span>
            <h2>Know where you are. See where you're going.</h2>
            <p>
              ClassNest is designed to help students make sense
              of their learning through organized resources,
              study activity and meaningful progress insights.
            </p>

            <ul className="platform-list">
              <li>
                <CheckCircle2 size={18} />
                Organize your courses and learning materials
              </li>
              <li>
                <CheckCircle2 size={18} />
                Keep track of reading and study progress
              </li>
              <li>
                <CheckCircle2 size={18} />
                Review your academic performance visually
              </li>
            </ul>

            <a href="#how-it-works" className="text-link">
              Discover the experience <ArrowRight size={16} />
            </a>
          </div>

          <div className="platform-visual">
            <div className="reading-card">
              <div className="reading-card-top">
                <span className="reading-icon">
                  <FileText size={21} />
                </span>
                <div>
                  <strong>Your reading progress</strong>
                  <span>Personal learning overview</span>
                </div>
              </div>

              <div className="reading-progress-item">
                <div className="reading-progress-heading">
                  <span>Course materials</span>
                  <strong>Track completion</strong>
                </div>
                <div className="reading-progress-track">
                  <div style={{ width: "72%" }} />
                </div>
              </div>

              <div className="reading-progress-item">
                <div className="reading-progress-heading">
                  <span>Study goals</span>
                  <strong>Monitor progress</strong>
                </div>
                <div className="reading-progress-track">
                  <div style={{ width: "55%" }} />
                </div>
              </div>

              <div className="reading-insight">
                <TrendingUp size={19} />
                <div>
                  <strong>Progress that makes sense</strong>
                  <span>
                    Keep your academic goals in view.
                  </span>
                </div>
              </div>
              <span className="preview-disclaimer">
                Illustrative interface preview
              </span>
            </div>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-heading">
            <span className="eyebrow">GETTING STARTED</span>
            <h2>A more organized way to learn.</h2>
            <p>
              Your academic workspace is built around a simple idea:
              bring the important parts of studying together.
            </p>
          </div>

          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <h3>Create your space</h3>
              <p>
                Set up your student profile and organize your
                academic information.
              </p>
            </article>

            <article className="step-card">
              <span className="step-number">02</span>
              <h3>Make it yours</h3>
              <p>
                Bring your courses, resources, study plans and
                learning activities together.
              </p>
            </article>

            <article className="step-card">
              <span className="step-number">03</span>
              <h3>Keep making progress</h3>
              <p>
                Use your study tools and progress insights to
                support your academic goals.
              </p>
            </article>
          </div>
        </section>

        <section className="membership-section" id="membership">
          <div className="membership-inner">
            <span className="eyebrow">CLASSNEST MEMBERSHIP</span>
            <h2>Your academic growth deserves the right tools.</h2>
            <p>
              ClassNest is being developed as a membership-based
              academic platform, with access designed around
              students' learning needs.
            </p>
            <span className="membership-note">
              Membership options and details will be announced
              as the platform takes shape.
            </span>
            <a href="#features" className="button button-light">
              Explore what ClassNest offers
              <ArrowRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" className="brand">
          <span className="brand-icon">
            <GraduationCap size={22} />
          </span>
          ClassNest
        </a>

        <p>Learn better. Stay organized. Grow together.</p>

        <a href="#home" className="footer-top-link">
          Back to top <ChevronDown size={15} />
        </a>

        <span>© {new Date().getFullYear()} ClassNest</span>
      </footer>
    </div>
  );
}

export default App;
    
