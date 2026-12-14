import { useEffect, useState } from 'react';
import { PROFILE_DATA } from '../data/portfolio';

export interface LiveGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  size: number;
  pushed_at: string;
}

export interface GitHubStatsState {
  publicRepos: number;
  followers: number;
  avatarUrl: string;
  repos: LiveGitHubRepo[];
  status: 'loading' | 'ready' | 'fallback';
}

const FALLBACK_REPOS: LiveGitHubRepo[] = [
  {
    id: 1,
    name: 'mandalia-mc',
    description:
      'Tienda oficial de Mandalia MC con entrega automática TCP RCON, catálogo 3D y panel Firebase RBAC.',
    language: 'TypeScript',
    html_url: 'https://github.com/P30RR3/mandalia-mc',
    homepage: 'https://mandalia-mc.vercel.app',
    stargazers_count: 0,
    forks_count: 0,
    size: 24478,
    pushed_at: '2026-12-14T13:58:13Z',
  },
  {
    id: 2,
    name: 'lucifer.gg-bot-',
    description:
      'Bot soberano de Discord en Go 1.26 y Portal Web interactivo con PostgreSQL, Redis, Docker e IA.',
    language: 'Go',
    html_url: 'https://github.com/P30RR3/lucifer.gg-bot-',
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    size: 323,
    pushed_at: '2026-12-14T14:17:28Z',
  },
  {
    id: 3,
    name: 'latam-rp-bot',
    description:
      'Motor de verificación civil OAuth2 (Discord + Roblox), auditoría de Staff y Cypher Heuristic Engine V2.',
    language: 'JavaScript',
    html_url: 'https://github.com/P30RR3/latam-rp-bot',
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    size: 91,
    pushed_at: '2026-12-14T13:52:45Z',
  },
  {
    id: 4,
    name: 'P30RR3',
    description: 'Perfil principal y documentación técnica en GitHub.',
    language: null,
    html_url: 'https://github.com/P30RR3/P30RR3',
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    size: 0,
    pushed_at: '2026-12-14T14:35:23Z',
  },
];

export function useGitHubStats(): GitHubStatsState {
  const [state, setState] = useState<GitHubStatsState>({
    publicRepos: 4,
    followers: 0,
    avatarUrl: PROFILE_DATA.avatarUrl,
    repos: FALLBACK_REPOS,
    status: 'loading',
  });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE_DATA.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE_DATA.githubUsername}/repos?sort=pushed&per_page=20`,
            { signal: controller.signal }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          setState((prev) => ({ ...prev, status: 'fallback' }));
          return;
        }

        const userData = await userRes.json();
        const reposData = await reposRes.json();

        if (!Array.isArray(reposData)) {
          setState((prev) => ({ ...prev, status: 'fallback' }));
          return;
        }

        const mergedRepos: LiveGitHubRepo[] = reposData.map((repo) => {
          const fallbackMatch = FALLBACK_REPOS.find((f) => f.name === repo.name);
          const cleanDesc =
            repo.description && repo.description !== 'xxdd'
              ? repo.description
              : fallbackMatch?.description ?? null;

          return {
            id: repo.id,
            name: repo.name,
            description: cleanDesc,
            language: repo.language,
            html_url: repo.html_url,
            homepage: repo.homepage || fallbackMatch?.homepage || null,
            stargazers_count: repo.stargazers_count ?? 0,
            forks_count: repo.forks_count ?? 0,
            size: repo.size ?? 0,
            pushed_at: repo.pushed_at,
          };
        });

        setState({
          publicRepos: userData.public_repos ?? mergedRepos.length,
          followers: userData.followers ?? 0,
          avatarUrl: userData.avatar_url || PROFILE_DATA.avatarUrl,
          repos: mergedRepos,
          status: 'ready',
        });
      } catch {
        if (!controller.signal.aborted) {
          setState((prev) => ({ ...prev, status: 'fallback' }));
        }
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return state;
}
