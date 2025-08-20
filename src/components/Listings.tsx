import React from 'react';
import { Plus, Search, MoreHorizontal, Filter, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import StatCard from './StatCard';
import { FileText, DollarSign, TrendingUp, Clock } from 'lucide-react';

const mockListings = [
  {
    id: 1,
    image: '/placeholder.svg',
    title: 'test',
    price: '$12',
    address: ', test, kolkata, wb 123455, india',
    type: 'LEASE',
    status: 'Draft'
  },
  {
    id: 2,
    image: '/placeholder.svg',
    title: 'Room',
    price: '$7,895',
    address: ', Kaliganj,Nadia, kaliganj, West Bengal 741130, India',
    type: 'RENT',
    status: 'Draft'
  },
  {
    id: 3,
    image: '/placeholder.svg',
    title: 'Mud House',
    price: '$7,845',
    address: ', Ecospace ( Entry gate), Newtown , Kolkata, West Bengal 700156, India',
    type: 'LEASE',
    status: 'Draft'
  }
];

const Listings: React.FC = () => {
  return (
    <div className="p-6 space-y-8 bg-gradient-to-br from-background via-muted/30 to-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gradient">Property Listings</h1>
          <p className="text-muted-foreground text-lg font-medium">Manage and track your property portfolio</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="btn-modern">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          <Button className="btn-gradient shadow-colored">
            <Plus className="w-4 h-4 mr-2" />
            Add New Listing
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Listings"
          value="24"
          subtitle="6 new this week"
          icon={FileText}
          trend={{ value: "+15.2%", isPositive: true }}
          variant="modern"
        />
        <StatCard
          title="Average Price"
          value="$485K"
          subtitle="Market average"
          icon={DollarSign}
          trend={{ value: "+8.4%", isPositive: true }}
          variant="modern"
        />
        <StatCard
          title="Sold This Month"
          value="12"
          subtitle="Properties closed"
          icon={TrendingUp}
          trend={{ value: "+33.3%", isPositive: true }}
          variant="modern"
        />
        <StatCard
          title="Days on Market"
          value="18"
          subtitle="Average time"
          icon={Clock}
          trend={{ value: "-2.1 days", isPositive: true }}
          variant="modern"
        />
      </div>

      {/* Enhanced Filters and Search */}
      <Card className="card-modern shadow-elegant">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search by address, price, or property type..." 
                className="pl-12 h-12 text-lg bg-muted/50 border-border/60 focus:border-primary/50 focus:bg-background transition-all"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Select defaultValue="all">
                <SelectTrigger className="w-[160px] h-12">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="sold">Sold</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all-types">
                <SelectTrigger className="w-[160px] h-12">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-types">All Types</SelectItem>
                  <SelectItem value="sale">For Sale</SelectItem>
                  <SelectItem value="rent">For Rent</SelectItem>
                  <SelectItem value="lease">For Lease</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="h-12 px-6">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockListings.map((listing) => (
          <Card key={listing.id} className="card-modern group hover:shadow-2xl transition-all duration-300">
            <div className="relative overflow-hidden rounded-t-2xl">
              <img 
                src={listing.image} 
                alt={listing.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 left-4">
                <Badge className={`${
                  listing.type === 'LEASE' ? 'status-info' : 'status-success'
                } shadow-lg`}>
                  {listing.type}
                </Badge>
              </div>
              <div className="absolute top-4 right-4">
                <Badge className="status-warning shadow-lg">
                  {listing.status}
                </Badge>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            <CardContent className="p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {listing.title}
                </h3>
                <p className="text-3xl font-bold text-gradient mb-3">
                  {listing.price}
                </p>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {listing.address}
                </p>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Eye className="w-4 h-4" />
                  <span>24 views</span>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="shadow-elegant">
                    <DropdownMenuItem className="focus:bg-primary/10">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem className="focus:bg-primary/10">
                      Edit Listing
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10">
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Listings;