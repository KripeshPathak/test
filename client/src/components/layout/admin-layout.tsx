import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Newspaper, 
  Settings, 
  LogOut, 
  Menu,
  Eye 
} from "lucide-react";
import nvchLogo from "@/assets/nvch-logo.jpg";

interface AdminLayoutProps {
  children: React.ReactNode;
  currentSection: string;
  title: string;
  description: string;
}

export default function AdminLayout({ children, currentSection, title, description }: AdminLayoutProps) {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
    { id: 'teams', label: 'Teams & Roster', icon: Users, path: '/admin/teams' },
    { id: 'schedule', label: 'Schedule', icon: Calendar, path: '/admin/schedule' },
    { id: 'news', label: 'News & Events', icon: Newspaper, path: '/admin/news' },
    { id: 'settings', label: 'Club Settings', icon: Settings, path: '/admin/settings' },
  ];

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      window.location.href = '/api/logout';
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-full w-64 bg-card border-r border-border z-40 transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg overflow-hidden">
              <img 
                src={nvchLogo} 
                alt="NVCH Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-lg font-bold text-card-foreground" data-testid="text-admin-panel">Admin Panel</h2>
              <p className="text-xs text-muted-foreground" data-testid="text-admin-club">NVCH</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentSection === item.id;
              
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setLocation(item.path);
                      setSidebarOpen(false);
                    }}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg w-full text-left transition-colors ${
                      isActive 
                        ? 'bg-primary text-primary-foreground' 
                        : 'text-card-foreground hover:bg-muted'
                    }`}
                    data-testid={`link-admin-${item.id}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        
        <div className="absolute bottom-4 left-4 right-4">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-card-foreground hover:bg-destructive hover:text-destructive-foreground"
            data-testid="button-admin-logout"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 min-h-screen">
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-card-foreground" data-testid="text-admin-title">{title}</h1>
              <p className="text-muted-foreground" data-testid="text-admin-description">{description}</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                data-testid="button-toggle-sidebar"
              >
                <Menu className="h-6 w-6" />
              </Button>
              <Button
                variant="outline"
                onClick={() => window.location.href = "/"}
                className="bg-secondary text-primary-foreground hover:bg-secondary/90 border-secondary"
                data-testid="button-view-public"
              >
                <Eye className="w-4 h-4 mr-2" />
                View Public Site
              </Button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {children}
        </div>
      </main>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
