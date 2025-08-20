import React, { useState } from 'react';
import { Plus, MoreHorizontal, Users, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const mockOrganizations = [
  {
    id: 1,
    name: 'Premium Realty Group',
    address: ', New York, NY 10001, USA',
    contact: '+1234567890',
    email: 'info@premiumrealty.co...',
    members: 5
  },
  {
    id: 2,
    name: 'test',
    address: ', kolkata, wb 789654, India',
    contact: '+918662204210',
    email: 'akash@yopmail.com',
    members: 2
  },
  {
    id: 3,
    name: 'test123',
    address: ', test, test test, test',
    contact: '+91693258740',
    email: 'akash@yopmail.com',
    members: 1
  }
];

const Organizations: React.FC = () => {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  return (
    <div className="p-6 space-y-8 bg-gradient-to-br from-background via-muted/30 to-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gradient">Organization Management</h1>
          <p className="text-muted-foreground text-lg font-medium">Manage your organization and team members</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="btn-gradient shadow-colored">
              <Plus className="w-4 h-4 mr-2" />
              Create Organization
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] shadow-2xl">
            <DialogHeader className="space-y-3">
              <DialogTitle className="text-2xl font-bold text-gradient">Create Organization</DialogTitle>
              <p className="text-muted-foreground text-lg">Fill in the details to create your organization</p>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="org-name">Organization Name *</Label>
                <Input id="org-name" placeholder="Enter organization name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="org-type">Organization Type *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select organization type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="realty">Real Estate</SelectItem>
                    <SelectItem value="property">Property Management</SelectItem>
                    <SelectItem value="investment">Investment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="license">License Number *</Label>
                <Input id="license" placeholder="Enter license number" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="tax-id">Tax ID *</Label>
                <Input id="tax-id" placeholder="Enter tax identification" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone *</Label>
                <Input id="phone" placeholder="Enter phone number" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" placeholder="Enter email address" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Enter organization description" />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button 
                variant="outline" 
                onClick={() => setIsCreateDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                className="bg-gradient-primary hover:opacity-90"
                onClick={() => setIsCreateDialogOpen(false)}
              >
                Create Organization
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Organizations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockOrganizations.map((org) => (
          <Card key={org.id} className="card-modern group hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-colored group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="shadow-elegant">
                    <DropdownMenuItem className="focus:bg-primary/10">
                      Edit Organization
                    </DropdownMenuItem>
                    <DropdownMenuItem className="focus:bg-primary/10">
                      <Users className="w-4 h-4 mr-2" />
                      View Members
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10">
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {org.name}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {org.address}
                </p>
              </div>
              
              <div className="space-y-3 pt-3 border-t border-border/50">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{org.contact}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium truncate">{org.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">
                    {org.members} {org.members === 1 ? 'Member' : 'Members'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Organizations;