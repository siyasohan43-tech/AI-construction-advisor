import { Search, Bell, ChevronDown } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="breadcrumb">
        <span>Workspace</span>
        <span className="breadcrumb-separator">/</span>
        <strong>Dashboard</strong>
      </div>

      <div className="navbar-actions">
        <div className="search-box">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search projects..."
          />
          <kbd>⌘ K</kbd>
        </div>

        <button className="notification-button">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <div className="profile">
          <div className="avatar">BW</div>
          <div className="profile-info">
            <strong>Project Admin</strong>
            <span>Administrator</span>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  )
}