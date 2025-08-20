import React from 'react';
import { Bell, User, Search, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Header: React.FC = () => {
  const navigationTabs = [
    { label: 'Dashboard', active: true },
    { label: 'Listings', active: false },
    { label: 'Agents', active: false },
    { label: 'Transactions', active: false },
    { label: 'Marketplace', active: false },
    { label: 'Analytics', active: false }
  ];

  return (
    <header className="bg-slate-600 text-white">
      {/* Top Header */}
      <div className="h-16 border-b border-slate-500/50 flex items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">AAREP</h1>
            <span className="text-slate-300">|</span>
            <span className="text-slate-300 font-medium">ABC Realty</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <Input 
              placeholder="Search..." 
              className="pl-10 w-80 bg-slate-700/50 border-slate-500 text-white placeholder:text-slate-400 focus:border-slate-400"
            />
          </div>
          
          {/* User Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 text-white hover:bg-slate-700">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-blue-500 text-white">
                    JD
                  </AvatarFallback>
                </Avatar>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Sign Out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="h-12 bg-slate-700/50 border-b border-slate-500/30 px-6">
        <div className="flex items-center h-full gap-1">
          {navigationTabs.map((tab, index) => (
            <Button
              key={index}
              variant="ghost"
              className={`h-full rounded-none px-6 transition-all ${
                tab.active 
                  ? 'bg-blue-600 text-white border-b-2 border-blue-400' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-600/50'
              }`}
            >
              {tab.label}
            </Button>
          ))}
        </div>
      </div>

      {/* AI Assistant Badge */}
      <div className="absolute top-4 right-72">
        <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
          <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
            AI
          </div>
          <div>
            <div className="font-semibold text-sm">Broker Assistant</div>
            <div className="text-xs">6 insights available</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;