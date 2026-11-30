import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/services/supabase/client';
import { LoadingScreen } from '@/components/ui/LoadingScreen';

export function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        const onboarded = localStorage.getItem('herlife_onboarded') === 'true';
        navigate(onboarded ? '/app' : '/onboarding', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    });
  }, [navigate]);

  return <LoadingScreen />;
}
