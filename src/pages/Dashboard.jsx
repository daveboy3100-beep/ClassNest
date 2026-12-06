
import {
  BookOpen,
  ClipboardCheck,
  Clock3,
  TrendingUp,
  Sparkles,
  ArrowRight,
  CalendarDays,
  FileText,
  Target,
  PlayCircle,
} from "lucide-react";

const courses = [
  {
    code: "CSC 201",
    name: "Introduction to Computer Science",
    progress: 72,
    color: "blue",
  },
  {
    code: "MTH 203",
    name: "Engineering Mathematics",
    progress: 48,
    color: "purple",
  },
  {
    code: "GST 201",
    name: "Communication in English",
    progress: 85,
    color: "orange",
  },
];

const activities = [
  {
    icon: BookOpen,
    title: "Continue reading",
    description: "Introduction to Algorithms",
    detail: "Page 24 of 60",
    action: "Resume",
  },
  {
    icon: FileText,
    title: "Study material",
    description: "Computer Science lecture notes",
    detail: "Last opened yesterday",
    action: "Open",
  },
];

export default function Dashboard() {
  return (
    <div className="dashboard-page">

      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">
            YOUR ACADEMIC SPACE
          </span>
          <h2>Good day, Student 👋</h2>
          <p>
            Welcome back. Let's make today count towards
            your academic goals.
          </p>
        </div>

        <div className="dashboard-date">
          <CalendarDays size={18} />
          <span>Your learning dashboard</span>
        </div>
      </section>

      <section className="dashboard-stats">

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-icon blue">
            <BookOpen size={21} />
          </div>
          <span>My Courses</span>
          <strong>06</strong>
          <small>Courses enrolled</small>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-icon purple">
            <ClipboardCheck size={21} />
          </div>
          <span>Tasks Completed</span>
          <strong>12</strong>
          <small>Illustrative activity</small>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-icon orange">
            <Clock3 size={21} />
          </div>
          <span>Study Hours</span>
          <strong>18.5</strong>
          <small>Illustrative activity</small>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-icon green">
            <TrendingUp size={21} />
          </div>
          <span>Learning Progress</span>
          <strong>68%</strong>
          <small>Illustrative progress</small>
        </article>

      </section>

      <section className="dashboard-main-grid">

        <div className="dashboard-panel courses-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h3>My Courses</h3>
              <p>Keep track of your learning progress</p>
            </div>

            <button className="dashboard-text-button">
              View all <ArrowRight size={15} />
            </button>
          </div>

          <div className="dashboard-course-list">
            {courses.map((course) => (
              <article
                className="dashboard-course-card"
                key={course.code}
              >
                <div className={`course-icon ${course.color}`}>
                  <BookOpen size={20} />
                </div>

                <div className="course-information">
                  <span>{course.code}</span>
                  <h4>{course.name}</h4>

                  <div className="course-progress-track">
                    <span
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                <strong>{course.progress}%</strong>
              </article>
            ))}
          </div>
        </div>

        <div className="dashboard-panel goals-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h3>Today's Focus</h3>
              <p>Your daily learning target</p>
            </div>

            <Target size={21} />
          </div>

          <div className="focus-progress">
            <div className="focus-progress-circle">
              <div>
                <strong>65%</strong>
                <span>Completed</span>
              </div>
            </div>
          </div>

          <div className="focus-summary">
            <span>3 of 5 study goals completed</span>
            <span>Keep going!</span>
          </div>

          <button className="dashboard-primary-button">
            Open Study Planner
            <ArrowRight size={16} />
          </button>
        </div>

      </section>

      <section className="dashboard-main-grid lower-dashboard-grid">

        <div className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h3>Continue Learning</h3>
              <p>Pick up where you left off</p>
            </div>
          </div>

          <div className="dashboard-activity-list">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <article
                  className="dashboard-activity"
                  key={activity.title}
                >
                  <div className="activity-icon">
                    <Icon size={20} />
                  </div>

                  <div className="activity-information">
                    <span>{activity.title}</span>
                    <h4>{activity.description}</h4>
                    <small>{activity.detail}</small>
                  </div>

                  <button
                    className="activity-action"
                    type="button"
                  >
                    {activity.action}
                    <ArrowRight size={14} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>

        <div className="dashboard-panel ai-dashboard-card">
          <div className="ai-dashboard-icon">
            <Sparkles size={25} />
          </div>

          <span className="ai-card-label">YOUR AI LEARNING PARTNER</span>
          <h3>Need help understanding a topic?</h3>
          <p>
            Get explanations, study guidance and help
            understanding difficult academic concepts.
          </p>

          <button
            className="dashboard-primary-button"
            type="button"
          >
            Explore AI Study Assistant
            <PlayCircle size={17} />
          </button>
        </div>

      </section>

      <p className="dashboard-demo-note">
        Dashboard figures and activities are illustrative
        placeholders. Real student data will be connected later.
      </p>

    </div>
  );
    }
      
