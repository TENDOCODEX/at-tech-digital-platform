
import { Link } from "react-router-dom";
import "./Dashboard.css";


export default function AssistanceDashboard() {
  const user = JSON.parse(
    sessionStorage.getItem("atTechUser") || "{}"
  );

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>AT Tech</h1>
          <p>Assistance Seeker Dashboard</p>
        </div>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/marketplace">Marketplace</Link>
          <button
            onClick={() => {
              sessionStorage.clear();
              window.location.href = "/login";
            }}
          >
            Log Out
          </button>
        </nav>
      </header>

      <section className="dashboard-welcome">
        <p>YOUR PERSONAL DASHBOARD</p>
        <h2>Welcome back, {user.firstName || "User"}!</h2>
        <p>
          Manage your assistance requests and discover
          assistive technology that can make everyday life easier.
        </p>

        <Link to="/find-assistance" className="dashboard-primary-button">
          Request Assistance
        </Link>
      </section>

      <section className="dashboard-stats">
        <article className="dashboard-stat-card">
          <h3>0</h3>
          <p>Total Requests</p>
        </article>

        <article className="dashboard-stat-card">
          <h3>0</h3>
          <p>Pending Requests</p>
        </article>

        <article className="dashboard-stat-card">
          <h3>0</h3>
          <p>Approved Requests</p>
        </article>
      </section>

      <section className="dashboard-content">
        <div className="dashboard-section-heading">
          <div>
            <h2>My Assistance Requests</h2>
            <p>Keep track of the assistance you have requested.</p>
          </div>
        </div>

        <div className="dashboard-empty-state">
          <h3>No requests yet</h3>
          <p>
            You haven't submitted any assistance requests.
            When you do, they will appear here.
          </p>

          <Link to="/find-assistance">
            Submit your first request →
          </Link>
        </div>
      </section>

      <section className="dashboard-quick-links">
        <h2>Explore AT Tech</h2>

        <div className="dashboard-quick-link-grid">
          <Link to="/marketplace">
            <h3>Explore Marketplace</h3>
            <p>Discover assistive products and equipment.</p>
          </Link>

          <Link to="/about">
            <h3>About AT Tech</h3>
            <p>Learn more about our mission and vision.</p>
          </Link>
        </div>
      </section>
    </main>
  );
}
