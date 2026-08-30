import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 8787;

// Serve production build
app.use(express.static(path.join(__dirname, '..', 'dist')));

// Serve certificate PDFs from /certificates path
app.use('/certificates', express.static(path.join(__dirname, '..', 'public', 'certificates')));
// Also serve from the root certificates folder as fallback
app.use('/certificates', express.static(path.join(__dirname, '..', 'certificates')));

// GitHub user data API proxy
app.get('/api/github', async (_req, res) => {
  try {
    const headers = { 'User-Agent': 'KAS-Portfolio/3.0' };
    const r = await fetch('https://api.github.com/users/aaryaman21', { headers });
    if (!r.ok) return res.status(r.status).json({ error: 'GitHub request failed' });
    const data = await r.json();
    res.json({
      public_repos: data.public_repos,
      followers: data.followers,
      following: data.following,
      avatar: data.avatar_url,
      bio: data.bio,
      created_at: data.created_at
    });
  } catch (e) {
    res.status(500).json({ error: 'Unable to reach GitHub' });
  }
});

// GitHub repos list API proxy
app.get('/api/github/repos', async (_req, res) => {
  try {
    const headers = { 'User-Agent': 'KAS-Portfolio/3.0' };
    const r = await fetch('https://api.github.com/users/aaryaman21/repos?sort=updated&per_page=6', { headers });
    if (!r.ok) return res.status(r.status).json({ error: 'GitHub repos request failed' });
    const data = await r.json();
    const repos = data.map(repo => ({
      name: repo.name,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      url: repo.html_url,
      updated_at: repo.updated_at
    }));
    res.json(repos);
  } catch (e) {
    res.status(500).json({ error: 'Unable to reach GitHub' });
  }
});

app.listen(port, () => console.log(`API server running at http://localhost:${port}`));
