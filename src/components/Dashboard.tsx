import React from 'react';
import { 
  FileText, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  Search, 
  Calendar, 
  Eye,
  Star,
  Users,
  Plus,
  ArrowRight,
  BarChart3,
  Home,
  Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import StatCard from './StatCard';

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-8 bg-gradient-to-br from-background via-muted/30 to-background min-h-screen">
      {/* Welcome Hero Section */}
      <div className="relative overflow-hidden bg-gradient-hero rounded-3xl p-8 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-glass" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-white mb-2">
              Good morning, Sarah! 👋
            </h1>
            <p className="text-white/90 text-lg font-medium">
              You have 12 active listings and 3 pending transactions today.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <Button className="bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30 transition-all shadow-lg">
                <Plus className="w-4 h-4 mr-2" />
                New Listing
              </Button>
              <Button variant="ghost" className="text-white hover:bg-white/20 transition-all">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Analytics
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Home className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <Card className="card-modern shadow-elegant">
        <CardContent className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Quick Actions</h2>
              <p className="text-muted-foreground text-lg">Get started with common tasks</p>
            </div>
            <div className="w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-colored">
              <Activity className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="btn-gradient h-auto p-6 flex-col gap-3 group">
              <Search className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <div className="text-center">
                <div className="font-semibold text-lg">Search Properties</div>
                <div className="text-sm opacity-90">Find your next opportunity</div>
              </div>
            </Button>
            <Button variant="outline" className="btn-modern h-auto p-6 flex-col gap-3 group">
              <Calendar className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <div className="text-center">
                <div className="font-semibold text-lg">Schedule Tour</div>
                <div className="text-sm opacity-70">Book property viewings</div>
              </div>
            </Button>
            <Button variant="outline" className="btn-modern h-auto p-6 flex-col gap-3 group">
              <Eye className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <div className="text-center">
                <div className="font-semibold text-lg">View Saved</div>
                <div className="text-sm opacity-70">Browse saved properties</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Listings"
          value="24"
          subtitle="3 new this week"
          icon={Home}
          trend={{ value: "+12.5%", isPositive: true }}
          variant="modern"
        />
        <StatCard
          title="Total Revenue"
          value="$847K"
          subtitle="This quarter"
          icon={DollarSign}
          trend={{ value: "+23.1%", isPositive: true }}
          variant="modern"
        />
        <StatCard
          title="Pending Deals"
          value="8"
          subtitle="Worth $2.4M"
          icon={Clock}
          trend={{ value: "+5", isPositive: true }}
          variant="modern"
        />
        <StatCard
          title="Client Satisfaction"
          value="98%"
          subtitle="Based on reviews"
          icon={Star}
          trend={{ value: "+2.1%", isPositive: true }}
          variant="modern"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="card-modern shadow-elegant">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-colored">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Recent Activity</h3>
                <p className="text-muted-foreground font-medium">Your latest interactions</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { text: "New listing: 456 Oak Street added", time: "2 minutes ago", type: "listing", icon: Home },
              { text: "Client Sarah Johnson scheduled tour", time: "15 minutes ago", type: "tour", icon: Calendar },
              { text: "Contract signed for Pine Avenue", time: "1 hour ago", type: "contract", icon: FileText },
              { text: "Market report updated for downtown", time: "3 hours ago", type: "report", icon: TrendingUp }
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-muted/40 hover:bg-muted/60 transition-colors group">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <activity.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{activity.text}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Priority Tasks */}
        <Card className="card-modern shadow-elegant">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-warning rounded-2xl flex items-center justify-center shadow-colored">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Priority Tasks</h3>
                <p className="text-muted-foreground font-medium">Important items requiring attention</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { 
                title: "Review listing photos for Maple St", 
                subtitle: "Due today",
                priority: "high",
                badge: "Urgent"
              },
              { 
                title: "Prepare market analysis report", 
                subtitle: "Due tomorrow",
                priority: "medium",
                badge: "Medium"
              },
              { 
                title: "Follow up with mortgage lender", 
                subtitle: "Due in 2 days",
                priority: "low",
                badge: "Low"
              }
            ].map((task, index) => (
              <div key={index} className="flex items-start justify-between p-4 rounded-xl bg-muted/40 hover:bg-muted/60 transition-colors group">
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{task.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{task.subtitle}</p>
                </div>
                <Badge 
                  variant="secondary" 
                  className={`ml-3 ${
                    task.priority === 'high' ? 'status-error' : 
                    task.priority === 'medium' ? 'status-warning' : 
                    'status-info'
                  }`}
                >
                  {task.badge}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;