/**
 * game.js - Core Game Controller for PC BUILD & BOOT Simulator
 */

class PCBuilderGame {
    constructor() {
        this.playerName = 'NVTI Baddegama';
        this.gameMode = 'normal'; // speed (60s), normal (90s), free (Infinity)
        this.totalDuration = 90;
        this.timeLeft = 90;
        this.startTimestamp = Date.now();
        this.timerInterval = null;
        this.bootTimeouts = [];
        this.benchInterval = null;
        this.currentScreen = 'lobby';
        this.installedParts = new Set();
        this.mistakes = 0;
        this.streak = 0;
        this.selectedPartId = null;
        this.isPowered = false;
        this.score = 0;
        this.soundEngine = window.soundEngine;
        this.totalComponents = Object.keys(PC_COMPONENTS).length;

        this.initDOM();
        this.initEvents();
    }

    initDOM() {
        // Screens
        this.screens = {
            lobby: document.getElementById('screen-lobby'),
            workbench: document.getElementById('screen-workbench'),
            boot: document.getElementById('screen-boot'),
            results: document.getElementById('screen-results')
        };

        // Inputs & buttons
        this.nameInput = document.getElementById('player-name');
        this.btnStart = document.getElementById('btn-start-game');
        this.powerBtn = document.getElementById('power-switch-btn');
        this.powerStatusText = document.getElementById('power-status-text');
        this.progressFill = document.getElementById('progress-fill');
        this.progressText = document.getElementById('progress-text');
        this.hudTimer = document.getElementById('hud-timer');
        this.hudCombo = document.getElementById('hud-combo');
        this.inventoryContainer = document.getElementById('inventory-list');
        this.guideHintText = document.getElementById('guide-hint-text');
        this.toastContainer = document.getElementById('toast-container');
        this.biosTerminal = document.getElementById('bios-terminal-body');
        this.cyberDesktop = document.getElementById('cyber-desktop');
        this.soundToggleBtn = document.getElementById('btn-sound-toggle');
        this.backBtn = document.getElementById('btn-back-nav');
        this.caseStage = document.getElementById('pc-case-stage');
        this.caseFrame = document.getElementById('pc-case-frame');
    }

