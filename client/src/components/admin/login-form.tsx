import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { loginSchema, type LoginData } from '@shared/schema';
import { Shield, LogIn } from 'lucide-react';

export default function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();
  
  const form = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginData) => {
    setIsLoading(true);
    try {
      await login(data.email, data.password);
      toast({
        title: "Welcome back!",
        description: "Successfully logged in to admin dashboard.",
        className: "glass-card border-green-500",
      });
    } catch (error) {
      toast({
        title: "Login failed",
        description: "Invalid email or password.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-space flex items-center justify-center px-6">
      <div className="floating-shapes"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        <GlassCard className="p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-space" />
            </div>
            <h1 className="text-2xl font-display font-bold text-glow mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-400">
              Sign in to manage projects and messages
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Label htmlFor="email" className="text-sm font-medium mb-2 block">
                Email
              </Label>
              <Input
                {...form.register('email')}
                id="email"
                type="email"
                placeholder="admin@bandaheali.com"
                className="glass-card border-gray-700 focus:border-neon-cyan"
              />
              {form.formState.errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>
            
            <div>
              <Label htmlFor="password" className="text-sm font-medium mb-2 block">
                Password
              </Label>
              <Input
                {...form.register('password')}
                id="password"
                type="password"
                placeholder="Enter your password"
                className="glass-card border-gray-700 focus:border-neon-cyan"
              />
              {form.formState.errors.password && (
                <p className="text-red-400 text-sm mt-1">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>
            
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full glass-card neon-border hover:bg-neon-cyan hover:text-space transition-all duration-300"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                  Signing in...
                </div>
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <a
              href="/"
              className="text-gray-400 hover:text-neon-cyan transition-colors text-sm"
            >
              ← Back to Portfolio
            </a>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
