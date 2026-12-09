# PC BUILD & BOOT – Interactive PC Assembly Simulator

An interactive, cyberpunk-styled PC assembly simulator built with HTML, CSS, Vanilla JavaScript, Web Audio API, PHP, and MySQL (with automatic `localStorage` fallback when offline).

## Features

- **Interactive Assembly Workbench** (`index.php` / `index.html`, `js/game.js`, `js/components.js`): Install PC components step-by-step with visual placement feedback and guided hints.
- **Visual & Audio Controls** (`css/style.css`, `js/audio.js`): Cycle RGB lighting modes, toggle the tempered glass panel, and hear synthesized sound effects via Web Audio API.
- **POST & Boot Simulation**: Animated Q-LED diagnostics (`CPU`, `DRAM`, `VGA`, `BOOT`), Windows 11-style welcome screen, and stress-test status view.
- **Leaderboard System** (`api.php`, `db.php`, `database.sql`): Stores and ranks player scores, completion time, and difficulty in MySQL, gracefully falling back to browser `localStorage` if MySQL is unavailable.

## Setup & Running Locally (XAMPP)

1. Place this folder inside your `htdocs` directory (e.g., `C:\xampp\htdocs\build pc`).
2. **Create your local database config:**
   Copy `config.example.php` to `config.php`:
   ```bash
   cp config.example.php config.php
   ```
   *(PowerShell: `Copy-Item config.example.php config.php`)*
   Update `host`, `user`, `pass`, and `dbname` inside `config.php` for your MySQL server.
3. **Database Setup:**
   Start Apache and MySQL in XAMPP. You can import `database.sql` via phpMyAdmin (which also adds sample leaderboard entries), or let `db.php` auto-create the `pc_builder_game` database and `leaderboard` table on first API call.
4. **Open in Browser:**
   Visit `http://localhost/build%20pc/` in your browser.

## Hidden / Ignored Files

The `.gitignore` file keeps sensitive and local files out of GitHub:
- `config.php` (local MySQL connection credentials)
- `.env` / `.env.*`
- `*.log`, `.DS_Store`, `Thumbs.db`, `.vscode/`, `.idea/`

## Roadmap

### Phase 1 — Core Simulator & Leaderboard (Current)
- [x] Lobby, interactive PC workbench, and component assembly flow
- [x] RGB lighting, tempered glass toggle, and Web Audio synthesizer
- [x] Q-LED POST boot sequence and simulated stress test
- [x] PHP/MySQL leaderboard API (`api.php`, `db.php`) with `localStorage` fallback
- [x] Separate MySQL credentials into gitignored `config.php`

### Phase 2 — Expanded Hardware & Validation
- [ ] Add multiple component tiers (different CPU sockets, RAM speeds, GPUs, and PSU wattages)
- [ ] Real-time compatibility checks (socket matching and power budget warnings)
- [ ] Cable routing and thermal paste / fan airflow simulation steps

### Phase 3 — Training Mode & Security Hardening
- [ ] Guided Practice Mode vs. Timed Exam Mode for students and trainees
- [ ] Server-side score validation, rate limiting, and tighter CORS configuration in `api.php`
- [ ] Detailed post-build diagnostic breakdown and mistake review

### Phase 4 — Multi-User & Deployment
- [ ] Instructor dashboard to review student completion times and error logs
- [ ] Batch/classroom leaderboard filtering and CSV score export
- [ ] Docker Compose (`php-apache` + `mysql`) setup for one-command deployment