    initEvents() {
        // Glass panel toggle
        const btnGlass = document.getElementById('btn-glass-toggle');
        const glassPanel = document.getElementById('tempered-glass-panel');
        if (btnGlass && glassPanel) {
            btnGlass.addEventListener('click', () => {
                const isMounted = glassPanel.classList.toggle('glass-mounted');
                btnGlass.classList.toggle('btn-active', isMounted);
                btnGlass.innerHTML = isMounted ? '🪟 Glass: ON' : '🪟 Glass';
                this.soundEngine.playClick();
            });
        }

        // RGB Preset Cycle
        const btnRgb = document.getElementById('btn-rgb-cycle');
        const rgbPresets = [
            { class: 'rgb-rainbow', label: '🌈 RGB' },
            { class: 'rgb-cyan', label: '🔷 Cyan' },
            { class: 'rgb-magenta', label: '💖 Pink' },
            { class: 'rgb-green', label: '🟢 Green' },
            { class: 'rgb-stealth', label: '⬛ Off' }
        ];
        let rgbIndex = 0;
        if (btnRgb) {
            btnRgb.addEventListener('click', () => {
                rgbIndex = (rgbIndex + 1) % rgbPresets.length;
                document.body.className = rgbPresets[rgbIndex].class;
                btnRgb.innerHTML = rgbPresets[rgbIndex].label;
                this.soundEngine.playClick();
            });
        }

        // Sound toggle
        if (this.soundToggleBtn) {
            this.soundToggleBtn.addEventListener('click', () => {
                const isEnabled = this.soundEngine.toggleSound();
                this.soundToggleBtn.classList.toggle('btn-active', isEnabled);
                this.soundToggleBtn.innerHTML = isEnabled ? '🔊' : '🔇';
                if (isEnabled) this.soundEngine.playClick();
            });
        }

        // Mode selector
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.gameMode = btn.dataset.mode;
                if (this.gameMode === 'speed') this.totalDuration = 60;
                else if (this.gameMode === 'normal') this.totalDuration = 90;
                else this.totalDuration = 9999;
                this.soundEngine.playClick();
            });
        });

        // Start game button
        if (this.btnStart) {
            this.btnStart.addEventListener('click', () => this.startGame());
        }

        // Power switch button
        if (this.powerBtn) {
            this.powerBtn.addEventListener('click', () => this.powerOnPC());
        }

        // Proceed to results button (and desktop/start shortcuts)
        const btnProceed = document.getElementById('btn-proceed-results');
        if (btnProceed) {
            btnProceed.addEventListener('click', () => this.showResultsScreen());
        }
        const iconScorecard = document.getElementById('desktop-icon-scorecard');
        if (iconScorecard) {
            iconScorecard.addEventListener('click', () => this.showResultsScreen());
        }
        const startScorecard = document.getElementById('start-btn-scorecard');
        if (startScorecard) {
            startScorecard.addEventListener('click', () => this.showResultsScreen());
        }

        // Windows 11 Start Menu toggle
        const btnWinStart = document.getElementById('btn-win11-start');
        const startMenu = document.getElementById('win11-start-menu');
        if (btnWinStart && startMenu) {
            btnWinStart.addEventListener('click', (e) => {
                e.stopPropagation();
                startMenu.classList.toggle('open');
                this.soundEngine.playClick();
            });
            document.addEventListener('click', (e) => {
                if (!startMenu.contains(e.target) && e.target !== btnWinStart) {
                    startMenu.classList.remove('open');
                }
            });
        }

        // Close Inspect Modal
        const btnCloseInspect = document.getElementById('btn-close-inspect');
        const inspectModal = document.getElementById('inspect-modal');
        if (btnCloseInspect) {
            btnCloseInspect.addEventListener('click', () => this.closeInspectModal());
        }
        if (inspectModal) {
            inspectModal.addEventListener('click', (e) => {
                if (e.target === inspectModal) this.closeInspectModal();
            });
        }

        // Play again buttons
        document.querySelectorAll('.btn-play-again').forEach(btn => {
            btn.addEventListener('click', () => this.resetGame());
        });

        // Back navigation button
        if (this.backBtn) {
            this.backBtn.addEventListener('click', () => this.goBack());
        }

        // Setup drop slots
        this.setupDropSlots();

        // Auto-fit PC Case to available stage area
        window.addEventListener('resize', () => this.fitCaseToStage());
        if (this.caseStage && typeof ResizeObserver !== 'undefined') {
            this.stageObserver = new ResizeObserver(() => this.fitCaseToStage());
            this.stageObserver.observe(this.caseStage);
        }
    }

    fitCaseToStage() {
        if (!this.caseStage || !this.caseFrame || this.currentScreen !== 'workbench') return;
        const w = this.caseStage.clientWidth;
        const h = this.caseStage.clientHeight;
        if (w <= 0 || h <= 0) return;

        const scale = Math.min(w / 590, h / 525) * 0.96;
        const clamped = Math.max(0.65, Math.min(scale, 1.55));
        this.caseFrame.style.zoom = clamped.toFixed(3);
    }

    scheduleBoot(fn, delay) {
        const id = setTimeout(fn, delay);
        this.bootTimeouts.push(id);
        return id;
    }

    clearBootTimers() {
        this.bootTimeouts.forEach(id => clearTimeout(id));
        this.bootTimeouts = [];
        if (this.benchInterval) {
            clearInterval(this.benchInterval);
            this.benchInterval = null;
        }
    }

    goBack() {
        this.soundEngine.playClick();
        this.clearBootTimers();
        this.soundEngine.stopFan();

        if (this.currentScreen === 'boot') {
            this.isPowered = false;
            const pcCase = document.querySelector('.pc-case-frame');
            if (pcCase) pcCase.classList.remove('powered-on');
            document.querySelectorAll('.case-rgb-strip').forEach(s => s.classList.remove('powered'));
            document.querySelectorAll('.q-led').forEach(led => led.classList.remove('testing', 'passed'));
            if (this.powerBtn) {
                this.powerBtn.classList.remove('active-on');
                this.enablePowerSwitch();
            }
            this.switchScreen('workbench');
            return;
        }

        clearInterval(this.timerInterval);
        this.switchScreen('lobby');
    }

    switchScreen(screenKey) {
        this.currentScreen = screenKey;
        Object.values(this.screens).forEach(s => s.classList.remove('active'));
        if (this.screens[screenKey]) {
            this.screens[screenKey].classList.add('active');
        }
        if (this.backBtn) {
            this.backBtn.style.display = screenKey === 'lobby' ? 'none' : 'flex';
        }
        if (screenKey === 'workbench') {
            requestAnimationFrame(() => this.fitCaseToStage());
        }
    }

    startGame() {
        const inputVal = this.nameInput.value.trim();
        this.playerName = inputVal ? inputVal : 'NVTI Baddegama';
        this.soundEngine.playClick();
        this.clearBootTimers();

        // Reset state
        this.installedParts.clear();
        this.mistakes = 0;
        this.streak = 0;
        this.isPowered = false;
        this.selectedPartId = null;
        this.timeLeft = this.totalDuration;
        this.startTimestamp = Date.now();

        // Render inventory
        this.renderInventory();
        this.updateHUD();
        this.updateComboHUD();
        this.resetChassisVisuals();
        this.updateStepGuidance();

        // Switch to workbench
        this.switchScreen('workbench');

        // Start Timer
        this.startTimer();
    }

    startTimer() {
        clearInterval(this.timerInterval);
        if (this.gameMode === 'free') {
            this.hudTimer.textContent = '∞ FREE';
            this.hudTimer.classList.remove('urgent');
            return;
        }

        this.updateTimerDisplay();
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();

            if (this.timeLeft <= 15) {
                this.hudTimer.classList.add('urgent');
                this.soundEngine.playTick();
            } else {
                this.hudTimer.classList.remove('urgent');
            }

            if (this.timeLeft <= 0) {
                clearInterval(this.timerInterval);
                this.timeOut();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        if (this.gameMode === 'free') return;
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        this.hudTimer.textContent = `⏱ ${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    }

    timeOut() {
        this.soundEngine.playError();
        alert('Time is up! Let\'s see how much of your PC you assembled.');
        this.finishGame(false);
    }

    renderInventory() {
        this.inventoryContainer.innerHTML = '';
        Object.values(PC_COMPONENTS).forEach(comp => {
            const card = document.createElement('div');
            card.className = 'part-card';
            card.id = `card-${comp.id}`;
            card.dataset.id = comp.id;
            card.draggable = true;

            card.innerHTML = `
                <span class="part-step-num">${comp.step}</span>
                <button class="btn-card-inspect" type="button" title="View Specs">ⓘ</button>
                <div class="part-thumb">${comp.svg}</div>
                <div class="part-name">${comp.name}</div>
            `;

            // Subtle Inspect Info Button
            const btnInspect = card.querySelector('.btn-card-inspect');
            if (btnInspect) {
                btnInspect.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.openInspectModal(comp);
                });
            }

            // Drag Start
            card.addEventListener('dragstart', (e) => {
                if (this.installedParts.has(comp.id)) return;
                this.selectedPartId = comp.id;
                e.dataTransfer.setData('text/plain', comp.id);
                this.highlightTargetSlot(comp.targetSlot);
                this.soundEngine.playClick();
                this.showComponentGuide(comp);
            });

            card.addEventListener('dragend', () => {
                this.removeSlotHighlights();
            });

            // Tap/Click to select (also works great on touchscreens)
            card.addEventListener('click', () => {
                if (this.installedParts.has(comp.id)) return;
                document.querySelectorAll('.part-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.selectedPartId = comp.id;
                this.highlightTargetSlot(comp.targetSlot);
                this.showComponentGuide(comp);
                this.soundEngine.playClick();
            });

            this.inventoryContainer.appendChild(card);
        });
    }

    setupDropSlots() {
        document.querySelectorAll('.assembly-slot').forEach(slot => {
            // Drag Over
            slot.addEventListener('dragover', (e) => {
                e.preventDefault();
            });

            // Drop
            slot.addEventListener('drop', (e) => {
                e.preventDefault();
                const compId = e.dataTransfer.getData('text/plain') || this.selectedPartId;
                if (compId) {
                    this.attemptInstall(compId, slot.id);
                }
            });

            // Click on slot (for tap-to-place mode)
            slot.addEventListener('click', () => {
                if (this.selectedPartId) {
                    this.attemptInstall(this.selectedPartId, slot.id);
                }
            });
        });
    }

    highlightTargetSlot(slotId) {
        this.removeSlotHighlights();
        if (slotId === 'slot-cooler' && !this.installedParts.has('cpu')) {
            const cpuSlot = document.getElementById('slot-cpu');
            if (cpuSlot && !cpuSlot.classList.contains('filled')) {
                cpuSlot.classList.add('active-target');
            }
            if (this.guideHintText) {
                this.guideHintText.textContent = '⚠️ Seat the CPU into the LGA Socket first!';
            }
            return;
        }

        const target = document.getElementById(slotId);
        if (target && !target.classList.contains('filled')) {
            target.classList.add('active-target');
        }
    }

    removeSlotHighlights() {
        document.querySelectorAll('.assembly-slot').forEach(s => s.classList.remove('active-target'));
    }

    showToast(msg, isError = false, sub = '') {
        if (!this.toastContainer) return;
        // Keep max 1 toast on screen so it stays clean and never covers slots
        while (this.toastContainer.children.length >= 1) {
            this.toastContainer.firstChild.remove();
        }
        const toast = document.createElement('div');
        toast.className = `cyber-toast ${isError ? 'toast-error' : ''}`;
        toast.innerHTML = `
            <div class="toast-title-si">${isError ? '⚠️' : '✅'} ${msg}</div>
            ${sub ? `<div class="toast-subtitle-en">${sub}</div>` : ''}
        `;
        this.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.transition = 'opacity 0.35s, transform 0.35s';
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(60px)';
            setTimeout(() => toast.remove(), 350);
        }, 2500);
    }

    updateComboHUD() {
        if (!this.hudCombo) return;
        if (this.streak >= 2) {
            this.hudCombo.style.display = 'flex';
            this.hudCombo.textContent = `🔥 x${this.streak}`;
            this.hudCombo.classList.remove('combo-pop');
            void this.hudCombo.offsetWidth;
            this.hudCombo.classList.add('combo-pop');
        } else {
            this.hudCombo.style.display = 'none';
        }
    }

    updateStepGuidance() {
        document.querySelectorAll('.part-card, .assembly-slot, .power-switch-btn').forEach(el => {
            el.classList.remove('guided-pulse');
        });

        const sequence = ['cpu', 'cooler', 'ram', 'ssd', 'gpu', 'psu'];
        const nextId = sequence.find(id => !this.installedParts.has(id));

        if (nextId) {
            const nextComp = PC_COMPONENTS[nextId];
            const cardEl = document.getElementById(`card-${nextId}`);
            const slotEl = document.getElementById(nextComp.targetSlot);

            if (cardEl && !cardEl.classList.contains('installed')) {
                cardEl.classList.add('guided-pulse');
            }
            if (slotEl && !slotEl.classList.contains('filled')) {
                slotEl.classList.add('guided-pulse');
            }

            if (this.guideHintText) {
                this.guideHintText.textContent = nextComp.hintEn;
            }
        } else {
            if (this.powerBtn) {
                this.powerBtn.classList.add('guided-pulse');
            }
            if (this.guideHintText) {
                this.guideHintText.textContent = '⚡ All 6 parts installed! Press the POWER SWITCH to boot!';
            }
        }
    }

    showComponentGuide(comp) {
        if (this.guideHintText) {
            this.guideHintText.textContent = comp.hintEn;
        }
    }

    attemptInstall(compId, targetSlotId) {
        const comp = PC_COMPONENTS[compId];
        if (!comp || this.installedParts.has(compId)) return;

        // Check prerequisites first for clearer feedback
        if (comp.prereq && !this.installedParts.has(comp.prereq)) {
            this.mistakes++;
            this.streak = 0;
            this.updateComboHUD();
            this.soundEngine.playError();
            this.showToast('Install the CPU first before mounting the Cooler!', true);
            return;
        }

        // Check if correct slot
        if (comp.targetSlot !== targetSlotId) {
            this.mistakes++;
            this.streak = 0;
            this.updateComboHUD();
            this.soundEngine.playError();
            this.flashSlotError(targetSlotId);
            this.showToast(`Wrong slot for ${comp.shortName}! Drop it on the pulsing slot.`, true);
            return;
        }

        // Success install!
        this.installedParts.add(compId);
        this.streak++;
        this.updateComboHUD();
        this.removeSlotHighlights();

        const slotEl = document.getElementById(targetSlotId);

        if (compId === 'cpu') {
            this.soundEngine.playLever();
            slotEl.classList.add('filled');
            slotEl.innerHTML = `<div class="installed-visual">${comp.svg}</div>`;
            const coolerSlot = document.getElementById('slot-cooler');
            if (coolerSlot) coolerSlot.classList.add('available');
        } else if (compId === 'cooler') {
            // Auto-apply visual thermal paste dot first, then snap cooler!
            this.soundEngine.playPaste();
            const pasteSlot = document.getElementById('slot-paste');
            if (pasteSlot) {
                pasteSlot.classList.add('filled');
                pasteSlot.innerHTML = `<div class="installed-visual" style="display:flex;align-items:center;justify-content:center;"><div class="paste-dot-anim"></div></div>`;
            }
            slotEl.classList.add('available', 'filled');
            setTimeout(() => {
                this.soundEngine.playSnap();
                slotEl.innerHTML = `<div class="installed-visual">${comp.svg}</div>`;
            }, 220);
        } else if (compId === 'psu') {
            this.soundEngine.playSnap();
            slotEl.classList.add('filled');
            slotEl.innerHTML = `<div class="installed-visual">${comp.svg}</div>`;
            // Auto-route glowing braided power cables
            setTimeout(() => {
                const cableRoute = document.getElementById('power-cable-route-lines');
                if (cableRoute) cableRoute.classList.add('active-cables');
                const atxHeader = document.getElementById('atx-power-header');
                if (atxHeader) atxHeader.classList.add('connected');
            }, 200);
        } else {
            this.soundEngine.playSnap();
            slotEl.classList.add('filled');
            slotEl.innerHTML = `<div class="installed-visual">${comp.svg}</div>`;
        }

        // Compact 1-line fun fact toast
        this.showToast(comp.funFactEn, false);

        // Update Inventory Card
        const cardEl = document.getElementById(`card-${compId}`);
        if (cardEl) {
            cardEl.classList.remove('selected');
            cardEl.classList.add('installed');
        }

        this.selectedPartId = null;
        this.updateHUD();
        this.updateStepGuidance();

        // Check if all parts installed
        if (this.installedParts.size === this.totalComponents) {
            this.enablePowerSwitch();
        }
    }

    flashSlotError(slotId) {
        const slot = document.getElementById(slotId);
        if (slot) {
            slot.style.borderColor = '#ef4444';
            slot.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.8)';
            setTimeout(() => {
                slot.style.borderColor = '';
                slot.style.boxShadow = '';
            }, 600);
        }
    }

    updateHUD() {
        const count = this.installedParts.size;
        const percent = Math.round((count / this.totalComponents) * 100);
        if (this.progressFill) this.progressFill.style.width = `${percent}%`;
        if (this.progressText) this.progressText.textContent = `${count} / ${this.totalComponents}`;

        const playerHUD = document.getElementById('hud-player-name');
        if (playerHUD) playerHUD.textContent = this.playerName;
    }

    enablePowerSwitch() {
        if (this.powerBtn) {
            this.powerBtn.classList.add('ready-to-power');
            this.powerBtn.title = 'Power on & boot PC';
        }
        if (this.powerStatusText) {
            this.powerStatusText.textContent = 'READY TO POWER ON!';
            this.powerStatusText.style.color = '#00f3ff';
        }
        this.updateStepGuidance();
    }

    powerOnPC() {
        if (this.installedParts.size < this.totalComponents || this.isPowered) return;
        this.isPowered = true;
        clearInterval(this.timerInterval);

        // Sound switch
        this.soundEngine.playPowerSwitch();

        if (this.powerBtn) {
            this.powerBtn.classList.remove('ready-to-power', 'guided-pulse');
            this.powerBtn.classList.add('active-on');
        }
        if (this.powerStatusText) {
            this.powerStatusText.textContent = 'SYSTEM BOOTING...';
            this.powerStatusText.style.color = '#10b981';
        }

        // Activate chassis fans and RGB strip
        const pcCase = document.querySelector('.pc-case-frame');
        if (pcCase) pcCase.classList.add('powered-on');
        const rgbStrips = document.querySelectorAll('.case-rgb-strip');
        rgbStrips.forEach(s => s.classList.add('powered'));

        if (this.guideHintText) {
            this.guideHintText.textContent = '⚡ Powering up... Running Motherboard POST check!';
        }

        // Continuous fan hum
        this.soundEngine.startFan();

        // Snappy Motherboard Diagnostic Q-LED POST Sequence
        const qledSequence = [
            { id: 'qled-cpu', testTime: 180, passTime: 480 },
            { id: 'qled-dram', testTime: 520, passTime: 820 },
            { id: 'qled-vga', testTime: 860, passTime: 1160 },
            { id: 'qled-boot', testTime: 1200, passTime: 1500 }
        ];

        qledSequence.forEach(q => {
            this.scheduleBoot(() => {
                const el = document.getElementById(q.id);
                if (el) {
                    el.classList.add('testing');
                    this.soundEngine.playRelay();
                }
            }, q.testTime);

            this.scheduleBoot(() => {
                const el = document.getElementById(q.id);
                if (el) {
                    el.classList.remove('testing');
                    el.classList.add('passed');
                    this.soundEngine.playRelay();
                }
            }, q.passTime);
        });

        // Transition to Boot Screen after Diagnostic LEDs finish (1.75s)
        this.scheduleBoot(() => {
            this.startBootSequence();
        }, 1750);
    }

    openInspectModal(comp) {
        this.soundEngine.playClick();
        const modal = document.getElementById('inspect-modal');
        const visual = document.getElementById('inspect-visual');
        const cat = document.getElementById('inspect-category');
        const title = document.getElementById('inspect-name');
        const desc = document.getElementById('inspect-desc');
        const table = document.getElementById('inspect-specs-table');
        const btnInstall = document.getElementById('btn-inspect-install');

        if (!modal) return;

        cat.textContent = comp.category;
        title.textContent = comp.name;
        desc.textContent = comp.educational;
        visual.innerHTML = comp.svg;

        // Render specs
        table.innerHTML = '';
        if (comp.specs) {
            comp.specs.forEach(s => {
                const tr = document.createElement('tr');
                tr.innerHTML = `<td>${s.label}:</td><td>${s.val}</td>`;
                table.appendChild(tr);
            });
        }

        // Install button inside modal
        btnInstall.onclick = () => {
            this.closeInspectModal();
            this.attemptInstall(comp.id, comp.targetSlot);
        };

        if (this.installedParts.has(comp.id)) {
            btnInstall.style.display = 'none';
        } else {
            btnInstall.style.display = 'block';
        }

        modal.classList.add('open');
    }

    closeInspectModal() {
        this.soundEngine.playClick();
        const modal = document.getElementById('inspect-modal');
        if (modal) modal.classList.remove('open');
    }

    startBootSequence() {
        this.switchScreen('boot');
        this.biosTerminal.innerHTML = '';
        document.getElementById('bios-terminal').style.display = 'flex';
        const win11Stage = document.getElementById('win11-boot-stage');
        const win11Welcome = document.getElementById('win11-welcome-stage');
        const startMenu = document.getElementById('win11-start-menu');
        if (win11Stage) win11Stage.style.display = 'none';
        if (win11Welcome) win11Welcome.style.display = 'none';
        if (startMenu) startMenu.classList.remove('open');
        if (this.cyberDesktop) this.cyberDesktop.style.display = 'none';

        const welcomeUser = document.getElementById('win11-welcome-user');
        if (welcomeUser) welcomeUser.textContent = this.playerName;
        const startUser = document.getElementById('start-menu-user');
        if (startUser) startUser.textContent = this.playerName;

        const logs = [
            { text: '[ UEFI / BIOS POST v4.8 ]', delay: 80, ok: false },
            { text: '[ OK ] CPU: 8-Core @ 4.80 GHz Turbo', delay: 280, ok: true },
            { text: '[ OK ] RAM: 16GB Dual-Channel DDR4-3200', delay: 480, ok: true },
            { text: '[ OK ] SSD: NVMe Gen4 1TB (7,450 MB/s)', delay: 680, ok: true },
            { text: '[ OK ] GPU: PCIe 4.0 x16 12GB GDDR6', delay: 880, ok: true },
            { text: '[ OK ] PSU: +12.06V / +5.01V Rails Stable', delay: 1080, ok: true },
            { text: '>>> LOADING WINDOWS 11 BOOT MANAGER...', delay: 1320, ok: true }
        ];

        logs.forEach(item => {
            this.scheduleBoot(() => {
                const line = document.createElement('div');
                line.className = `bios-log-line ${item.ok ? 'ok' : ''}`;
                line.textContent = item.text;
                this.biosTerminal.appendChild(line);
                setTimeout(() => line.classList.add('show'), 25);
            }, item.delay);
        });

        // Stage 1 end: Classic BIOS POST Beep
        this.scheduleBoot(() => {
            this.soundEngine.playBiosBeep();
        }, 1450);

        // Stage 2: Authentic Windows 11 Logo + Ring Boot Screen
        this.scheduleBoot(() => {
            document.getElementById('bios-terminal').style.display = 'none';
            if (win11Stage) win11Stage.style.display = 'flex';
        }, 1750);

        // Stage 3: Windows 11 Welcome / Sign-in Screen + Startup Chime
        this.scheduleBoot(() => {
            if (win11Stage) win11Stage.style.display = 'none';
            if (win11Welcome) win11Welcome.style.display = 'flex';
            this.soundEngine.playWin11Startup();
        }, 3250);

        // Stage 4: Windows 11 Bloom Desktop + Live Telemetry & Benchmark
        this.scheduleBoot(() => {
            if (win11Welcome) win11Welcome.style.display = 'none';
            if (this.cyberDesktop) {
                this.cyberDesktop.style.display = 'flex';

                const now = new Date();
                const clockEl = document.getElementById('os-live-clock');
                if (clockEl) {
                    clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                }
                const dateEl = document.getElementById('os-live-date');
                if (dateEl) {
                    dateEl.textContent = now.toLocaleDateString();
                }

                this.runBenchmarkSimulation();
            }
        }, 4650);
    }

    runBenchmarkSimulation() {
        const fpsEl = document.getElementById('bench-fps');
        const cpuTempEl = document.getElementById('tele-cpu-temp');
        let temp = 38.4;
        let count = 0;

        clearInterval(this.benchInterval);
        this.benchInterval = setInterval(() => {
            count++;
            const jitter = (Math.random() * 4 - 2).toFixed(1);
            if (fpsEl) fpsEl.textContent = `${(165.4 + parseFloat(jitter)).toFixed(1)} FPS`;

            if (temp < 61.5) {
                temp += 2.8;
                if (cpuTempEl) cpuTempEl.textContent = `${temp.toFixed(1)}°C`;
            }

            if (count > 25) {
                clearInterval(this.benchInterval);
                this.benchInterval = null;
                const statusBadge = document.getElementById('bench-status');
                if (statusBadge) {
                    statusBadge.textContent = 'STRESS TEST: 100% PASSED (OPTIMAL)';
                    statusBadge.style.color = '#10b981';
                    statusBadge.style.borderColor = '#10b981';
                }
            }
        }, 150);
    }

    showResultsScreen() {
        this.clearBootTimers();
        this.soundEngine.stopFan();
        this.finishGame(true);
    }

    finishGame(isSuccess) {
        clearInterval(this.timerInterval);
        this.switchScreen('results');

        // Score calculation:
        // Base 1000 + TimeLeft bonus (5 pts per sec) - Mistakes (50 pts per mistake)
        let timeBonus = this.gameMode === 'free' ? 100 : Math.max(0, this.timeLeft * 6);
        let mistakePenalty = this.mistakes * 50;
        let finalScore = isSuccess ? Math.max(200, 1000 + timeBonus - mistakePenalty) : Math.max(100, (this.installedParts.size * 100) - mistakePenalty);
        this.score = finalScore;

        const timeTaken = this.gameMode === 'free'
            ? Math.max(1, Math.round((Date.now() - this.startTimestamp) / 1000))
            : Math.max(1, this.totalDuration - this.timeLeft);

        // Update result elements
        const scoreValEl = document.getElementById('res-score-val');
        const resNameEl = document.getElementById('res-player-name');
        const resTimeEl = document.getElementById('res-time-taken');
        const resAccEl = document.getElementById('res-accuracy');
        const resStarsEl = document.getElementById('res-stars');

        if (scoreValEl) scoreValEl.textContent = this.score;
        if (resNameEl) resNameEl.textContent = this.playerName;
        if (resTimeEl) resTimeEl.textContent = `${timeTaken}s`;
        if (resAccEl) resAccEl.textContent = `${Math.max(0, 100 - (this.mistakes * 10))}%`;

        // Stars
        if (resStarsEl) {
            if (this.score >= 1350) resStarsEl.textContent = '⭐⭐⭐ MASTER BUILDER';
            else if (this.score >= 1000) resStarsEl.textContent = '⭐⭐ EXPERT BUILDER';
            else resStarsEl.textContent = '⭐ NOVICE BUILDER';
        }

        // Save score to Backend / LocalStorage
        this.saveScore(this.playerName, this.score, timeTaken, this.gameMode, isSuccess ? 'SUCCESS' : 'INCOMPLETE');
        this.fetchLeaderboard();
    }

    async saveScore(name, score, timeTaken, mode, status) {
        const payload = {
            action: 'save_score',
            player_name: name,
            score: score,
            time_taken: timeTaken,
            difficulty: mode.toUpperCase(),
            status: status
        };

        // Always save to LocalStorage for safety and instant rendering
        try {
            const localScores = JSON.parse(localStorage.getItem('pc_builder_scores') || '[]');
            localScores.push({
                player_name: name,
                score: score,
                time_taken: timeTaken,
                difficulty: mode.toUpperCase(),
                status: status,
                date_formatted: 'Just now'
            });
            localScores.sort((a, b) => b.score - a.score);
            localStorage.setItem('pc_builder_scores', JSON.stringify(localScores.slice(0, 20)));
        } catch(e) {}

        // Try PHP API
        try {
            await fetch('api.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
        } catch(e) {
            console.log('Using local fallback for scores');
        }
    }

    async fetchLeaderboard() {
        const tableBody = document.getElementById('leaderboard-tbody');
        if (!tableBody) return;
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:#94a3b8;">Loading scores...</td></tr>';

        let list = [];

        try {
            const res = await fetch('api.php?action=get_leaderboard');
            const data = await res.json();
            if (data.success && data.data && data.data.length > 0) {
                list = data.data;
            } else {
                throw new Error('Fallback needed');
            }
        } catch(e) {
            // Load from LocalStorage
            list = JSON.parse(localStorage.getItem('pc_builder_scores') || '[]');
        }

        if (list.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:#94a3b8;">No scores yet. Be the first to build!</td></tr>';
            return;
        }

        tableBody.innerHTML = '';
        list.slice(0, 10).forEach((entry, idx) => {
            const tr = document.createElement('tr');
            let badgeClass = '';
            if (idx === 0) badgeClass = 'rank-1';
            else if (idx === 1) badgeClass = 'rank-2';
            else if (idx === 2) badgeClass = 'rank-3';

            tr.innerHTML = `
                <td><span class="rank-badge ${badgeClass}">${idx + 1}</span></td>
                <td><strong>${entry.player_name}</strong></td>
                <td style="color:#00f3ff; font-family:var(--font-mono); font-weight:bold;">${entry.score} XP</td>
                <td>${entry.time_taken}s</td>
            `;
            tableBody.appendChild(tr);
        });
    }

    resetChassisVisuals() {
        document.querySelectorAll('.assembly-slot').forEach(slot => {
            slot.classList.remove('filled', 'active-target', 'available');
            const comp = Object.values(PC_COMPONENTS).find(c => c.targetSlot === slot.id);
            slot.innerHTML = `<span class="slot-label">${comp ? (comp.slotPlaceholder || comp.shortName) : 'SLOT'}</span>`;
        });

        const pasteSlot = document.getElementById('slot-paste');
        if (pasteSlot) {
            pasteSlot.classList.remove('available', 'filled');
            pasteSlot.innerHTML = '';
        }

        const coolerSlot = document.getElementById('slot-cooler');
        if (coolerSlot) coolerSlot.classList.remove('available', 'filled');

        const cableRoute = document.getElementById('power-cable-route-lines');
        if (cableRoute) cableRoute.classList.remove('active-cables');

        const atxHeader = document.getElementById('atx-power-header');
        if (atxHeader) atxHeader.classList.remove('connected');

        // Reset Q-LEDs & chassis power visuals
        document.querySelectorAll('.q-led').forEach(led => {
            led.classList.remove('testing', 'passed');
        });
        const pcCase = document.querySelector('.pc-case-frame');
        if (pcCase) pcCase.classList.remove('powered-on');
        document.querySelectorAll('.case-rgb-strip').forEach(s => s.classList.remove('powered'));

        if (this.powerBtn) {
            this.powerBtn.classList.remove('ready-to-power', 'active-on', 'guided-pulse');
            this.powerBtn.title = 'Complete assembly to power on';
        }
        if (this.powerStatusText) {
            this.powerStatusText.textContent = 'OFFLINE (PARTS INCOMPLETE)';
            this.powerStatusText.style.color = '#94a3b8';
        }
        const biosTerm = document.getElementById('bios-terminal');
        if (biosTerm) biosTerm.style.display = 'flex';
        const win11Stage = document.getElementById('win11-boot-stage');
        if (win11Stage) win11Stage.style.display = 'none';
        const win11Welcome = document.getElementById('win11-welcome-stage');
        if (win11Welcome) win11Welcome.style.display = 'none';
        const startMenu = document.getElementById('win11-start-menu');
        if (startMenu) startMenu.classList.remove('open');
        if (this.cyberDesktop) this.cyberDesktop.style.display = 'none';
    }

    resetGame() {
        this.soundEngine.playClick();
        this.clearBootTimers();
        this.soundEngine.stopFan();
        this.switchScreen('lobby');
    }
}

// Instantiate on DOM load
window.addEventListener('DOMContentLoaded', () => {
    window.game = new PCBuilderGame();
});
