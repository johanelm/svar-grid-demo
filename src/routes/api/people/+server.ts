
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async ({ url }) => {
  const page = Number(url.searchParams.get('page') ?? '1');
  const size = Number(url.searchParams.get('size') ?? '20');

  const total = 500;
  const data = Array.from({ length: size }, (_, i) => {
    const id = (page - 1) * size + i + 1;
    return {
      id,
      name: `User ${id}`,
      role: ['Dev', 'PM', 'QA'][id % 3],
      age: 20 + (id % 30)
    };
  });

  return new Response(JSON.stringify({ data, total }), {
    headers: { 'Content-Type': 'application/json' }
  });
};
