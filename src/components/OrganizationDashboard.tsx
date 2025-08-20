import React from 'react';
import { 
  Building2, 
  Users, 
  TrendingUp, 
  DollarSign,
  Plus,
  ArrowRight,
  UserPlus,
  Users2,
  FileText,
  Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import StatCard from './StatCard';

const OrganizationDashboard: React.FC = () => {
  const teamPerformance = [
    {
      team: 'Luxury Team',
      agents: 8,
      listings: 42,
      closings: 14,
      volume: '$8.2M'
    },
    {
      team: 'First-Time Buyers',
      agents: 6,
      listings: 38,
      closings: 17,
      volume: '$5.4M'
    },
    {
      team: 'Commercial',
      agents: 5,
      listings: 12,
      closings: 4,
      volume: '$6.8M'
    },
    {
      team: 'Suburban Team',
      agents: 7,
      listings: 35,
      closings: 12,
      volume: '$4.9M'
    }
  ];

  const recentReferrals = [
    { service: 'Elite Home Staging', agent: 'J. Wilson', amount: '$250' },
    { service: 'Pro Inspections', agent: 'M. Thomas', amount: '$950' },
    { service: 'Legal Title Co.', agent: 'S. Johnson', amount: '$1,875' }
  ];

  return (
    <div className="p-6 space-y-8 bg-gradient-to-br from-background via-muted/30 to-background min-h-screen">
      {/* Welcome Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Organization Dashboard
          </h1>
          <p className="text-muted-foreground text-lg">
            Welcome back, John. Here's an overview of your organization.
          </p>
        </div>
      </div>

      {/* Performance Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Listings"
          value="127"
          subtitle="Across all teams"
          icon={Building2}
          trend={{ value: "+12%", isPositive: true }}
          variant="modern"
        />
        <StatCard
          title="Pending Transactions"
          value="34"
          subtitle="In progress"
          icon={FileText}
          trend={{ value: "+8%", isPositive: true }}
          variant="modern"
        />
        <StatCard
          title="Closed This Month"
          value="22"
          subtitle="Completed deals"
          icon={Target}
          trend={{ value: "+15%", isPositive: true }}
          variant="modern"
        />
        <StatCard
          title="Revenue MTD"
          value="$342K"
          subtitle="Month to date"
          icon={DollarSign}
          trend={{ value: "+22%", isPositive: true }}
          variant="modern"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Team Performance */}
        <div className="lg:col-span-2">
          <Card className="card-modern shadow-elegant">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-colored">
                    <Users2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Team Performance</h3>
                    <p className="text-muted-foreground text-sm font-medium">Current quarter metrics</p>
                  </div>
                </div>
                <Button variant="outline" className="btn-modern">
                  <ArrowRight className="w-4 h-4 mr-2" />
                  View All Teams
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-xl border border-border/50">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="font-semibold">Team</TableHead>
                      <TableHead className="font-semibold">Agents</TableHead>
                      <TableHead className="font-semibold">Listings</TableHead>
                      <TableHead className="font-semibold">Closings</TableHead>
                      <TableHead className="font-semibold">Volume</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teamPerformance.map((team, index) => (
                      <TableRow key={index} className="hover:bg-muted/20 transition-colors">
                        <TableCell className="font-medium text-foreground">{team.team}</TableCell>
                        <TableCell className="text-center">
                          <Badge variant="secondary" className="bg-primary/10 text-primary">
                            {team.agents}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center font-medium">{team.listings}</TableCell>
                        <TableCell className="text-center font-medium">{team.closings}</TableCell>
                        <TableCell className="font-bold text-primary">{team.volume}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Marketplace Activity */}
        <div className="space-y-6">
          <Card className="card-modern shadow-elegant bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-purple-900">Marketplace Activity</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-white/80 rounded-xl p-4 border border-purple-200/50">
                    <h4 className="font-bold text-2xl text-purple-900">Active Providers</h4>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-bold text-purple-700">24</span>
                      <span className="text-sm text-purple-600">across 8 categories</span>
                    </div>
                  </div>
                  <div className="bg-white/80 rounded-xl p-4 border border-purple-200/50">
                    <h4 className="font-semibold text-purple-900">Month Revenue:</h4>
                    <span className="text-2xl font-bold text-purple-700">$12,450</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-modern shadow-elegant">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Recent Referrals</h3>
                  <p className="text-muted-foreground text-xs">Latest transactions</p>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentReferrals.map((referral, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">{referral.service}</p>
                    <p className="text-xs text-muted-foreground">→ {referral.agent}</p>
                  </div>
                  <span className="font-bold text-primary">{referral.amount}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <Card className="card-modern shadow-elegant bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Plus className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-emerald-900">Quick Actions</h3>
              <p className="text-emerald-700 text-sm font-medium">Manage your organization efficiently</p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button className="h-auto p-6 flex-col gap-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg group">
              <UserPlus className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <div className="text-center">
                <div className="font-semibold">Add Agent</div>
                <div className="text-xs opacity-90">Invite new team member</div>
              </div>
            </Button>
            
            <Button className="h-auto p-6 flex-col gap-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-lg group">
              <Users2 className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <div className="text-center">
                <div className="font-semibold">Create Team</div>
                <div className="text-xs opacity-90">Form new sales team</div>
              </div>
            </Button>
            
            <Button className="h-auto p-6 flex-col gap-3 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white shadow-lg group">
              <FileText className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <div className="text-center">
                <div className="font-semibold">Run Commission Report</div>
                <div className="text-xs opacity-90">Generate earnings report</div>
              </div>
            </Button>
            
            <Button className="h-auto p-6 flex-col gap-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg group">
              <Building2 className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <div className="text-center">
                <div className="font-semibold">Add Service Provider</div>
                <div className="text-xs opacity-90">Expand marketplace</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrganizationDashboard;