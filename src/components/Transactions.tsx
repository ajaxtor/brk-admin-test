import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  FileText, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Download,
  Upload,
  Eye,
  Plus
} from 'lucide-react';

interface Transaction {
  id: string;
  address: string;
  type: 'Purchase' | 'Sale';
  status: 'In Progress' | 'Pending' | 'Completed';
  startDate: string;
  stage: number;
  totalStages: number;
}

interface ActionItem {
  id: string;
  title: string;
  dueDate: string;
  daysRemaining: number;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

interface Document {
  id: string;
  name: string;
  status: 'Signed' | 'Received' | 'Pending';
  date: string;
  action: 'View' | 'Upload';
}

const Transactions: React.FC = () => {
  const [selectedTransaction, setSelectedTransaction] = useState<string>('456-maple');

  const transactions: Transaction[] = [
    {
      id: '456-maple',
      address: '456 Maple Avenue',
      type: 'Purchase',
      status: 'In Progress',
      startDate: 'May 10, 2025',
      stage: 3,
      totalStages: 6
    },
    {
      id: '789-oak',
      address: '789 Oak Street',
      type: 'Sale',
      status: 'Pending',
      startDate: 'April 22, 2025',
      stage: 2,
      totalStages: 6
    },
    {
      id: '123-pine',
      address: '123 Pine Lane',
      type: 'Purchase',
      status: 'Completed',
      startDate: 'March 15, 2025',
      stage: 6,
      totalStages: 6
    }
  ];

  const actionItems: ActionItem[] = [
    {
      id: '1',
      title: 'Submit Inspection Response',
      dueDate: 'May 20, 2025',
      daysRemaining: 3,
      priority: 'high',
      completed: false
    },
    {
      id: '2',
      title: 'Provide Lender Documentation',
      dueDate: 'May 22, 2025',
      daysRemaining: 5,
      priority: 'medium',
      completed: false
    },
    {
      id: '3',
      title: 'Submit Earnest Money Deposit',
      dueDate: 'May 14, 2025',
      daysRemaining: -6,
      priority: 'low',
      completed: true
    }
  ];

  const documents: Document[] = [
    {
      id: '1',
      name: 'Purchase Agreement',
      status: 'Signed',
      date: 'May 12, 2025',
      action: 'View'
    },
    {
      id: '2',
      name: 'Inspection Report',
      status: 'Received',
      date: 'May 15, 2025',
      action: 'View'
    },
    {
      id: '3',
      name: 'Loan Application',
      status: 'Pending',
      date: '-',
      action: 'Upload'
    }
  ];

  const transactionStages = [
    { id: 1, name: 'Offer', date: 'May 10' },
    { id: 2, name: 'Acceptance', date: 'May 12' },
    { id: 3, name: 'Inspection', date: 'May 15' },
    { id: 4, name: 'Financing', date: 'May 25' },
    { id: 5, name: 'Appraisal', date: 'May 30' },
    { id: 6, name: 'Closing', date: 'June 15' }
  ];

  const teamMembers = [
    { role: 'Buyer', initials: 'JD', color: 'bg-green-500' },
    { role: 'Seller', initials: 'AS', color: 'bg-red-500' },
    { role: 'Agent', initials: 'MB', color: 'bg-blue-500' },
    { role: 'Title', initials: 'TT', color: 'bg-yellow-500' },
    { role: 'Lender', initials: 'ML', color: 'bg-purple-500' },
    { role: 'Assistant', initials: 'AI', color: 'bg-gray-500' }
  ];

  const currentTransaction = transactions.find(t => t.id === selectedTransaction);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Completed': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-50 border-red-200';
      case 'medium': return 'bg-orange-50 border-orange-200';
      case 'low': return 'bg-blue-50 border-blue-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  const getDocumentStatusColor = (status: string) => {
    switch (status) {
      case 'Signed': return 'bg-green-100 text-green-800';
      case 'Received': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-8 bg-gradient-to-br from-background via-muted/30 to-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gradient">My Transactions</h1>
          <p className="text-muted-foreground text-lg font-medium">Track and manage your real estate transactions</p>
        </div>
        <Button className="btn-gradient shadow-colored">
          <Plus className="w-4 h-4 mr-2" />
          New Transaction
        </Button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Transaction List Sidebar */}
        <div className="col-span-3 space-y-4">
          <Card className="card-modern shadow-elegant">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-colored">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Active Transactions</h3>
                  <p className="text-muted-foreground text-sm font-medium">Your current deals</p>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  onClick={() => setSelectedTransaction(transaction.id)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-soft ${
                    selectedTransaction === transaction.id 
                      ? 'border-primary bg-primary/5 shadow-soft' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-foreground text-sm leading-tight">
                      {transaction.address}
                    </h3>
                    <Badge variant="outline" className={`ml-2 text-xs ${getStatusColor(transaction.status)}`}>
                      {transaction.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <p className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {transaction.type}
                    </p>
                    <p className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Started: {transaction.startDate}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Filter Section */}
          <Card className="shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Filter By</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Status</p>
                <div className="space-y-1">
                  <label className="flex items-center space-x-2 text-xs">
                    <input type="checkbox" className="rounded border-border" defaultChecked />
                    <span>Active</span>
                  </label>
                  <label className="flex items-center space-x-2 text-xs">
                    <input type="checkbox" className="rounded border-border" />
                    <span>Completed</span>
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Type</p>
                <div className="space-y-1">
                  <label className="flex items-center space-x-2 text-xs">
                    <input type="checkbox" className="rounded border-border" defaultChecked />
                    <span>Purchase</span>
                  </label>
                  <label className="flex items-center space-x-2 text-xs">
                    <input type="checkbox" className="rounded border-border" defaultChecked />
                    <span>Sale</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="col-span-9 space-y-6">
          {currentTransaction && (
            <>
              {/* Transaction Header */}
              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-foreground">{currentTransaction.address}</h2>
                        <p className="text-muted-foreground">
                          {currentTransaction.type} Transaction • Offer Accepted on {currentTransaction.startDate}
                        </p>
                      </div>
                    </div>
                    
                    {/* Team Members */}
                    <div className="flex items-center gap-4">
                      {teamMembers.map((member, index) => (
                        <div key={index} className="text-center">
                          <Avatar className={`w-8 h-8 ${member.color} text-white`}>
                            <AvatarFallback className="text-white text-xs font-semibold">
                              {member.initials}
                            </AvatarFallback>
                          </Avatar>
                          <p className="text-xs text-muted-foreground mt-1">{member.role}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Transaction Progress */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    Transaction Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    {transactionStages.map((stage, index) => (
                      <div key={stage.id} className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                          stage.id <= currentTransaction.stage 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {stage.id}
                        </div>
                        <p className="text-xs font-medium mt-2 text-center">{stage.name}</p>
                        <p className="text-xs text-muted-foreground">{stage.date}</p>
                        {index < transactionStages.length - 1 && (
                          <div className={`h-0.5 w-20 mt-5 -mb-5 ${
                            stage.id < currentTransaction.stage ? 'bg-primary' : 'bg-muted'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Action Items */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-primary" />
                    Action Items
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {actionItems.map((item) => (
                    <div 
                      key={item.id}
                      className={`p-4 rounded-lg border ${getPriorityColor(item.priority)} ${
                        item.completed ? 'opacity-60' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            {item.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                            ) : (
                              <Clock className="w-4 h-4 text-orange-600" />
                            )}
                            <h3 className={`font-medium ${item.completed ? 'line-through' : ''}`}>
                              {item.title}
                            </h3>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Due: {item.dueDate} 
                            {!item.completed && (
                              <span className={`ml-2 ${item.daysRemaining < 0 ? 'text-red-600' : ''}`}>
                                ({item.daysRemaining < 0 ? `${Math.abs(item.daysRemaining)} days overdue` : `${item.daysRemaining} days remaining`})
                              </span>
                            )}
                            {item.completed && (
                              <span className="ml-2 text-green-600">
                                Completed: May 14, 2025
                              </span>
                            )}
                          </p>
                        </div>
                        {!item.completed && (
                          <Button size="sm" variant="outline">
                            Take Action
                          </Button>
                        )}
                        {item.completed && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            ✓ Completed
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Transaction Documents */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Transaction Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Document</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {documents.map((doc) => (
                        <TableRow key={doc.id}>
                          <TableCell className="font-medium">{doc.name}</TableCell>
                          <TableCell>
                            <Badge className={`${getDocumentStatusColor(doc.status)}`}>
                              {doc.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{doc.date}</TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline">
                              {doc.action === 'View' ? (
                                <>
                                  <Eye className="w-4 h-4 mr-1" />
                                  View
                                </>
                              ) : (
                                <>
                                  <Upload className="w-4 h-4 mr-1" />
                                  Upload
                                </>
                              )}
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Transaction Assistant */}
              <Card className="shadow-soft border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-primary rounded-lg">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-purple-500 text-white text-sm font-semibold">
                            TA
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Transaction Assistant</h3>
                        <p className="text-sm text-muted-foreground">AI-powered guidance for your transaction</p>
                      </div>
                    </div>
                    <Button className="bg-gradient-primary text-white">
                      Get Assistance
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;