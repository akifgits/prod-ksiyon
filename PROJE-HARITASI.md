# Proje haritası — Selena (AAS Paneli)

Tarih: 2026-11-26 · Yöntem: yerel deterministik tarama (model yok, ağ yok, hook yok, genel ayar yazımı yok).

## 1. Amaç

Durum: yapılıyor — çalışır durumda, 35 test geçiyor
Sonraki adım (proje.md): 5 kartın canlı adresini girmek (`src/data/projects.js`); site içi ajan anahtarı kararı (şimdilik kapalı).

## 2. Dosya haritası

Toplam **49** dosya, atlanan **11** girdi (gizli/ikili/üretim klasörleri).

- `.gitattributes` — kaynak modül — 85 B
- `.gitignore` — kaynak modül — 71 B
- `AGENTS.md` — doküman — 1186 B
- `design-tokens.json` — veri/ayar — 997 B
- `DESIGN.md` — doküman — 2672 B
- `eslint.config.js` — kaynak modül — 818 B
- `hatirla.md` — doküman — 26649 B
- `index.html` — giriş dosyası — 588 B
- `package-lock.json` — veri/ayar — 120551 B
- `package.json` — ayar/derleme — 1407 B
- `public/reklam-tanitim-paketi.html` — sayfa — 18738 B
- `README.md` — giriş dosyası — 9 B
- `server/agent-handler.js` — kaynak modül — 4638 B
- `server/agent-prompts.js` — kaynak modül — 2173 B
- `server/index.js` — kaynak modül — 1171 B
- `src/App.jsx` — kaynak modül — 10082 B
- `src/components/AgentOffice.jsx` — kaynak modül — 7154 B
- `src/components/Converter.jsx` — kaynak modül — 8078 B
- `src/components/Outputs.jsx` — kaynak modül — 2957 B
- `src/components/ProjectCard.jsx` — kaynak modül — 3851 B
- `src/components/Research.jsx` — kaynak modül — 3142 B
- `src/components/Todos.jsx` — kaynak modül — 1451 B
- `src/components/ToolsInfo.jsx` — kaynak modül — 4594 B
- `src/data/agents.js` — kaynak modül — 8078 B
- `src/data/mcps.js` — kaynak modül — 1960 B
- `src/data/outputs.js` — kaynak modül — 1826 B
- `src/data/projects.js` — kaynak modül — 3794 B
- `src/data/researches.js` — kaynak modül — 6819 B
- `src/data/todos.js` — kaynak modül — 2903 B
- `src/data/tools.js` — kaynak modül — 4952 B
- `src/lib/convertErrors.js` — kaynak modül — 1352 B
- `src/lib/filterProjects.js` — kaynak modül — 657 B
- `src/lib/supabase.js` — kaynak modül — 1238 B
- `src/main.jsx` — kaynak modül — 246 B
- `src/styles.css` — stil — 34323 B
- `tests/agent-handler.test.js` — test — 1467 B
- `tests/agent-prompts.test.js` — test — 671 B
- `tests/agents.test.js` — test — 2326 B
- `tests/browser-smoke.mjs` — kaynak modül — 5283 B
- `tests/convertErrors.test.js` — test — 1401 B
- `tests/filterProjects.test.js` — test — 1889 B
- `tests/mcps.test.js` — test — 1166 B
- `tests/outputs.test.js` — test — 1059 B
- `tests/projects.test.js` — test — 2031 B
- `tests/researches.test.js` — test — 1872 B
- `tests/todos.test.js` — test — 576 B
- `tests/tools.test.js` — test — 1091 B
- `vite.config.js` — kaynak modül — 640 B
- `Yapılan-Araştırmalar.md` — doküman — 4478 B

## 3. Giriş noktaları ve çalıştırma

- `npm run dev` → `vite`
- `npm run start` → `node server/index.js`
- `npm run build` → `vite build`
- `npm run preview` → `vite preview`
- `npm run test` → `node --test tests/filterProjects.test.js tests/projects.test.js tests/convertErrors.test.js tests/tools.test.js tests/agents.test.js tests/agent-prompts.test.js tests/agent-handler.test.js tests/researches.test.js tests/todos.test.js tests/outputs.test.js tests/mcps.test.js`
- `npm run lint` → `eslint .`
- `npm run coverage` → `c8 --reporter=text --include=src/lib/**/*.js --check-coverage --lines 80 --functions 80 --branches 80 --statements 80 node --test tests/filterProjects.test.js tests/projects.test.js tests/convertErrors.test.js tests/tools.test.js tests/agents.test.js tests/agent-prompts.test.js tests/agent-handler.test.js`
- `npm run test:browser` → `node tests/browser-smoke.mjs`
- Giriş dosyası: `index.html` (giriş dosyası)
- Giriş dosyası: `README.md` (giriş dosyası)

## 4. Bağlantılar (kanıtlı)

- `server/agent-handler.js` → `server/agent-prompts.js` (satır 3)
- `server/index.js` → `server/agent-handler.js` (satır 4)
- `src/App.jsx` → `src/components/ProjectCard.jsx` (satır 3)
- `src/components/AgentOffice.jsx` → `src/data/agents.js` (satır 3)
- `src/components/Converter.jsx` → `src/lib/convertErrors.js` (satır 3)
- `src/components/Outputs.jsx` → `src/data/outputs.js` (satır 2)
- `src/components/ProjectCard.jsx` → `src/data/projects.js` (satır 13)
- `src/components/Research.jsx` → `src/data/researches.js` (satır 2)
- `src/components/Todos.jsx` → `src/data/todos.js` (satır 2)
- `src/components/ToolsInfo.jsx` → `src/data/mcps.js` (satır 13)
- `src/lib/supabase.js` → `src/data/projects.js` (satır 2)
- `src/main.jsx` → `src/App.jsx` (satır 3)
- `tests/agent-handler.test.js` → `server/agent-handler.js` (satır 3)
- `tests/agent-prompts.test.js` → `server/agent-prompts.js` (satır 3)
- `tests/agents.test.js` → `src/data/agents.js` (satır 3)
- `tests/convertErrors.test.js` → `src/lib/convertErrors.js` (satır 3)
- `tests/filterProjects.test.js` → `src/lib/filterProjects.js` (satır 3)
- `tests/mcps.test.js` → `src/data/mcps.js` (satır 3)
- `tests/outputs.test.js` → `src/data/outputs.js` (satır 3)
- `tests/projects.test.js` → `src/data/projects.js` (satır 5)

… en fazla 20 bağlantı gösterildi.

## 5. Risk işaretleri

Sır desenleri (yalnızca dosya adı; değer basılmaz):

- `sk-or-v1-`: yok
- `sk-proj-`: yok
- `api_key`: yok
- `apiKey`: VAR → server/agent-handler.js
- `MONGODB_URI`: yok
- `JWT_SECRET`: yok
- `password`: yok
- `token=`: yok
- `ezyro_`: yok

- TODO: 0 · FIXME: 0 · TASLAK: 0
- Okunamayan/atlılan dosyalar: 11 (içerikleri özetlenmedi).

## 6. Sorulacaklar ve tek sonraki adım

- 5 kartın canlı adresini girmek (`src/data/projects.js`); site içi ajan anahtarı kararı (şimdilik kapalı).
- Harita değiştiğinde yeniden üret; eski tarihli haritayı bırakma.

