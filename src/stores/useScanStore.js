import { create } from 'zustand';

const mockProjects = [
  {
    id: 'prj_1',
    name: 'Stripe Homepage',
    url: 'https://stripe.com',
    status: 'completed',
    scannedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    colorTokens: ['#635BFF', '#0A2540', '#00D4FF', '#F6F9FC', '#E6E6E6', '#424770'],
    typography: { heading: 'Inter', body: 'Inter' },
    score: 98,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prj_2',
    name: 'Linear App',
    url: 'https://linear.app',
    status: 'completed',
    scannedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    colorTokens: ['#5E6AD2', '#1C1C1E', '#FFFFFF', '#F4F5F8', '#E8ECEF', '#8A8F98'],
    typography: { heading: 'Inter', body: 'Inter' },
    score: 95,
    thumbnail: 'https://images.unsplash.com/photo-1618477247222-ac60c6470d14?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prj_3',
    name: 'Vercel Platform',
    url: 'https://vercel.com',
    status: 'completed',
    scannedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    colorTokens: ['#000000', '#FFFFFF', '#FF0080', '#7928CA', '#0070F3', '#50E3C2'],
    typography: { heading: 'Geist', body: 'Geist' },
    score: 97,
    thumbnail: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prj_4',
    name: 'Notion Workspace',
    url: 'https://notion.so',
    status: 'completed',
    scannedAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    colorTokens: ['#191919', '#FFFFFF', '#2ECC71', '#E74C3C', '#F39C12', '#9B59B6'],
    typography: { heading: 'Inter', body: 'Inter' },
    score: 91,
    thumbnail: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prj_5',
    name: 'Figma Design Tool',
    url: 'https://figma.com',
    status: 'completed',
    scannedAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
    colorTokens: ['#F24E1E', '#FF7262', '#1ABCFE', '#0ACF83', '#A259FF', '#2C2C2C'],
    typography: { heading: 'Inter', body: 'Inter' },
    score: 94,
    thumbnail: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prj_6',
    name: 'GitHub Enterprise',
    url: 'https://github.com',
    status: 'completed',
    scannedAt: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(),
    colorTokens: ['#0D1117', '#F78166', '#3FB950', '#58A6FF', '#D29922', '#6E7681'],
    typography: { heading: 'Mona Sans', body: 'Mona Sans' },
    score: 89,
    thumbnail: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=600&q=80'
  },
];

export const useScanStore = create((set) => ({
  projects: mockProjects,
  currentScan: null,
  scanProgress: 0,

  startScan: (url) => {
    set({ currentScan: { url, status: 'scanning' }, scanProgress: 0 });
  },

  updateProgress: (progress) => {
    set({ scanProgress: progress });
    if (progress >= 100) {
      set((state) => {
        const hostname = new URL(state.currentScan.url).hostname;
        const newProject = {
          id: `prj_${Math.random().toString(36).substring(7)}`,
          name: hostname.replace('www.', '').split('.')[0].charAt(0).toUpperCase() + hostname.replace('www.', '').split('.')[0].slice(1),
          url: state.currentScan.url,
          status: 'completed',
          scannedAt: new Date().toISOString(),
          colorTokens: ['#5B5BD6', '#8B5CF6', '#111111', '#FAFAFA', '#E2E8F0', '#94A3B8'],
          typography: { heading: 'Inter', body: 'Inter' },
          score: Math.floor(Math.random() * 20) + 79,
          thumbnail: 'https://images.unsplash.com/photo-1507238692062-5a042e9e18c6?auto=format&fit=crop&w=600&q=80'
        };
        return {
          projects: [newProject, ...state.projects],
          currentScan: null,
          scanProgress: 0
        };
      });
    }
  }
}));
