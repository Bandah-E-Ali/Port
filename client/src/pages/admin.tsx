import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import LoginForm from '@/components/admin/login-form';
import Dashboard from '@/components/admin/dashboard';

export default function Admin() {
  const { admin, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-space flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-neon-cyan"></div>
      </div>
    );
  }

  if (!admin) {
    return <LoginForm />;
  }

  return <Dashboard />;
}
