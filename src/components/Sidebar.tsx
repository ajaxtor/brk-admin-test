import React from 'react';
import { 
  LayoutDashboard, 
  Building2, 
  FileText, 
  Users, 
  Receipt, 
  BarChart3, 
  UserCheck, 
  Settings,
  Home,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarProps {
  activeItem: string;
  onItemClick: (item: string) => void;
}

const navigationItems = [
  { 
    icon: LayoutDashboard, 
    label: 'Dashboard', 
    id: 'dashboard',
    gradient: 'from-blue-500 to-purple-600'
  }
];

const brokerToolsItems = [
  { 
    icon: Building2, 
    label: 'Organization', 
    id: 'organization',
    gradient: 'from-emerald-500 to-teal-600'
  },
  { 
    icon: Users, 
    label: 'Agent Management', 
    id: 'agent-management',
    gradient: 'from-indigo-500 to-blue-600'
  },
  { 
    icon: Receipt, 
    label: 'Commissions', 
    id: 'commissions',
    gradient: 'from-green-500 to-emerald-600'
  },
  { 
    icon: UserCheck, 
    label: 'Teams', 
    id: 'teams',
    gradient: 'from-purple-500 to-pink-600'
  },
  { 
    icon: Home, 
    label: 'Office Locations', 
    id: 'office-locations',
    gradient: 'from-orange-500 to-red-600'
  }
];

const marketplaceItems = [
  { 
    icon: FileText, 
    label: 'Service Providers', 
    id: 'service-providers',
    gradient: 'from-cyan-500 to-blue-600'
  },
  { 
    icon: BarChart3, 
    label: 'Revenue Reports', 
    id: 'revenue-reports',
    gradient: 'from-violet-500 to-purple-600'
  }
];

const settingsItems = [
  { 
    icon: Settings, 
    label: 'Branding', 
    id: 'branding',
    gradient: 'from-pink-500 to-rose-600'
  },
  { 
    icon: ChevronRight, 
    label: 'Integrations', 
    id: 'integrations',
    gradient: 'from-yellow-500 to-orange-600'
  },
  { 
    icon: Receipt, 
    label: 'Billing', 
    id: 'billing',
    gradient: 'from-gray-500 to-gray-600'
  }
];

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onItemClick }) => {
  const renderNavSection = (title: string, items: typeof navigationItems) => (
    <div className="space-y-2 mb-6">
      <p className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-4 px-3">
        {title}
      </p>
      <ul className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          
          return (
            <li key={item.id}>
              <button
                onClick={() => onItemClick(item.id)}
                className={cn(
                  "w-full group flex items-center gap-4 px-4 py-3.5 rounded-2xl text-left transition-all duration-300 relative overflow-hidden",
                  isActive 
                    ? "bg-gradient-to-r from-white/20 to-white/10 text-white shadow-lg shadow-white/10 border border-white/20" 
                    : "text-sidebar-foreground hover:bg-white/10 hover:text-white"
                )}
              >
                {/* Icon with gradient background */}
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
                  isActive 
                    ? `bg-gradient-to-r ${item.gradient} shadow-lg` 
                    : "bg-white/10 group-hover:bg-white/20"
                )}>
                  <Icon className="w-5 h-5 flex-shrink-0" />
                </div>
                
                {/* Label */}
                <span className="font-medium text-sm flex-1">{item.label}</span>
                
                {/* Active indicator */}
                {isActive && (
                  <ChevronRight className="w-4 h-4 opacity-60" />
                )}
                
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div className="w-72 h-screen bg-sidebar border-r border-sidebar-border flex flex-col relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-sidebar to-sidebar/90" />
      <div className="absolute inset-0" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`, opacity: '0.5'}} />
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Organization Header */}
        <div className="p-6 border-b border-sidebar-border/50">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-sidebar-foreground bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  ABC Realty Group
                </h2>
                <p className="text-xs text-sidebar-foreground/70 font-medium">Premium Broker Plan</p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl p-3 border border-white/10">
              <p className="text-sm font-semibold text-sidebar-foreground">42 Active Agents</p>
              <p className="text-xs text-sidebar-foreground/60">Across all locations</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 scrollbar-modern overflow-y-auto">
          {renderNavSection("NAVIGATION", navigationItems)}
          {renderNavSection("BROKER TOOLS", brokerToolsItems)}
          {renderNavSection("MARKETPLACE", marketplaceItems)}
          {renderNavSection("SETTINGS", settingsItems)}
        </nav>

        {/* Footer - Contact Support */}
        <div className="p-6 border-t border-sidebar-border/50">
          <Button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg">
            <UserCheck className="w-4 h-4 mr-2" />
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;