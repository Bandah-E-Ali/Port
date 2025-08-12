import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { insertContactSchema, type InsertContact } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { Send, Upload, Check } from 'lucide-react';

export default function ContactForm() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();
  
  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact & { file?: File }) => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (key !== 'file' && value) {
          formData.append(key, value.toString());
        }
      });
      
      if (data.file) {
        formData.append('attachment', data.file);
      }
      
      const res = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) {
        throw new Error('Failed to send message');
      }
      
      return res.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Message sent successfully!",
        description: data.message,
        className: "glass-card border-green-500",
      });
      form.reset();
      setSelectedFile(null);
    },
    onError: () => {
      toast({
        title: "Failed to send message",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    contactMutation.mutate({ ...data, file: selectedFile || undefined });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 5MB limit
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select a file smaller than 5MB.",
          variant: "destructive",
        });
        return;
      }
      setSelectedFile(file);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <GlassCard className="p-8">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name" className="text-sm font-medium mb-2 block">
                Name
              </Label>
              <Input
                {...form.register('name')}
                id="name"
                placeholder="Your name"
                className="glass-card border-gray-700 focus:border-neon-cyan"
              />
              {form.formState.errors.name && (
                <p className="text-red-400 text-sm mt-1">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>
            
            <div>
              <Label htmlFor="email" className="text-sm font-medium mb-2 block">
                Email
              </Label>
              <Input
                {...form.register('email')}
                id="email"
                type="email"
                placeholder="your@email.com"
                className="glass-card border-gray-700 focus:border-neon-cyan"
              />
              {form.formState.errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>
          </div>
          
          <div>
            <Label htmlFor="subject" className="text-sm font-medium mb-2 block">
              Subject
            </Label>
            <Input
              {...form.register('subject')}
              id="subject"
              placeholder="What's this about?"
              className="glass-card border-gray-700 focus:border-neon-cyan"
            />
            {form.formState.errors.subject && (
              <p className="text-red-400 text-sm mt-1">
                {form.formState.errors.subject.message}
              </p>
            )}
          </div>
          
          <div>
            <Label htmlFor="message" className="text-sm font-medium mb-2 block">
              Message
            </Label>
            <Textarea
              {...form.register('message')}
              id="message"
              rows={6}
              placeholder="Tell me about your project..."
              className="glass-card border-gray-700 focus:border-neon-cyan resize-none"
            />
            {form.formState.errors.message && (
              <p className="text-red-400 text-sm mt-1">
                {form.formState.errors.message.message}
              </p>
            )}
          </div>
          
          <div>
            <Label htmlFor="file" className="text-sm font-medium mb-2 block">
              Attachment (optional)
            </Label>
            <div className="glass-card border border-gray-700 rounded-xl p-4 border-dashed hover:border-neon-cyan transition-colors">
              <input
                type="file"
                id="file"
                onChange={handleFileChange}
                className="hidden"
                accept="image/*,.pdf,.doc,.docx,.txt"
              />
              <label
                htmlFor="file"
                className="cursor-pointer flex items-center justify-center space-x-2"
              >
                {selectedFile ? (
                  <>
                    <Check className="text-neon-cyan" />
                    <span className="text-neon-cyan">{selectedFile.name}</span>
                  </>
                ) : (
                  <>
                    <Upload className="text-gray-400" />
                    <span className="text-gray-400">Drop files here or click to upload</span>
                  </>
                )}
              </label>
            </div>
          </div>
          
          <Button
            type="submit"
            disabled={contactMutation.isPending}
            className="w-full glass-card neon-border hover:bg-neon-cyan hover:text-space transition-all duration-300 transform hover:scale-105"
          >
            {contactMutation.isPending ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                Sending...
              </div>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </>
            )}
          </Button>
        </form>
      </GlassCard>
    </motion.div>
  );
}
