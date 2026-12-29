import {
  IndianRupee,
  FolderKanban,
  TrendingUp,
  Home,
  ArrowUpRight,
  Plus,
  ArrowRight,
} from 'lucide-react'

const stats = [
  {
    title: 'Total Projects',
    value: '24',
    change: '+12%',
    description: 'from last month',
    icon: FolderKanban,
  },
  {
    title: 'Estimated Budget',
    value: '₹2.45 Cr',
    change: '+8.2%',
    description: 'across all projects',
    icon: IndianRupee,
  },
  {
    title: 'Average Cost / Sq.ft',
    value: '₹2,150',
    change: '+4.5%',
    description: 'current estimate',
    icon: TrendingUp,
  },
  {
    title: 'Total Built-up Area',
    value: '32,450',
    change: '+15%',
    description: 'square feet',
    icon: Home,
  },
]

const projects = [
  {
    name: 'Modern Family Residence',
    location: 'Ernakulam, Kerala',
    area: '2,400 sq.ft',
    budget: '₹52,00,000',
    status: 'In Progress',
  },
  {
    name: 'Luxury Villa Project',
    location: 'Kochi, Kerala',
    area: '3,200 sq.ft',
    budget: '₹78,00,000',
    status: 'Planning',
  },
  {
    name: 'Traditional Kerala Home',
    location: 'Thrissur, Kerala',
    area: '1,800 sq.ft',
    budget: '₹36,00,000',
    status: 'Completed',
  },
]

export default function Dashboard() {
  return (
    <div className="dashboard">

      <section className="welcome-section">
        <div>
          <span className="eyebrow">YOUR CONSTRUCTION OVERVIEW</span>
          <h1>Good morning, Admin 👋</h1>
          <p>
            Here's what's happening with your construction projects.
          </p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          New Project
        </button>
      </section>

      <section className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={20} />
                </div>
                <span className="stat-change">
                  <TrendingUp size={13} />
                  {stat.change}
                </span>
              </div>

              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
              <span className="stat-description">
                {stat.description}
              </span>
            </div>
          )
        })}
      </section>

      <section className="dashboard-grid">
        <div className="content-card project-card">
          <div className="section-heading">
            <div>
              <h3>Recent Projects</h3>
              <p>Overview of your latest projects</p>
            </div>

            <button className="text-button">
              View all <ArrowRight size={15} />
            </button>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <div className="project-row" key={project.name}>
                <div className="project-icon">
                  <Home size={20} />
                </div>

                <div className="project-details">
                  <strong>{project.name}</strong>
                  <span>{project.location}</span>
                </div>

                <div className="project-area">
                  <span>Built-up area</span>
                  <strong>{project.area}</strong>
                </div>

                <div className="project-budget">
                  <span>Budget</span>
                  <strong>{project.budget}</strong>
                </div>

                <span
                  className={`status ${
                    project.status.toLowerCase().replace(' ', '-')
                  }`}
                >
                  {project.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="content-card quick-card">
          <div className="section-heading">
            <div>
              <h3>Quick Actions</h3>
              <p>Get started quickly</p>
            </div>
          </div>

          <button className="quick-action">
            <div className="quick-icon">
              <IndianRupee size={20} />
            </div>
            <div>
              <strong>Estimate Construction Cost</strong>
              <span>Calculate your project budget</span>
            </div>
            <ArrowUpRight size={17} />
          </button>

          <button className="quick-action">
            <div className="quick-icon">
              <Home size={20} />
            </div>
            <div>
              <strong>Analyse Floor Plan</strong>
              <span>Upload your floor-plan image</span>
            </div>
            <ArrowUpRight size={17} />
          </button>

          <button className="quick-action">
            <div className="quick-icon">
              <TrendingUp size={20} />
            </div>
            <div>
              <strong>View Cost Reports</strong>
              <span>Explore your project expenses</span>
            </div>
            <ArrowUpRight size={17} />
          </button>
        </div>
      </section>

      <p className="demo-note">
        * Dashboard currently displays sample demonstration data.
        Actual estimates will be connected after backend integration.
      </p>
    </div>
  )
}