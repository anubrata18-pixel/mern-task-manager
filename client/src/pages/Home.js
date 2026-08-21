import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="home">
      <nav className="navbar">
        <div className="logo">TaskFlow</div>
        <Link to="/dashboard" className="nav-link">
          Dashboard
        </Link>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <span className="hero-badge">PERSONAL PRODUCTIVITY</span>

          <h1>
            Organize your work.
            <br />
            <span>Get things done.</span>
          </h1>

          <p>
            A simple and powerful task manager to help you organize your
            priorities, track progress, and stay focused.
          </p>

          <Link to="/dashboard" className="primary-btn">
            Open Dashboard →
          </Link>
        </div>

        <div className="hero-preview">
          <div className="preview-header">
            <div>
              <small>YOUR WORKSPACE</small>
              <h3>Today's Tasks</h3>
            </div>
            <div className="preview-dot"></div>
          </div>

          <div className="preview-task completed-preview">
            <span className="check">✓</span>
            <div>
              <strong>Complete project documentation</strong>
              <small>Completed</small>
            </div>
          </div>

          <div className="preview-task">
            <span className="circle"></span>
            <div>
              <strong>Prepare interview projects</strong>
              <small>In progress</small>
            </div>
          </div>

          <div className="preview-task">
            <span className="circle"></span>
            <div>
              <strong>Review today's priorities</strong>
              <small>Pending</small>
            </div>
          </div>

          <div className="progress-area">
            <div className="progress-text">
              <span>Daily progress</span>
              <strong>67%</strong>
            </div>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;