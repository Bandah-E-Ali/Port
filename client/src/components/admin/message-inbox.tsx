import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';
import type { Contact } from '@shared/schema';
import { Mail, MailOpen, ExternalLink, Calendar } from 'lucide-react';

export default function MessageInbox() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: contacts, isLoading } = useQuery<Contact[]>({
    queryKey: ['/api/admin/contacts'],
    queryFn: async () => {
      const res = await fetch('/api/admin/contacts', { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to fetch contacts');
      return res.json();
    },
  });

  const markReadMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/contacts/${id}/read`, {
        method: 'PATCH',
        credentials: 'include',
      });
      
      if (!res.ok) throw new Error('Failed to mark as read');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/contacts'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/stats'] });
      toast({
        title: "Message marked as read",
        className: "glass-card border-green-500",
      });
    },
    onError: () => {
      toast({
        title: "Failed to mark message as read",
        variant: "destructive",
      });
    },
  });

  const handleMarkRead = (id: string) => {
    markReadMutation.mutate(id);
  };

  const handleReply = (contact: Contact) => {
    const subject = `Re: ${contact.subject}`;
    const body = `Hello ${contact.name},\n\nThank you for your message regarding "${contact.subject}".\n\n`;
    const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, '_blank');
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h1 className="text-3xl font-display font-bold text-glow mb-8">Message Inbox</h1>
        {[1, 2, 3].map((i) => (
          <GlassCard key={i} className="p-6 animate-pulse">
            <div className="h-6 bg-gray-700 rounded mb-4"></div>
            <div className="h-4 bg-gray-700 rounded mb-2"></div>
            <div className="h-16 bg-gray-700 rounded"></div>
          </GlassCard>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold text-glow">Message Inbox</h1>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-400">
            {contacts?.filter(c => !c.read).length || 0} unread
          </span>
          <Badge className="glass-card border-neon-magenta text-neon-magenta">
            {contacts?.length || 0} total
          </Badge>
        </div>
      </div>

      {contacts?.length === 0 ? (
        <GlassCard className="p-12 text-center">
          <Mail className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-400">No messages yet</p>
        </GlassCard>
      ) : (
        <div className="space-y-4">
          {contacts?.map((contact, index) => (
            <motion.div
              key={contact.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className={`p-6 transition-colors ${
                contact.read 
                  ? 'hover:border-gray-600' 
                  : 'border-neon-magenta border-opacity-50 hover:border-neon-magenta'
              }`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-lg">{contact.name}</h3>
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-neon-cyan hover:text-white transition-colors text-sm"
                      >
                        {contact.email}
                      </a>
                      {!contact.read && (
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-neon-magenta rounded-full animate-pulse"></div>
                          <span className="text-xs text-neon-magenta font-medium">New</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-3 text-sm text-gray-400 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {formatDistanceToNow(new Date(contact.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                      
                      {contact.telegramSent && (
                        <Badge variant="outline" className="text-xs glass-card border-green-500 text-green-400">
                          Telegram ✓
                        </Badge>
                      )}
                      
                      {contact.attachmentUrl && (
                        <Badge variant="outline" className="text-xs glass-card border-blue-500 text-blue-400">
                          📎 Attachment
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {contact.read ? (
                      <MailOpen className="h-5 w-5 text-gray-400" />
                    ) : (
                      <Mail className="h-5 w-5 text-neon-magenta" />
                    )}
                  </div>
                </div>
                
                <div className="mb-4">
                  <p className="font-medium text-white mb-2">
                    <strong>Subject:</strong> {contact.subject}
                  </p>
                  <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {contact.message}
                  </p>
                </div>
                
                {contact.attachmentUrl && (
                  <div className="mb-4">
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="glass-card border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white"
                    >
                      <a href={contact.attachmentUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Attachment
                      </a>
                    </Button>
                  </div>
                )}
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                  <div className="flex space-x-3">
                    <Button
                      onClick={() => handleReply(contact)}
                      size="sm"
                      className="glass-card neon-border hover:bg-neon-cyan hover:text-space"
                    >
                      Reply
                    </Button>
                    
                    {!contact.read && (
                      <Button
                        onClick={() => handleMarkRead(contact.id)}
                        size="sm"
                        variant="outline"
                        className="glass-card border-gray-700 hover:border-neon-magenta hover:text-neon-magenta"
                      >
                        Mark as Read
                      </Button>
                    )}
                  </div>
                  
                  <div className="text-xs text-gray-500">
                    ID: {contact.id.slice(0, 8)}...
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
