import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Share } from 'lucide-react';
import type { Project } from '@shared/schema';

export default function ProjectsGrid() {
  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
    queryFn: async () => {
      const res = await fetch('/api/projects?featured=true');
      if (!res.ok) throw new Error('Failed to fetch projects');
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass-card rounded-2xl p-6 animate-pulse">
            <div className="h-48 bg-gray-700 rounded-xl mb-4"></div>
            <div className="h-6 bg-gray-700 rounded mb-2"></div>
            <div className="h-16 bg-gray-700 rounded mb-4"></div>
            <div className="flex gap-2 mb-4">
              <div className="h-6 w-16 bg-gray-700 rounded"></div>
              <div className="h-6 w-20 bg-gray-700 rounded"></div>
            </div>
            <div className="h-10 bg-gray-700 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects?.map((project, index) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="project-card"
        >
          <GlassCard className="overflow-hidden transition-all duration-300 hover:border-neon-cyan group">
            {project.imageUrl && (
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            )}
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-display font-semibold text-neon-cyan">
                  {project.title}
                </h3>
                {project.featured && (
                  <Badge className="glass-card border-neon-cyan text-neon-cyan">
                    Featured
                  </Badge>
                )}
              </div>
              
              <p className="text-gray-400 mb-4 line-clamp-3">
                {project.description}
              </p>
              
              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="glass-card border-gray-700 text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
              
              <div className="flex gap-3">
                {project.repoUrl && (
                  <Button
                    asChild
                    className="flex-1 glass-card neon-border hover:bg-neon-cyan hover:text-space"
                  >
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      View Repo
                    </a>
                  </Button>
                )}
                
                {project.liveUrl && (
                  <Button
                    asChild
                    className="flex-1 glass-card neon-border hover:bg-neon-cyan hover:text-space"
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Open Site
                    </a>
                  </Button>
                )}
                
                <Button
                  variant="outline"
                  size="icon"
                  className="glass-card border-gray-700 hover:border-neon-magenta"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: project.title,
                        text: project.description || '',
                        url: project.liveUrl || project.repoUrl || '',
                      });
                    }
                  }}
                >
                  <Share className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}
