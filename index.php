<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PC BUILD & BOOT – Ultra-Realistic PC Assembly Simulator</title>
    <!-- Google Fonts for Futuristic Cyberpunk Typography -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700;800&family=Orbitron:wght@600;800;900&family=Rajdhani:wght@500;600;700&display=swap" rel="stylesheet">
    <!-- Main Stylesheet -->
    <link rel="stylesheet" href="css/style.css?v=3.1">
</head>
<body class="rgb-rainbow">
    <div class="cyber-grid"></div>
    <!-- Floating Toast Container -->
    <div id="toast-container" class="cyber-toast-container"></div>

    <div class="app-container">
        <!-- Main Top Navigation & HUD -->
        <header class="main-header">
            <div class="brand-wrapper">
                <div class="brand-icon">
                    <svg viewBox="0 0 24 24">
                        <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                        <line x1="8" y1="21" x2="16" y2="21"></line>
                        <line x1="12" y1="17" x2="12" y2="21"></line>
                    </svg>
                </div>
                <div class="brand-text">
                    <h1>PC BUILD &amp; BOOT</h1>
                </div>
            </div>

            <div class="header-actions">
                <button id="btn-back-nav" class="header-btn header-btn-compact header-btn-back" style="display:none;" title="Go Back">
                    ← Back
                </button>
                <button id="btn-rgb-cycle" class="header-btn header-btn-compact" title="Change RGB Lighting">
                    🌈 RGB
                </button>
                <button id="btn-glass-toggle" class="header-btn header-btn-compact" title="Toggle Tempered Glass">
                    🪟 Glass
                </button>
                <button id="btn-sound-toggle" class="header-btn header-btn-compact btn-active" title="Toggle Sound">
                    🔊
                </button>
                <div class="hud-stat">
                    <span class="hud-label">Pilot</span>
                    <span class="hud-val" id="hud-player-name">NVTI Baddegama</span>
                </div>
            </div>
        </header>

        <!-- SCREEN 1: LOBBY / WELCOME -->
        <section id="screen-lobby" class="view-screen active">
            <div class="lobby-container">
                <div class="lobby-card">
                    <span class="lobby-badge">PC Assembly Challenge</span>
                    <h2>Build It. Power It. Boot It!</h2>
                    <p class="subtitle">
                        Snap 6 core hardware parts into place, beat the clock, and boot up CyberOS.
                    </p>

                    <div class="form-group">
                        <label class="form-label" for="player-name">Player Name</label>
                        <input type="text" id="player-name" class="cyber-input" value="NVTI Baddegama" placeholder="e.g. NVTI Baddegama" maxlength="25" autofocus>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Game Mode</label>
                        <div class="mode-selector">
                            <div class="mode-btn" data-mode="speed">
                                <div class="mode-title">⚡ Speed Run</div>
                                <div class="mode-time">60 Seconds</div>
                            </div>
                            <div class="mode-btn active" data-mode="normal">
                                <div class="mode-title">🎮 Arcade</div>
                                <div class="mode-time">90 Seconds</div>
                            </div>
                            <div class="mode-btn" data-mode="free">
                                <div class="mode-title">🛠️ Chill</div>
                                <div class="mode-time">No Timer</div>
                            </div>
                        </div>
                    </div>

                    <button id="btn-start-game" class="btn-start-game">
                        <span>PLAY NOW</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                    </button>
                </div>
            </div>
        </section>

        <!-- SCREEN 2: WORKBENCH (Streamlined 2-Column Hero Layout) -->
        <section id="screen-workbench" class="view-screen">
            <div class="workbench-layout">
                <!-- Left: Clean Compact Parts Dock -->
                <aside class="workbench-panel rack-panel">
                    <div class="panel-title">
                        <span>Parts</span>
                        <span class="panel-badge" id="rack-count-badge">6 Parts</span>
                    </div>
                    <div id="inventory-list" class="inventory-list">
                        <!-- Dynamically filled by game.js -->
                    </div>

                    <!-- Persistent Chassis Power Switch -->
                    <div class="power-control-panel">
                        <div class="power-status-text" id="power-status-text">OFFLINE (PARTS INCOMPLETE)</div>
                        <div class="power-btn-wrap">
                            <button id="power-switch-btn" class="power-switch-btn" title="Complete assembly to power on">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                    <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
                                    <line x1="12" y1="2" x2="12" y2="12"></line>
                                </svg>
                            </button>
                        </div>
                        <span class="hud-label">CHASSIS POWER SWITCH</span>
                    </div>
                </aside>

                <!-- Center: Hero Interactive Chassis & Motherboard -->
                <main class="workbench-panel chassis-center-panel">
                    <div class="chassis-hud">
                        <div class="hud-progress-wrap">
                            <div class="progress-track">
                                <div id="progress-fill" class="progress-fill"></div>
                            </div>
                            <span id="progress-text" class="panel-badge">0 / 6</span>
                        </div>

                        <!-- Compact Inline Hint Pill -->
                        <div class="floating-hint-pill" id="floating-hint-pill">
                            <span class="hint-dot"></span>
                            <span id="guide-hint-text">Drop the CPU into the LGA Socket</span>
                        </div>

                        <div class="hud-right-badges">
                            <div id="hud-combo" class="hud-combo-badge" style="display:none;">🔥 x0</div>
                            <div id="hud-timer" class="hud-timer-badge">⏱ 01:30</div>
                        </div>
                    </div>

                    <!-- The PC Case Simulation Frame -->
                    <div class="pc-case-stage" id="pc-case-stage">
                        <div class="pc-case-frame" id="pc-case-frame">
                        <!-- Tempered Glass Side Panel Overlay -->
                        <div id="tempered-glass-panel" class="tempered-glass-panel">
                            <div class="glass-reflection"></div>
                            <div class="glass-thumbscrew glass-screw-tl"></div>
                            <div class="glass-thumbscrew glass-screw-tr"></div>
                            <div class="glass-thumbscrew glass-screw-bl"></div>
                            <div class="glass-thumbscrew glass-screw-br"></div>
                            <span class="glass-watermark">TEMPERED GLASS 4MM</span>
                        </div>

                        <!-- Addressable RGB Light Strips -->
                        <div class="case-rgb-strip case-rgb-top"></div>
                        <div class="case-rgb-strip case-rgb-front"></div>

                        <!-- Case Ventilation Fans -->
                        <div class="case-fan case-fan-top-1">
                            <svg viewBox="0 0 100 100">
                                <g class="fan-rotator" transform-origin="50 50">
                                    <circle cx="50" cy="50" r="16" fill="#38bdf8"/>
                                    <path d="M50 34 Q58 20 65 26 Q58 40 50 40 Z" fill="#0284c7"/>
                                    <path d="M50 66 Q42 80 35 74 Q42 60 50 60 Z" fill="#0284c7"/>
                                    <path d="M66 50 Q80 58 74 65 Q60 58 60 50 Z" fill="#0284c7"/>
                                    <path d="M34 50 Q20 42 26 35 Q40 42 40 50 Z" fill="#0284c7"/>
                                </g>
                            </svg>
                        </div>
                        <div class="case-fan case-fan-top-2">
                            <svg viewBox="0 0 100 100">
                                <g class="fan-rotator" transform-origin="50 50">
                                    <circle cx="50" cy="50" r="16" fill="#38bdf8"/>
                                    <path d="M50 34 Q58 20 65 26 Q58 40 50 40 Z" fill="#0284c7"/>
                                    <path d="M50 66 Q42 80 35 74 Q42 60 50 60 Z" fill="#0284c7"/>
                                    <path d="M66 50 Q80 58 74 65 Q60 58 60 50 Z" fill="#0284c7"/>
                                    <path d="M34 50 Q20 42 26 35 Q40 42 40 50 Z" fill="#0284c7"/>
                                </g>
                            </svg>
                        </div>
                        <div class="case-fan case-fan-rear">
                            <svg viewBox="0 0 100 100">
                                <g class="fan-rotator" transform-origin="50 50">
                                    <circle cx="50" cy="50" r="16" fill="#38bdf8"/>
                                    <path d="M50 34 Q58 20 65 26 Q58 40 50 40 Z" fill="#0284c7"/>
                                    <path d="M50 66 Q42 80 35 74 Q42 60 50 60 Z" fill="#0284c7"/>
                                    <path d="M66 50 Q80 58 74 65 Q60 58 60 50 Z" fill="#0284c7"/>
                                    <path d="M34 50 Q20 42 26 35 Q40 42 40 50 Z" fill="#0284c7"/>
                                </g>
                            </svg>
                        </div>
                        <div class="case-fan case-fan-front-1">
                            <svg viewBox="0 0 100 100">
                                <g class="fan-rotator" transform-origin="50 50">
                                    <circle cx="50" cy="50" r="16" fill="#ec4899"/>
                                    <path d="M50 34 Q58 20 65 26 Q58 40 50 40 Z" fill="#db2777"/>
                                    <path d="M50 66 Q42 80 35 74 Q42 60 50 60 Z" fill="#db2777"/>
                                    <path d="M66 50 Q80 58 74 65 Q60 58 60 50 Z" fill="#db2777"/>
                                    <path d="M34 50 Q20 42 26 35 Q40 42 40 50 Z" fill="#db2777"/>
                                </g>
                            </svg>
                        </div>
                        <div class="case-fan case-fan-front-2">
                            <svg viewBox="0 0 100 100">
                                <g class="fan-rotator" transform-origin="50 50">
                                    <circle cx="50" cy="50" r="16" fill="#ec4899"/>
                                    <path d="M50 34 Q58 20 65 26 Q58 40 50 40 Z" fill="#db2777"/>
                                    <path d="M50 66 Q42 80 35 74 Q42 60 50 60 Z" fill="#db2777"/>
                                    <path d="M66 50 Q80 58 74 65 Q60 58 60 50 Z" fill="#db2777"/>
                                    <path d="M34 50 Q20 42 26 35 Q40 42 40 50 Z" fill="#db2777"/>
                                </g>
                            </svg>
                        </div>

                        <!-- Ultra-Realistic ATX Motherboard PCB -->
                        <div class="motherboard-pcb">
                            <!-- Rear I/O Armor Shield -->
                            <div class="mb-io-shield">
                                <div class="io-port-block"></div>
                                <div class="io-port-block"></div>
                                <div class="io-port-audio"></div>
                            </div>

                            <!-- Brushed Aluminum VRM Heatsinks -->
                            <div class="vrm-heatsink-top">
                                <span class="vrm-label">THERMAL ARMOR</span>
                            </div>
                            <div class="vrm-heatsink-left"></div>

                            <!-- Diagnostic Q-LEDs Panel (CPU, DRAM, VGA, BOOT) -->
                            <div class="q-leds-panel" title="Motherboard POST Diagnostic LEDs">
                                <div class="q-led" id="qled-cpu"><span class="qled-dot"></span>CPU</div>
                                <div class="q-led" id="qled-dram"><span class="qled-dot"></span>DRAM</div>
                                <div class="q-led" id="qled-vga"><span class="qled-dot"></span>VGA</div>
                                <div class="q-led" id="qled-boot"><span class="qled-dot"></span>BOOT</div>
                            </div>

                            <!-- LGA Socket Metal Retention Latch Frame -->
                            <div class="lga-socket-frame">
                                <div class="socket-lever-arm"></div>
                            </div>

                            <!-- Interactive Motherboard Drop Slots -->
                            <div id="slot-cpu" class="assembly-slot">
                                <span class="slot-label">CPU SOCKET</span>
                            </div>

                            <!-- Auto Thermal Paste Overlay (appears over seated CPU on cooler install) -->
                            <div id="slot-paste" class="paste-overlay-slot"></div>

                            <!-- Cooler Target (appears over pasted CPU) -->
                            <div id="slot-cooler" class="assembly-slot">
                                <span class="slot-label">COOLER</span>
                            </div>

                            <!-- RAM DIMM Slots with Retention Clips -->
                            <div class="dimm-clip-top"></div>
                            <div id="slot-ram" class="assembly-slot">
                                <span class="slot-label">RAM DIMM</span>
                            </div>
                            <div class="dimm-clip-bottom"></div>

                            <!-- M.2 Slot with Heatsink Cover -->
                            <div id="slot-ssd" class="assembly-slot">
                                <span class="slot-label">M.2 SSD</span>
                            </div>

                            <!-- Steel Reinforced PCIe x16 Slot with Locking Tab -->
                            <div class="pcie-metal-reinforce"></div>
                            <div id="slot-gpu" class="assembly-slot">
                                <span class="slot-label">PCIe x16 GPU</span>
                            </div>
                            <div class="pcie-retention-tab"></div>

                            <!-- Real CR2032 CMOS Battery -->
                            <div class="cmos-battery">CR2032</div>

                            <!-- Motherboard Chipset PCH Heatsink with RGB Logo -->
                            <div class="chipset-heatsink">
                                <div class="chipset-rgb-logo"></div>
                            </div>

                            <!-- 24-Pin ATX Power Header (Auto-connected on PSU install) -->
                            <div class="mb-atx-header" id="atx-power-header">
                                <span>24-PIN ATX</span>
                            </div>
                        </div>

                        <!-- Animated Glowing Power Cable Lines (Activates on PSU install) -->
                        <svg class="power-cable-route-lines" id="power-cable-route-lines" viewBox="0 0 590 525">
                            <path d="M 120 460 C 260 460, 380 320, 375 140" fill="none" stroke="#00f3ff" stroke-width="3.5" stroke-dasharray="6,4"/>
                            <path d="M 140 460 C 220 460, 240 320, 230 280" fill="none" stroke="#ec4899" stroke-width="3" stroke-dasharray="5,3"/>
                        </svg>

                        <!-- Bottom PSU Chamber with Cutout Window -->
                        <div class="psu-shroud">
                            <div class="psu-view-window">
                                <div id="slot-psu" class="assembly-slot">
                                    <span class="slot-label">PSU BAY</span>
                                </div>
                            </div>
                        </div>
                        </div>
                    </div>
                </main>
            </div>
        </section>

        <!-- SCREEN 3: VIRTUAL MONITOR BOOT SCREEN -->
        <section id="screen-boot" class="view-screen">
            <div class="boot-sim-container">
                <div class="gaming-monitor">
                    <div class="monitor-screen">
                        <div class="screen-scanlines"></div>

                        <!-- BIOS Terminal Sequence -->
                        <div class="bios-terminal" id="bios-terminal">
                            <div class="bios-header">
                                <span>CYBER-BIOS (C) 2026 POST UTILITY v4.8</span>
                                <span>STAGE: BOOTING</span>
                            </div>
                            <div id="bios-terminal-body">
                                <!-- Populated dynamically by game.js -->
                            </div>
                        </div>

                        <!-- Stage 2: Authentic Windows 11 Boot Screen -->
                        <div id="win11-boot-stage" class="win11-boot-screen" style="display:none;">
                            <div class="win11-logo">
                                <div class="win-tile"></div>
                                <div class="win-tile"></div>
                                <div class="win-tile"></div>
                                <div class="win-tile"></div>
                            </div>
                            <svg class="win11-ring" viewBox="0 0 50 50">
                                <circle class="win11-ring-path" cx="25" cy="25" r="20" fill="none" stroke-width="4" stroke-linecap="round"/>
                            </svg>
                        </div>

                        <!-- Stage 3: Windows 11 Welcome / Sign-In Screen -->
                        <div id="win11-welcome-stage" class="win11-welcome-screen" style="display:none;">
                            <div class="win11-bloom-bg"></div>
                            <div class="win11-welcome-content">
                                <div class="win11-avatar">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="12" cy="7" r="4"></circle>
                                    </svg>
                                </div>
                                <div class="win11-welcome-user" id="win11-welcome-user">NVTI Baddegama</div>
                                <div class="win11-welcome-status">
                                    <svg class="win11-ring win11-ring-sm" viewBox="0 0 50 50">
                                        <circle class="win11-ring-path" cx="25" cy="25" r="20" fill="none" stroke-width="4.5" stroke-linecap="round"/>
                                    </svg>
                                    <span>Welcome</span>
                                </div>
                            </div>
                        </div>

                        <!-- Stage 4: Authentic Windows 11 Desktop -->
                        <div id="cyber-desktop" class="win11-desktop">
                            <div class="win11-bloom-bg"></div>

                            <div class="win11-workspace">
                                <!-- Desktop Shortcut Icons -->
                                <div class="win11-desktop-icons">
                                    <div class="win11-icon">
                                        <div class="win11-icon-glyph">🖥️</div>
                                        <span>This PC</span>
                                    </div>
                                    <div class="win11-icon">
                                        <div class="win11-icon-glyph">📊</div>
                                        <span>HW Monitor</span>
                                    </div>
                                    <div class="win11-icon">
                                        <div class="win11-icon-glyph">⚡</div>
                                        <span>CyberBench</span>
                                    </div>
                                    <div class="win11-icon" id="desktop-icon-scorecard">
                                        <div class="win11-icon-glyph">🏆</div>
                                        <span>Scorecard</span>
                                    </div>
                                </div>

                                <!-- Windows 11 Mica App Window -->
                                <div class="win11-app-window">
                                    <div class="win11-titlebar">
                                        <div class="win11-title-left">
                                            <span class="win11-app-dot"></span>
                                            <span>Windows 11 Pro • PC Health &amp; CyberBench</span>
                                        </div>
                                        <div class="win11-win-controls">
                                            <span class="win-ctrl">─</span>
                                            <span class="win-ctrl">▢</span>
                                            <span class="win-ctrl win-ctrl-close">✕</span>
                                        </div>
                                    </div>

                                    <div class="win11-window-body">
                                        <div class="win11-status-banner">
                                            <span class="win11-ok-badge">✓ SYSTEM ONLINE</span>
                                            <span class="win11-sub-text">All hardware verified &amp; running at peak stability</span>
                                        </div>

                                        <!-- Live Telemetry Grid -->
                                        <div class="telemetry-hud-grid">
                                            <div class="tele-card">
                                                <span class="tele-label">CPU TEMP</span>
                                                <span class="tele-val" id="tele-cpu-temp">38.4°C</span>
                                                <span class="tele-sub">Optimal Cooling</span>
                                            </div>
                                            <div class="tele-card">
                                                <span class="tele-label">FAN SPEED</span>
                                                <span class="tele-val" id="tele-fan-speed">1,420 RPM</span>
                                                <span class="tele-sub">PWM Silent</span>
                                            </div>
                                            <div class="tele-card">
                                                <span class="tele-label">+12V RAIL</span>
                                                <span class="tele-val">12.06 V</span>
                                                <span class="tele-sub">Ripple &lt; 15mV</span>
                                            </div>
                                            <div class="tele-card">
                                                <span class="tele-label">NVMe GEN4</span>
                                                <span class="tele-val">7,450 MB/s</span>
                                                <span class="tele-sub">PCIe 4.0 x4</span>
                                            </div>
                                        </div>

                                        <!-- Real-time 3D Benchmark Panel -->
                                        <div class="benchmark-suite-panel">
                                            <div class="bench-header">
                                                <span class="bench-title">⚡ CYBERBENCH 3D STRESS TEST</span>
                                                <span class="bench-status-badge" id="bench-status">RUNNING BENCHMARK...</span>
                                            </div>
                                            <div class="bench-body">
                                                <div class="bench-metric-item">
                                                    <span class="b-lbl">3D RENDER FPS</span>
                                                    <span class="b-val" id="bench-fps">165.8 FPS</span>
                                                </div>
                                                <div class="bench-metric-item">
                                                    <span class="b-lbl">STABILITY</span>
                                                    <span class="b-val" style="color:var(--lime);">100% PASS</span>
                                                </div>
                                                <div class="bench-metric-item">
                                                    <span class="b-lbl">SCORE</span>
                                                    <span class="b-val" style="color:var(--cyan);">18,450 PTS</span>
                                                </div>
                                            </div>
                                        </div>

                                        <button id="btn-proceed-results" class="btn-proceed-results">
                                            VIEW PERFORMANCE SCORECARD ➔
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Mini Interactive Windows 11 Start Menu -->
                            <div id="win11-start-menu" class="win11-start-menu">
                                <div class="start-menu-header">Pinned Apps</div>
                                <div class="start-menu-grid">
                                    <div class="start-app"><span>⚙️</span><small>Settings</small></div>
                                    <div class="start-app"><span>📊</span><small>Task Mgr</small></div>
                                    <div class="start-app"><span>⚡</span><small>CyberBench</small></div>
                                    <div class="start-app" id="start-btn-scorecard"><span>🏆</span><small>Scorecard</small></div>
                                </div>
                                <div class="start-menu-footer">
                                    <span id="start-menu-user">NVTI Baddegama</span>
                                    <span class="start-power-badge">● Online</span>
                                </div>
                            </div>

                            <!-- Windows 11 Frosted Glass Taskbar -->
                            <div class="win11-taskbar">
                                <div class="taskbar-left-spacer"></div>
                                <div class="taskbar-center-apps">
                                    <button id="btn-win11-start" class="tb-btn tb-start" title="Start">
                                        <span class="tb-win-grid">
                                            <i></i><i></i><i></i><i></i>
                                        </span>
                                    </button>
                                    <div class="tb-search-pill">🔍 Search</div>
                                    <div class="tb-btn" title="File Explorer">📁</div>
                                    <div class="tb-btn tb-active" title="PC Health &amp; CyberBench">⚡</div>
                                </div>
                                <div class="taskbar-tray">
                                    <span class="tray-icons">📶 🔊</span>
                                    <div class="tray-datetime">
                                        <span id="os-live-clock">08:20</span>
                                        <span id="os-live-date">12/1/2026</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="monitor-stand"></div>
            <div class="monitor-base"></div>
        </section>

        <!-- SCREEN 4: RESULTS & LEADERBOARD -->
        <section id="screen-results" class="view-screen">
            <div class="results-container">
                <!-- Personal Score Card -->
                <div class="results-card">
                    <div class="panel-title">
                        <span>Mission Evaluation</span>
                        <span class="panel-badge">Status: PASSED</span>
                    </div>

                    <div class="score-hero">
                        <div class="stars-rating" id="res-stars">⭐⭐⭐ MASTER BUILDER</div>
                        <div class="score-val" id="res-score-val">1450</div>
                        <div class="score-title">TOTAL XP SCORE</div>
                    </div>

                    <div class="score-stats-grid">
                        <div class="stat-item">
                            <div class="label">Candidate Name</div>
                            <div class="val" id="res-player-name">Player</div>
                        </div>
                        <div class="stat-item">
                            <div class="label">Time Taken</div>
                            <div class="val" id="res-time-taken">54s</div>
                        </div>
                        <div class="stat-item">
                            <div class="label">Assembly Accuracy</div>
                            <div class="val" id="res-accuracy">100%</div>
                        </div>
                        <div class="stat-item">
                            <div class="label">System POST Test</div>
                            <div class="val" style="color:var(--lime);">PASSED</div>
                        </div>
                    </div>

                    <div class="action-buttons-row">
                        <button class="btn-secondary btn-play-again">
                            🔄 BUILD ANOTHER PC
                        </button>
                    </div>
                </div>

                <!-- Live Exhibition Leaderboard -->
                <div class="results-card">
                    <div class="panel-title">
                        <span>Exhibition Leaderboard</span>
                        <span class="panel-badge">TOP BUILDERS</span>
                    </div>

                    <div class="leaderboard-table-wrap">
                        <table class="cyber-table">
                            <thead>
                                <tr>
                                    <th>Rank</th>
                                    <th>Builder</th>
                                    <th>Score</th>
                                    <th>Time</th>
                                </tr>
                            </thead>
                            <tbody id="leaderboard-tbody">
                                <!-- Populated dynamically by game.js -->
                            </tbody>
                        </table>
                    </div>

                    <div class="action-buttons-row">
                        <button class="btn-secondary" onclick="window.game.fetchLeaderboard()">
                            🔄 REFRESH SCORES
                        </button>
                    </div>
                </div>
            </div>
        </section>
    </div>

    <!-- 3D Component Inspector Modal -->
    <div id="inspect-modal" class="inspect-modal-overlay">
        <div class="inspect-modal-card">
            <button id="btn-close-inspect" class="btn-close-inspect" title="Close Modal">&times;</button>
            <div class="inspect-visual-box" id="inspect-visual"></div>
            <div class="inspect-info-box">
                <span class="panel-badge" id="inspect-category">CATEGORY</span>
                <h3 id="inspect-name">Component Name</h3>
                <p id="inspect-desc">Detailed educational description of component function and architecture.</p>
                
                <div class="inspect-specs-wrap">
                    <h4>Technical Specifications</h4>
                    <table class="inspect-spec-table" id="inspect-specs-table">
                        <!-- Populated by game.js -->
                    </table>
                </div>

                <button id="btn-inspect-install" class="btn-start-game" style="margin-top:16px;">
                    INSTALL COMPONENT ➔
                </button>
            </div>
        </div>
    </div>

    <!-- Application Scripts -->
    <script src="js/audio.js?v=3.1"></script>
    <script src="js/components.js?v=3.1"></script>
    <script src="js/game.js?v=3.1"></script>
</body>
</html>
