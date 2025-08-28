import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Search, Filter, MoreHorizontal, Copy, Edit, CheckCircle, Trash2, Play } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import svgPaths from '../imports/svg-sgv93e585u';

// TypeScript interfaces for better type safety
interface Project {
  id: number;
  name: string;
  description: string;
  status: 'draft' | 'active' | 'completed';
  lastViewed: string;
  dateCreated: string;
  sectionsCount: number;
  approvals: number;
  flags: number;
  formSetup?: any;
}

interface ProjectsManagementProps {
  projects?: Project[];
  onCreateNew: () => void;
  onOpenProject: (projectId: number) => void;
  onMarkActive?: (projectId: number) => void;
  onMarkComplete?: (projectId: number) => void;
  onDeleteProject?: (projectId: number) => void;
}

const statusVariants = {
  draft: 'bg-gray-100 text-gray-800',
  active: 'bg-green-100 text-green-800',
  completed: 'bg-blue-100 text-blue-800'
} as const;

export function ProjectsManagement({ 
  projects = [], 
  onCreateNew, 
  onOpenProject,
  onMarkActive,
  onMarkComplete,
  onDeleteProject
}: ProjectsManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('lastViewed');

  const getStatusBadge = (status: Project['status']) => (
    <Badge className={statusVariants[status]}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const filteredProjects = projects
    .filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'lastViewed') {
        return new Date(b.lastViewed).getTime() - new Date(a.lastViewed).getTime();
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'dateCreated') {
        return new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime();
      }
      return 0;
    });

  const handleCopyLink = (projectId: number) => {
    const link = `${window.location.origin}/feedback/${projectId}`;
    navigator.clipboard.writeText(link);
    // You could add a toast notification here
  };

  const handleDeleteProject = (projectId: number) => {
    if (onDeleteProject) {
      onDeleteProject(projectId);
    } else {
      console.log('Delete project:', projectId);
    }
  };

  const handleMarkComplete = (projectId: number) => {
    if (onMarkComplete) {
      onMarkComplete(projectId);
    } else {
      console.log('Mark complete:', projectId);
    }
  };

  const handleMarkActive = (projectId: number) => {
    if (onMarkActive) {
      onMarkActive(projectId);
    } else {
      console.log('Mark active:', projectId);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-200" role="banner">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-28 py-8 lg:py-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 lg:mb-8">
            {/* Logo */}
            <div className="h-5 w-28 sm:h-6 sm:w-[140px]" role="img" aria-label="Company logo">
              <svg 
                className="block size-full" 
                fill="none" 
                preserveAspectRatio="none" 
                viewBox="0 0 141 24"
                aria-hidden="true"
              >
                <g>
                  <path d={svgPaths.pd8c8b70} fill="currentColor" />
                  <path d={svgPaths.pda165f0} fill="currentColor" />
                  <path d={svgPaths.p26dd4a00} fill="currentColor" />
                  <path d={svgPaths.p4d89700} fill="currentColor" />
                  <path d={svgPaths.pf530a80} fill="currentColor" />
                  <path d={svgPaths.p306f7100} fill="currentColor" />
                  <path d={svgPaths.p1ab5f800} fill="currentColor" />
                  <path d={svgPaths.p174948b1} fill="currentColor" />
                  <path d={svgPaths.p213d4cf0} fill="currentColor" />
                  <path d={svgPaths.p2ed38e80} fill="currentColor" />
                  <path d={svgPaths.p3d2df80} fill="currentColor" />
                  <path d={svgPaths.pa628980} fill="currentColor" />
                </g>
              </svg>
            </div>
            
            {/* Create New Button */}
            <Button 
              onClick={onCreateNew}
              className="bg-[#4754fa] hover:bg-[#3642e8] text-white px-4 py-2 sm:px-6 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
            >
              Create new
            </Button>
          </div>

          {/* Page Title */}
          <div className="mb-6 lg:mb-8">
            <h1 className="text-xl sm:text-2xl font-medium tracking-tight leading-tight mb-2">
              Projects
            </h1>
            <p className="text-sm text-gray-600">
              Manage your feedback collection forms and review responses
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
              <Input
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-[#4754fa] focus:border-transparent"
                aria-label="Search projects by name or description"
              />
            </div>

            {/* Filters Group */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Status Filter */}
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[140px] bg-white border border-gray-300 focus:ring-2 focus:ring-[#4754fa]">
                  <Filter className="w-4 h-4 mr-2" aria-hidden="true" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>

              {/* Sort By */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[140px] bg-white border border-gray-300 focus:ring-2 focus:ring-[#4754fa]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lastViewed">Last Viewed</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="dateCreated">Date Created</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      {/* Projects Grid */}
      <main className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-28 py-8">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Search className="w-8 h-8" aria-hidden="true" />
              </div>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
            <p className="text-gray-600 mb-6">
              {searchQuery || statusFilter !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'Get started by creating your first feedback collection form'
              }
            </p>
            {(!searchQuery && statusFilter === 'all') && (
              <Button 
                onClick={onCreateNew}
                className="bg-[#4754fa] hover:bg-[#3642e8] text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
              >
                Create new project
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProjects.map((project) => (
              <article 
                key={project.id} 
                onClick={() => onOpenProject(project.id)}
                className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition-all duration-200 cursor-pointer focus-within:ring-2 focus-within:ring-[#4754fa] focus-within:ring-offset-2"
                tabIndex={0}
                role="button"
                aria-label={`Open project: ${project.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProject(project.id);
                  }
                }}
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 mb-2 truncate">
                      {project.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      {getStatusBadge(project.status)}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <span>Sections:</span>
                          <span>{project.sectionsCount}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>Approvals:</span>
                          <span className="text-green-600">{project.approvals}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>Flags:</span>
                          <span className="text-red-600">{project.flags}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>Last viewed:</span>
                          <span>{formatDate(project.lastViewed)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={(e) => e.stopPropagation()}
                          className="focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
                          aria-label={`More actions for ${project.name}`}
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleCopyLink(project.id)}>
                          <Copy className="w-4 h-4 mr-2" />
                          Copy link
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onOpenProject(project.id)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        {project.status !== 'completed' && (
                          <DropdownMenuItem onClick={() => handleMarkComplete(project.id)}>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Mark complete
                          </DropdownMenuItem>
                        )}
                        {project.status === 'completed' && (
                          <DropdownMenuItem onClick={() => handleMarkActive(project.id)}>
                            <Play className="w-4 h-4 mr-2" />
                            Mark as active
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem 
                          onClick={() => handleDeleteProject(project.id)}
                          className="text-red-600 focus:text-red-600"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}