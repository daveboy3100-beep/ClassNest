
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  GraduationCap,
  Layers3,
  ShieldCheck,
  Sparkles
} from "lucide-react";

function App() {
  return (
    <div className="app">
      <header className="site-header">
        <a href="/" className="brand">
          <span className="brand-icon">
            <GraduationCap size={25} />
          </span>
          <span>ClassNest</span>
        </a>

        <nav className="main-nav">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>

        <div className="header-actions">
          <a href="#login" className="login-link">Log in</a>
          <a href="#signup" className="button button-primary">
            Get started <ArrowRight size={16} />
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={15} />
              YOUR ALL-IN-ONE ACADEMIC SPACE
            </div>

            <h1>
              Make your academic journey
              <span> easier and smarter.</span>
            </h1>

            <p className="hero-description">
              Learn, organize, prepare for exams and stay on top
              of your academic life with everything you need
              in one place.
            </p>

            <div className="hero-actions">
              <a href="#signup" className="button button-primary">
                Get started <ArrowRight size={17} />
              </a>
              <a href="#features" className="button button-secondary">
                Explore ClassNest
              </a>
            </div>

            <div className="trust-note">
              <ShieldCheck size={17} />
              A smarter space for your academic journey
            </div>
          </div>

          <div className="hero-visual">
            <div className="preview-card">
              <div className="preview-top">
                <div>
                  <span className="preview-label">YOUR STUDY SPACE</span>
                  <h3>Everything in one place.</h3>
                </div>
                <span className="preview-symbol">
                  <Layers3 size={23} />
                </span>
              </div>

              <div className="preview-feature">
                <span className="feature-icon blue">
                  <BrainCircuit size={21} />
                </span>
                <div>
                  <strong>AI Study Assistant</strong>
                  <p>Understand topics and study smarter.</p>
                </div>
                <ArrowRight size={17} />
              </div>

              <div className="preview-feature">
                <span className="feature-icon purple">
                  <BookOpen size={21} />
                </span>
                <div>
                  <strong>Academic Resources</strong>
                  <p>Find and organize your study materials.</p>
                </div>
                <ArrowRight size={17} />
              </div>

              <div className="preview-feature">
                <span className="feature-icon green">
                  <CalendarDays size={21} />
                </span>
                <div>
                  <strong>Study Planner</strong>
                  <p>Keep track of tasks and deadlines.</p>
                </div>
                <ArrowRight size={17} />
              </div>

              <div className="preview-bottom">
                <Sparkles size={16} />
                Your academic journey, organized.
              </div>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="eyebrow">BUILT FOR STUDENTS</span>
            <h2>Everything you need to move forward.</h2>
            <p>
              One connected platform for learning, productivity
              and academic growth.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <BrainCircuit size={27} />
              <h3>AI Study Assistant</h3>
              <p>
                Get explanations, summaries and personalized
                study support.
              </p>
            </article>

            <article className="feature-card">
              <BookOpen size={27} />
              <h3>Notes Library</h3>
              <p>
                Discover, save and organize useful academic
                resources.
              </p>
            </article>

            <article className="feature-card">
              <GraduationCap size={27} />
              <h3>Exam Preparation</h3>
              <p>
                Practise questions and track your examination
                performance.
              </p>
            </article>

            <article className="feature-card">
              <CalendarDays size={27} />
              <h3>Study Planner</h3>
              <p>
                Organize your study sessions, tasks and deadlines.
              </p>
            </article>
          </div>
        </section>

        <section className="closing-section" id="about">
          <h2>Your academic journey deserves a better home.</h2>
          <p>
            Welcome to ClassNest — your space to learn,
            prepare and grow.
          </p>
          <a href="#signup" className="button button-light">
            Discover ClassNest <ArrowRight size={17} />
          </a>
        </section>

        <section id="how-it-works" className="sr-only">
          ClassNest brings your academic tools and resources
          together in one organized workspace.
        </section>
      </main>

      <footer className="site-footer">
        <a href="/" className="brand">
          <GraduationCap size={22} />
          ClassNest
        </a>
        <p>Learn better. Stay organized. Grow together.</p>
        <span>© {new Date().getFullYear()} ClassNest</span>
      </footer>
    </div>
  );
}

export default App;
          
