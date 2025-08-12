import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertProjectSchema, type Project, type InsertProject } from '@shared/schema';
import { Plus, Edit, Trash2, ExternalLink, Github } from 'lucide-react';

export default function ProjectManager() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
    queryFn: async () => {
      const res = await fetch('/api/projects', { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to fetch projects');
      return res.json();
    },
  });

  const form = useForm<InsertProject>({
    resolver: zodResolver(insertProjectSchema),
    defaultValues: {
      title: '',
      description: '',
      imageUrl: '',
      repoUrl: '',
      liveUrl: '',
      tags: [],
      featured: false,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertProject & { file?: File }) => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (key !== 'file') {
          if (key === 'tags') {
            formData.append(key, JSON.stringify(value || []));
          } else if (key === 'featured') {
            formData.append(key, value?.toString() || 'false');
          } else if (value) {
            formData.append(key, value.toString());
          }
        }
      });
      
      if (data.file) {
        formData.append('image', data.file);
      }
      
      const res = await fetch('/api/admin/projects', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });
      
      if (!res.ok) throw new Error('Failed to create project');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/stats'] });
      toast({
        title: "Project created successfully!",
        className: "glass-card border-green-500",
      });
      setIsDialogOpen(false);
      form.reset();
      setSelectedFile(null);
    },
    onError: () => {
      toast({
        title: "Failed to create project",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: InsertProject & { file?: File } }) => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (key !== 'file') {
          if (key === 'tags') {
            formData.append(key, JSON.stringify(value || []));
          } else if (key === 'featured') {
            formData.append(key, value?.toString() || 'false');
          } else if (value) {
            formData.append(key, value.toString());
          }
        }
      });
      
      if (data.file) {
        formData.append('image', data.file);
      }
      
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'PUT',
        credentials: 'include',
        body: formData,
      });
      
      if (!res.ok) throw new Error('Failed to update project');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects'] });
      toast({
        title: "Project updated successfully!",
        className: "glass-card border-green-500",
      });
      setIsDialogOpen(false);
      setEditingProject(null);
      form.reset();
      setSelectedFile(null);
    },
    onError: () => {
      toast({
        title: "Failed to update project",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      
      if (!res.ok) throw new Error('Failed to delete project');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/stats'] });
      toast({
        title: "Project deleted successfully!",
        className: "glass-card border-green-500",
      });
    },
    onError: () => {
      toast({
        title: "Failed to delete project",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertProject) => {
    const projectData = {
      ...data,
      tags: data.tags || [],
      file: selectedFile || undefined,
    };

    if (editingProject) {
      updateMutation.mutate({ id: editingProject.id, data: projectData });
    } else {
      createMutation.mutate(projectData);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    form.reset({
      title: project.title,
      description: project.description || '',
      imageUrl: project.imageUrl || '',
      repoUrl: project.repoUrl || '',
      liveUrl: project.liveUrl || '',
      tags: project.tags || [],
      featured: project.featured || false,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold text-glow">Project Management</h1>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingProject(null);
                form.reset();
                setSelectedFile(null);
              }}
              className="glass-card neon-border hover:bg-neon-cyan hover:text-space"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Project
            </Button>
          </DialogTrigger>
          
          <DialogContent className="glass-card border-glass-border max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl font-display">
                {editingProject ? 'Edit Project' : 'Add New Project'}
              </DialogTitle>
            </DialogHeader>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    {...form.register('title')}
                    id="title"
                    className="glass-card border-gray-700 focus:border-neon-cyan"
                  />
                </div>
                
                <div>
                  <Label htmlFor="featured">Featured Project</Label>
                  <div className="flex items-center space-x-2 mt-2">
                    <Switch
                      checked={form.watch('featured')}
                      onCheckedChange={(checked) => form.setValue('featured', checked)}
                    />
                    <span className="text-sm text-gray-400">Show on homepage</span>
                  </div>
                </div>
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  {...form.register('description')}
                  id="description"
                  rows={3}
                  className="glass-card border-gray-700 focus:border-neon-cyan"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="repoUrl">Repository URL</Label>
                  <Input
                    {...form.register('repoUrl')}
                    id="repoUrl"
                    placeholder="https://github.com/..."
                    className="glass-card border-gray-700 focus:border-neon-cyan"
                  />
                </div>
                
                <div>
                  <Label htmlFor="liveUrl">Live URL</Label>
                  <Input
                    {...form.register('liveUrl')}
                    id="liveUrl"
                    placeholder="https://..."
                    className="glass-card border-gray-700 focus:border-neon-cyan"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  value={form.watch('tags')?.join(', ') || ''}
                  onChange={(e) => {
                    const tags = e.target.value.split(',').map(tag => tag.trim()).filter(Boolean);
                    form.setValue('tags', tags);
                  }}
                  placeholder="react, typescript, nodejs"
                  className="glass-card border-gray-700 focus:border-neon-cyan"
                />
              </div>
              
              <div>
                <Label htmlFor="image">Project Image</Label>
                <Input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*"
                  className="glass-card border-gray-700 focus:border-neon-cyan"
                />
                {selectedFile && (
                  <p className="text-sm text-neon-cyan mt-1">
                    Selected: {selectedFile.name}
                  </p>
                )}
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  className="glass-card border-gray-700"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="glass-card neon-border hover:bg-neon-cyan hover:text-space"
                >
                  {editingProject ? 'Update' : 'Create'} Project
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <GlassCard key={i} className="p-6 animate-pulse">
              <div className="h-6 bg-gray-700 rounded mb-4"></div>
              <div className="h-16 bg-gray-700 rounded mb-4"></div>
              <div className="flex gap-2 mb-4">
                <div className="h-6 w-16 bg-gray-700 rounded"></div>
                <div className="h-6 w-20 bg-gray-700 rounded"></div>
              </div>
              <div className="h-10 bg-gray-700 rounded"></div>
            </GlassCard>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {projects?.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              layout
            >
              <GlassCard className="p-6 hover:border-neon-cyan transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    {project.imageUrl && (
                      <div className="w-16 h-16 rounded-lg overflow-hidden">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-lg">{project.title}</h3>
                        {project.featured && (
                          <Badge className="glass-card border-neon-cyan text-neon-cyan">
                            Featured
                          </Badge>
                        )}
                      </div>
                      
                      <p className="text-gray-400 text-sm mb-2 line-clamp-2">
                        {project.description}
                      </p>
                      
                      {project.tags && project.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {project.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className="text-xs glass-card border-gray-700"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {project.repoUrl && (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="glass-card border-gray-700"
                      >
                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    
                    {project.liveUrl && (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="glass-card border-gray-700"
                      >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(project)}
                      className="glass-card border-gray-700 hover:border-neon-cyan hover:text-neon-cyan"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(project.id)}
                      className="glass-card border-gray-700 hover:border-red-500 hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
          
          {projects?.length === 0 && (
            <GlassCard className="p-12 text-center">
              <p className="text-gray-400 mb-4">No projects yet</p>
              <Button
                onClick={() => setIsDialogOpen(true)}
                className="glass-card neon-border hover:bg-neon-cyan hover:text-space"
              >
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Project
              </Button>
            </GlassCard>
          )}
        </div>
      )}
    </div>
  );
}
