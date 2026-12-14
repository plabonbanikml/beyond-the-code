'use client';

import { useEffect, useState } from 'react';
import { Code2, ExternalLink, GitFork, Github, Star } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

const CACHE_KEY = 'lab-github-cache-v1';
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

export function GitHubSection() {
  const [repos, setRepos] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadGitHub() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
            if (active) {
              setProfile(cached.profile);
              setRepos(cached.repos);
              setLoading(false);
            }
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${SITE_CONFIG.githubUsername}`),
          fetch(
            `https://api.github.com/users/${SITE_CONFIG.githubUsername}/repos?sort=updated&per_page=6`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub public API rate limit or network unavailable.');
        }

        const userData = await userRes.json();
        const reposData = await reposRes.json();
        const filtered = Array.isArray(reposData)
          ? reposData.filter((r) => !r.fork).slice(0, 6)
          : [];

        if (active) {
          setProfile(userData);
          setRepos(filtered);
          setLoading(false);
        }

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              timestamp: Date.now(),
              profile: userData,
              repos: filtered,
            })
          );
        } catch {}
      } catch (err) {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    loadGitHub();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      className="relative z-10 scroll-mt-24 px-5 py-16 sm:px-10 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-lab-cyan/70" />
              <span className="lab-eyebrow">Chamber 08 — The Code Chamber</span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-semibold text-lab-text sm:text-5xl">
              Open-Source & GitHub
            </h2>
            <p className="mt-3 max-w-xl text-sm text-lab-muted sm:text-base">
              Public repositories from{' '}
              <span className="font-mono text-lab-cyan">
                @{SITE_CONFIG.githubUsername}
              </span>
              .
            </p>
          </div>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-lab-border bg-lab-secondary/80 px-5 py-2.5 font-mono text-xs text-lab-text transition-colors hover:border-lab-cyan/50 hover:text-lab-cyan"
          >
            <Github className="h-4 w-4" />
            <span>Visit GitHub Profile</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Profile Summary Strip (when available) */}
        {profile && (
          <div className="lab-surface mt-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl px-6 py-5">
            <div className="flex items-center gap-4">
              {profile.avatar_url && (
                <img
                  src={profile.avatar_url}
                  alt={profile.login}
                  className="h-12 w-12 rounded-full border border-lab-border"
                />
              )}
              <div>
                <p className="font-display text-base font-semibold text-lab-text">
                  {profile.name || SITE_CONFIG.name}
                </p>
                <p className="font-mono text-xs text-lab-muted">
                  @{profile.login}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 font-mono text-xs">
              <div>
                <span className="text-lab-muted">PUBLIC REPOS / </span>
                <span className="text-lab-cyan">{profile.public_repos ?? '—'}</span>
              </div>
              <div>
                <span className="text-lab-muted">FOLLOWERS / </span>
                <span className="text-lab-cyan">{profile.followers ?? '—'}</span>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="lab-surface h-44 animate-pulse rounded-2xl p-6"
              />
            ))}
          </div>
        )}

        {/* Fallback when API rate-limited or offline */}
        {!loading && (error || repos.length === 0) && (
          <div className="lab-surface mt-10 rounded-3xl p-8">
            <p className="font-mono text-xs uppercase tracking-wider text-lab-cyan">
              Public API Fallback
            </p>
            <p className="mt-2 max-w-2xl text-sm text-lab-muted">
              Live repository data is temporarily unavailable ({error || 'no public repositories returned'}).
              You can inspect all public repositories and commit history directly on GitHub.
            </p>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-lab-cyan hover:text-white"
            >
              <span>github.com/{SITE_CONFIG.githubUsername}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* Repositories Grid */}
        {!loading && repos.length > 0 && (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="lab-surface group flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-lab-cyan/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Code2 className="h-4 w-4 text-lab-cyan" />
                    <ExternalLink className="h-3.5 w-3.5 text-lab-muted transition-colors group-hover:text-lab-cyan" />
                  </div>
                  <h3
                    title={repo.name}
                    className="mt-3 line-clamp-1 break-all font-display text-lg font-semibold text-lab-text group-hover:text-lab-cyan"
                  >
                    {repo.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-lab-muted">
                    {repo.description || 'Public repository on GitHub.'}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-lab-border/70 pt-4 font-mono text-[11px] text-lab-muted">
                  <span>{repo.language || 'Repository'}</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
