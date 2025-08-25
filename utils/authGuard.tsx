import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const withAuth = (WrappedComponent: React.ComponentType) => {
  return (props: any) => {
    const router = useRouter();

    useEffect(() => {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/auth/login'); // Redirige si non authentifié
      }
    }, [router]);

    return <WrappedComponent {...props} />;
  };
};

export default withAuth;
