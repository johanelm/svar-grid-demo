
import type { LayoutLoad } from './$types';

export const ssr = false;

export const load: LayoutLoad = async () => {
  return {
    user: {
      id: 42,
      name: 'Johan Elmqvist',
      role: 'Admin'
    }
  };
};
