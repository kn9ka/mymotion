import { useNavigate } from 'react-router';

import { NotFound } from '@/pages/not-found';

import type { Route } from './+types/not-found';

export function loader() {
  throw new Response('Not Found', {
    status: 404,
    headers: {
      'X-Robots-Tag': 'noindex',
    },
  });
}

export function headers({ errorHeaders }: Route.HeadersArgs) {
  return errorHeaders ?? {};
}

function NotFoundPage() {
  const navigate = useNavigate();

  return <NotFound onBack={() => navigate(-1)} />;
}

export default NotFoundPage;

export function ErrorBoundary() {
  return <NotFoundPage />;
}
