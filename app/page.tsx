"use client";
import { useState } from "react";

interface SitemapUrl { url: string; priority: string; changefreq: string; lastmod: string; }

const uid = () => Math.random().toString(36).slice(2, 9);

export default function Home() {
  const [domain, setDomain] = useState("https://example.com");
  const [urls, setUrls] = useState<(SitemapUrl & { id: string })[]>([
    { id: uid(), url: "/", priority: "1.0", changefreq: "daily", lastmod: new Date().toISOString().split("T")[0] },
    { id: uid(), url: "/about", priority: "0.8", changefreq: "monthly", lastmod: new Date().toISOString().split("T")[0] },
  ]);

  const add = () => {
    setUrls([...urls, { id: uid(), url: "/new-page", priority: "0.5", changefreq: "weekly", lastmod: new Date().toISOString().split("T")[0] }]);
  };

  const update = (id: string, updates: Partial<SitemapUrl>) => {
    setUrls(urls.map((u) => u.id === id ? { ...u, ...updates } : u));
  };

  const remove = (id: string) => setUrls(urls.filter((u) => u.id !== id));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${domain}${u.url}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>`;

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">🗺️ Sitemap Generator</h1>

      <div className="mb-6">
        <label className="text-xs text-gray-400">Base Domain</label>
        <input value={domain} onChange={(e) => setDomain(e.target.value)} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm mt-1" />
      </div>

      <div className="space-y-2 mb-4">
        {urls.map((u) => (
          <div key={u.id} className="bg-gray-900 rounded-lg p-3 border border-gray-800 flex items-center gap-2">
            <input value={u.url} onChange={(e) => update(u.id, { url: e.target.value })} className="flex-1 bg-gray-800 rounded px-2 py-1.5 text-sm font-mono" placeholder="/page" />
            <select value={u.priority} onChange={(e) => update(u.id, { priority: e.target.value })} className="bg-gray-800 rounded px-2 py-1.5 text-sm w-20">
              {["1.0", "0.9", "0.8", "0.7", "0.6", "0.5", "0.4", "0.3", "0.2", "0.1"].map((p) => <option key={p}>{p}</option>)}
            </select>
            <select value={u.changefreq} onChange={(e) => update(u.id, { changefreq: e.target.value })} className="bg-gray-800 rounded px-2 py-1.5 text-sm">
              {["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"].map((f) => <option key={f}>{f}</option>)}
            </select>
            <input type="date" value={u.lastmod} onChange={(e) => update(u.id, { lastmod: e.target.value })} className="bg-gray-800 rounded px-2 py-1.5 text-sm" />
            <button onClick={() => remove(u.id)} className="text-red-400 text-sm">×</button>
          </div>
        ))}
      </div>

      <button onClick={add} className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg text-sm mb-6">+ Add URL</button>

      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-400">{urls.length} URLs</span>
        <div className="flex gap-2">
          <button onClick={() => { navigator.clipboard.writeText(xml); alert("Copied!"); }} className="bg-blue-600 hover:bg-blue-500 px-3 py-1.5 rounded-lg text-sm">📋 Copy XML</button>
          <button onClick={() => { const b = new Blob([xml], { type: "text/xml" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "sitemap.xml"; a.click(); }} className="bg-gray-800 px-3 py-1.5 rounded-lg text-sm">📥 Download</button>
        </div>
      </div>
      <pre className="bg-gray-900 rounded-xl p-5 border border-gray-800 text-xs font-mono text-green-400 overflow-auto max-h-[400px]">{xml}</pre>
    </main>
  );
}
