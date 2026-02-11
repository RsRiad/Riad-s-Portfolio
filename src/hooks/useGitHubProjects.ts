import { useState, useEffect } from 'react';
import axios from 'axios';

interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string;
  updated_at: string;
  pushed_at: string;
}

const GITHUB_USERNAME = 'rsriad';

export const useGitHubProjects = () => {
  const [projects, setProjects] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get<Repository[]>(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=12`
        );
        // Filter out forked repos if desired, currently keeping all
        const sorted = response.data.sort((a, b) => 
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
        );
        setProjects(sorted);
      } catch (err) {
        setError('Failed to load projects from GitHub.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return { projects, loading, error };
};
