import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import ProjectManager from './project-manager';
import MessageInbox from './message-inbox';
import { useQuery } from '@tanstack/react-query';
import { 
  LayoutDashboard, 
  FolderOpen, 
  Mail, 
  BarChart3, 
  Settings,
  LogOut,
  User
} from 'lucide-react';

type ActiveTab = 'dashboard' | 'projects' | 'messages' | 'analytics' | 'settings';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const { admin, logout } = useAuth();

  const { data: stats } = useQuery({
    queryKey: ['/api/admin/stats'],
    queryFn: async () => {
      const res = await fetch('/api/admin/stats', { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to fetch stats');
      return res.json();
    },
  });

  const handleLogout = async () => {
    await logout();
  };

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'projects', icon: FolderOpen, label: 'Projects' },
    { 
      id: 'messages', 
      icon: Mail, 
      label: 'Messages',
      badge: stats?.unreadContacts > 0 ? stats.unreadContacts : undefined
    },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-space text-white">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-screen max-h-screen">
        
        {/* Sidebar */}
        <div className="lg:col-span-1 glass-card rounded-2xl p-6 m-6 admin-sidebar">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-neon-cyan to-neon-magenta flex items-center justify-center">
              <User className="h-5 w-5 text-space" />
            </div>
            <div>
              <h3 className="font-semibold">{admin?.name || 'Bandaheali'}</h3>
              <p className="text-xs text-gray-400">Administrator</p>
            </div>
          </div>
          
          <nav className="space-y-2 mb-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as ActiveTab)}
                className={`flex items-center space-x-3 px-3 py-2 rounded-xl w-full transition-colors ${
                  activeTab === item.id
                    ? 'bg-neon-cyan bg-opacity-20 text-neon-cyan'
                    : 'hover:bg-gray-700'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="bg-neon-magenta text-space text-xs px-2 py-1 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full glass-card border-gray-700 hover:border-red-500 hover:text-red-500"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
        
        {/* Main Content */}
        <div className="lg:col-span-3 p-6 overflow-y-auto">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <h1 className="text-3xl font-display font-bold text-glow mb-8">
                  Dashboard Overview
                </h1>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <GlassCard className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Total Projects</p>
                        <p className="text-2xl font-bold text-neon-cyan">
                          {stats?.totalProjects || 0}
                        </p>
                      </div>
                      <FolderOpen className="h-8 w-8 text-neon-cyan" />
                    </div>
                  </GlassCard>
                  
                  <GlassCard className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">New Messages</p>
                        <p className="text-2xl font-bold text-neon-magenta">
                          {stats?.unreadContacts || 0}
                        </p>
                      </div>
                      <Mail className="h-8 w-8 text-neon-magenta" />
                    </div>
                  </GlassCard>
                  
                  <GlassCard className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Total Messages</p>
                        <p className="text-2xl font-bold">
                          {stats?.totalContacts || 0}
                        </p>
                      </div>
                      <BarChart3 className="h-8 w-8 text-gray-400" />
                    </div>
                  </GlassCard>
                </div>
                
                {/* Quick Actions */}
                <GlassCard className="p-6">
                  <h2 className="text-xl font-display font-semibold mb-4">Quick Actions</h2>
                  <div className="flex flex-wrap gap-4">
                    <Button
                      onClick={() => setActiveTab('projects')}
                      className="glass-card neon-border hover:bg-neon-cyan hover:text-space"
                    >
                      <FolderOpen className="mr-2 h-4 w-4" />
                      Manage Projects
                    </Button>
                    <Button
                      onClick={() => setActiveTab('messages')}
                      className="glass-card border-gray-700 hover:border-neon-magenta hover:text-neon-magenta"
                    >
                      <Mail className="mr-2 h-4 w-4" />
                      Check Messages
                    </Button>
                  </div>
                </GlassCard>
              </div>
            )}
            
            {activeTab === 'projects' && <ProjectManager />}
            {activeTab === 'messages' && <MessageInbox />}
            
            {activeTab === 'analytics' && (
              <div>
                <h1 className="text-3xl font-display font-bold text-glow mb-8">
                  Analytics
                </h1>
                <GlassCard className="p-8 text-center">
                  <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">Analytics dashboard coming soon...</p>
                </GlassCard>
              </div>
            )}
            
            {activeTab === 'settings' && (
              <div>
                <h1 className="text-3xl font-display font-bold text-glow mb-8">
                  Settings
                </h1>
                <GlassCard className="p-8 text-center">
                  <Settings className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">Settings panel coming soon...</p>
                </GlassCard>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
