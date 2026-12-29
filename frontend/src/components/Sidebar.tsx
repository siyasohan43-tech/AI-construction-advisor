import {
  LayoutDashboard,
  Calculator,
  Layers,
  FileText,
  Bot,
  FolderKanban,
  Settings,
  HelpCircle,
  Building2,
} from 'lucide-react'

interface SidebarProps {
  activePage: string
  onNavigate: (page: string) => void
}

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Cost Estimator', icon: Calculator },
  { name: 'Floor Plan', icon: Layers },
  { name: 'Reports', icon: FileText },
  { name: 'AI Advisor', icon: Bot },
  { name: 'My Projects', icon: FolderKanban },
]

export default function Sidebar({
  activePage,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Building2 size={25} />
        </div>
        <div>
          <h2>BuildWise</h2>
          <span>CONSTRUCTION INTELLIGENCE</span>
        </div>
      </div>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        {navigation.map((item) => {
          const Icon = item.icon
          const active = activePage === item.name

          return (
            <button
              key={item.name}
              className={`nav-item ${active ? 'active' : ''}`}
              onClick={() => onNavigate(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          )
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-label">PREFERENCES</div>

        <button className="nav-item">
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <button className="nav-item">
          <HelpCircle size={19} />
          <span>Help & Support</span>
        </button>

        <div className="sidebar-footer">
          <div className="footer-icon">
            <Building2 size={19} />
          </div>
          <div>
            <strong>BuildWise</strong>
            <span>Kerala Edition · v1.0</span>
          </div>
        </div>
      </div>
    </aside>
  )
}