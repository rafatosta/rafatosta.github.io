import { projects, type Stats } from "../src/projects";

// Fetch at build time so reading the portfolio never contacts GitHub or Flathub.
async function get<T>(url: string): Promise<T | undefined> {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
    if (!response.ok) throw new Error(String(response.status));
    return await response.json() as T;
  } catch (error) {
    console.warn("Skipping unavailable project metric", url, error);
  }
}

type Release = { tag_name: string; assets: { name: string; download_count: number }[] };

export async function projectStats() {
  return Object.fromEntries(await Promise.all(projects.map(async ({ id, repo, flathub }) => {
    const base = "https://api.github.com/repos/" + repo;
    const [repository, app, release] = await Promise.all([
      get<{ stargazers_count: number }>(base),
      flathub && get<{ installs_total: number }>("https://flathub.org/api/v2/stats/" + flathub),
      !flathub && get<Release>(base + "/releases/latest"),
    ]);
    const stats: Stats = { stars: repository?.stargazers_count };
    if (app) stats.installs = app.installs_total;
    if (release && Array.isArray(release.assets)) {
      const builds = release.assets.filter(asset => asset.name.endsWith(".flatpak"));
      if (builds.length) {
        stats.downloads = builds.reduce((sum, build) => sum + build.download_count, 0);
        stats.version = release.tag_name;
      }
    }
    return [id, stats];
  })));
}
