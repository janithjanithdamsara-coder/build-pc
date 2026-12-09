/**
 * components.js - Photorealistic 3D Hardware Component Definitions & Spec Sheets
 */
const PC_COMPONENTS = {
    cpu: {
        id: 'cpu',
        step: 1,
        name: 'CPU',
        shortName: 'CPU',
        slotPlaceholder: 'CPU SOCKET',
        category: 'Processor',
        targetSlot: 'slot-cpu',
        prereq: null,
        hintEn: 'Drop the CPU into the LGA Socket',
        funFactEn: '8-Core 4.8GHz brain locked in!',
        educational: 'Performs billions of logic & arithmetic operations per second under a nickel-plated copper heatspreader.',
        specs: [
            { label: 'Cores / Threads', val: '8 Cores / 16 Threads' },
            { label: 'Boost Clock', val: '4.8 GHz Turbo' },
            { label: 'Socket', val: 'LGA 1700' },
            { label: 'TDP / Cache', val: '125W • 32MB L3' }
        ],
        svg: `
        <svg viewBox="0 0 160 160" class="comp-svg photoreal-svg">
            <defs>
                <filter id="metalShadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity="0.6"/>
                </filter>
                <linearGradient id="cpuGreenPCB" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#064e3b"/>
                    <stop offset="50%" stop-color="#022c22"/>
                    <stop offset="100%" stop-color="#011b15"/>
                </linearGradient>
                <linearGradient id="nickelLid" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#f8fafc"/>
                    <stop offset="25%" stop-color="#e2e8f0"/>
                    <stop offset="50%" stop-color="#94a3b8"/>
                    <stop offset="75%" stop-color="#cbd5e1"/>
                    <stop offset="100%" stop-color="#64748b"/>
                </linearGradient>
                <linearGradient id="goldCornerPin" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#fef08a"/>
                    <stop offset="100%" stop-color="#ca8a04"/>
                </linearGradient>
            </defs>
            <!-- High-Density Multi-Layer PCB Substrate -->
            <rect x="14" y="14" width="132" height="132" rx="6" fill="url(#cpuGreenPCB)" stroke="#10b981" stroke-width="1.5" filter="url(#metalShadow)"/>
            
            <!-- PCB Gold Contact Pads & Test Points -->
            <g fill="#fbbf24" opacity="0.85">
                <circle cx="24" cy="40" r="2.2"/><circle cx="24" cy="52" r="2.2"/><circle cx="24" cy="64" r="2.2"/>
                <circle cx="24" cy="76" r="2.2"/><circle cx="24" cy="88" r="2.2"/><circle cx="24" cy="100" r="2.2"/>
                <circle cx="24" cy="112" r="2.2"/><circle cx="24" cy="124" r="2.2"/>
                <circle cx="136" cy="40" r="2.2"/><circle cx="136" cy="52" r="2.2"/><circle cx="136" cy="64" r="2.2"/>
                <circle cx="136" cy="76" r="2.2"/><circle cx="136" cy="88" r="2.2"/><circle cx="136" cy="100" r="2.2"/>
                <circle cx="136" cy="112" r="2.2"/><circle cx="136" cy="124" r="2.2"/>
                <!-- SMD Capacitors Array -->
                <rect x="34" y="20" width="4" height="7" rx="1" fill="#ca8a04"/>
                <rect x="42" y="20" width="4" height="7" rx="1" fill="#ca8a04"/>
                <rect x="114" y="20" width="4" height="7" rx="1" fill="#ca8a04"/>
                <rect x="122" y="20" width="4" height="7" rx="1" fill="#ca8a04"/>
            </g>

            <!-- Keying Notches for foolproof orientation -->
            <path d="M14 48 C 20 48, 20 56, 14 56 Z" fill="#090d16"/>
            <path d="M14 104 C 20 104, 20 112, 14 112 Z" fill="#090d16"/>
            <path d="M146 48 C 140 48, 140 56, 146 56 Z" fill="#090d16"/>
            <path d="M146 104 C 140 104, 140 112, 146 112 Z" fill="#090d16"/>

            <!-- Integrated Heat Spreader (IHS) Base Wing -->
            <rect x="30" y="30" width="100" height="100" rx="8" fill="#475569" opacity="0.5"/>
            <!-- Nickel-Plated Copper Cap -->
            <rect x="34" y="34" width="92" height="92" rx="6" fill="url(#nickelLid)" stroke="#ffffff" stroke-width="1.8" filter="url(#metalShadow)"/>
            <!-- Bevel Rim Edge -->
            <rect x="40" y="40" width="80" height="80" rx="4" fill="none" stroke="#64748b" stroke-width="1.2" opacity="0.6"/>

            <!-- Laser Etched Authenticity Markings -->
            <text x="80" y="62" font-size="8.5" font-family="'Orbitron', sans-serif" fill="#1e293b" text-anchor="middle" font-weight="900" letter-spacing="1.5">OCTA-CORE</text>
            <text x="80" y="74" font-size="7" font-family="'JetBrains Mono', monospace" fill="#334155" text-anchor="middle" font-weight="700">TURBO 4.80 GHz</text>
            <text x="80" y="86" font-size="5.5" font-family="'JetBrains Mono', monospace" fill="#475569" text-anchor="middle">LGA 1700 • 32MB CACHE</text>
            <text x="80" y="97" font-size="4.8" font-family="'JetBrains Mono', monospace" fill="#64748b" text-anchor="middle">SERIAL: SN-9482751-XG</text>
            <!-- 2D DataMatrix Security QR Pattern -->
            <rect x="68" y="103" width="24" height="15" fill="#1e293b" rx="1"/>
            <rect x="71" y="105" width="4" height="4" fill="#ffffff"/>
            <rect x="85" y="105" width="4" height="4" fill="#ffffff"/>
            <rect x="78" y="110" width="5" height="4" fill="#ffffff"/>

            <!-- Pin 1 Golden Alignment Triangle Indicator -->
            <polygon points="18,18 28,18 18,28" fill="url(#goldCornerPin)" stroke="#b45309" stroke-width="0.8"/>
        </svg>`
    },
    cooler: {
        id: 'cooler',
        step: 2,
        name: 'CPU Cooler',
        shortName: 'CPU Cooler',
        slotPlaceholder: 'COOLER',
        category: 'Cooling Unit',
        targetSlot: 'slot-cooler',
        prereq: 'cpu',
        hintEn: 'Mount the Cooler over CPU (auto-applies thermal paste)',
        funFactEn: 'Thermal paste applied & 6-heatpipe cooler mounted!',
        educational: 'Thermal paste fills microscopic gaps while 6 copper heatpipes & PWM fan pull heat away from the CPU.',
        specs: [
            { label: 'Heatpipes', val: '6x 6mm Sintered Copper' },
            { label: 'Fan Speed', val: '600 - 1,800 RPM (PWM)' },
            { label: 'Max Airflow', val: '72.5 CFM' },
            { label: 'Noise Level', val: '24.2 dBA (Quiet)' }
        ],
        svg: `
        <svg viewBox="0 0 160 160" class="comp-svg photoreal-svg">
            <defs>
                <linearGradient id="finShineStack" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#64748b"/>
                    <stop offset="50%" stop-color="#334155"/>
                    <stop offset="100%" stop-color="#1e293b"/>
                </linearGradient>
                <linearGradient id="copperGleam" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#c2410c"/>
                    <stop offset="40%" stop-color="#fdba74"/>
                    <stop offset="70%" stop-color="#ea580c"/>
                    <stop offset="100%" stop-color="#9a3412"/>
                </linearGradient>
                <radialGradient id="fanHubLight" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#00f3ff"/>
                    <stop offset="60%" stop-color="#3b82f6"/>
                    <stop offset="100%" stop-color="#0f172a"/>
                </radialGradient>
            </defs>
            <!-- Aluminum Fin Stack Block -->
            <rect x="20" y="24" width="120" height="114" rx="6" fill="url(#finShineStack)" stroke="#94a3b8" stroke-width="1.8" filter="url(#metalShadow)"/>
            <!-- Stamped Aluminum Heat Dissipation Fins (High Density) -->
            <g stroke="#1e293b" stroke-width="1.5">
                <line x1="20" y1="34" x2="140" y2="34"/><line x1="20" y1="42" x2="140" y2="42"/>
                <line x1="20" y1="50" x2="140" y2="50"/><line x1="20" y1="58" x2="140" y2="58"/>
                <line x1="20" y1="66" x2="140" y2="66"/><line x1="20" y1="74" x2="140" y2="74"/>
                <line x1="20" y1="82" x2="140" y2="82"/><line x1="20" y1="90" x2="140" y2="90"/>
                <line x1="20" y1="98" x2="140" y2="98"/><line x1="20" y1="106" x2="140" y2="106"/>
                <line x1="20" y1="114" x2="140" y2="114"/><line x1="20" y1="122" x2="140" y2="122"/>
            </g>
            <!-- 6x Copper Heatpipe Caps protruding from top -->
            <g>
                <ellipse cx="36" cy="22" rx="4.5" ry="3.5" fill="url(#copperGleam)" stroke="#7c2d12" stroke-width="1"/>
                <ellipse cx="54" cy="22" rx="4.5" ry="3.5" fill="url(#copperGleam)" stroke="#7c2d12" stroke-width="1"/>
                <ellipse cx="72" cy="22" rx="4.5" ry="3.5" fill="url(#copperGleam)" stroke="#7c2d12" stroke-width="1"/>
                <ellipse cx="90" cy="22" rx="4.5" ry="3.5" fill="url(#copperGleam)" stroke="#7c2d12" stroke-width="1"/>
                <ellipse cx="108" cy="22" rx="4.5" ry="3.5" fill="url(#copperGleam)" stroke="#7c2d12" stroke-width="1"/>
                <ellipse cx="126" cy="22" rx="4.5" ry="3.5" fill="url(#copperGleam)" stroke="#7c2d12" stroke-width="1"/>
            </g>
            <!-- 120mm PWM Fluid Dynamic Bearing Fan Assembly -->
            <circle cx="80" cy="80" r="48" fill="#090d16" stroke="#00f3ff" stroke-width="2.5" filter="url(#metalShadow)"/>
            <circle cx="80" cy="80" r="45" fill="none" stroke="#ec4899" stroke-width="1.2" opacity="0.6"/>
            <!-- Rotating Fan Rotor with 9 Aerodynamic Sickle Blades -->
            <g class="fan-rotator" transform-origin="80 80">
                <circle cx="80" cy="80" r="18" fill="url(#fanHubLight)" stroke="#38bdf8" stroke-width="2"/>
                <path d="M80 62 Q98 44 112 56 Q98 74 80 72 Z" fill="#0284c7" opacity="0.95"/>
                <path d="M96 80 Q116 98 104 112 Q86 98 88 80 Z" fill="#0284c7" opacity="0.95"/>
                <path d="M80 98 Q62 116 48 104 Q62 86 80 88 Z" fill="#0284c7" opacity="0.95"/>
                <path d="M64 80 Q44 62 56 48 Q74 62 72 80 Z" fill="#0284c7" opacity="0.95"/>
                <circle cx="80" cy="80" r="6" fill="#0f172a"/>
                <circle cx="80" cy="80" r="3" fill="#00f3ff"/>
            </g>
            <!-- Heavy-Duty Vibration Dampening Rubber Corners -->
            <rect x="22" y="26" width="10" height="10" rx="2" fill="#0f172a" stroke="#475569" stroke-width="1"/>
            <rect x="128" y="26" width="10" height="10" rx="2" fill="#0f172a" stroke="#475569" stroke-width="1"/>
            <rect x="22" y="124" width="10" height="10" rx="2" fill="#0f172a" stroke="#475569" stroke-width="1"/>
            <rect x="128" y="124" width="10" height="10" rx="2" fill="#0f172a" stroke="#475569" stroke-width="1"/>
        </svg>`
    },
    ram: {
        id: 'ram',
        step: 3,
        name: 'RAM (16GB)',
        shortName: '16GB DDR4 RAM',
        slotPlaceholder: 'DIMM SLOTS',
        category: 'System Memory',
        targetSlot: 'slot-ram',
        prereq: null,
        hintEn: 'Snap Dual-Channel RAM into the DIMM slots',
        funFactEn: '16GB Dual-Channel DDR4 clicked in!',
        educational: 'Dual-channel memory doubles memory bus width to 128-bit for faster multitasking and gaming.',
        specs: [
            { label: 'Capacity', val: '16GB (2 x 8GB)' },
            { label: 'Speed', val: 'DDR4 3200 MT/s' },
            { label: 'Latency', val: 'CL16 XMP 2.0' },
            { label: 'Heat Spreader', val: 'Anodized Aluminum' }
        ],
        svg: `
        <svg viewBox="0 0 160 160" class="comp-svg photoreal-svg">
            <defs>
                <linearGradient id="ramAluminum" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#1e1b4b"/>
                    <stop offset="40%" stop-color="#0f172a"/>
                    <stop offset="80%" stop-color="#1e293b"/>
                    <stop offset="100%" stop-color="#090d16"/>
                </linearGradient>
                <linearGradient id="ramRgbBar" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#00f3ff"/>
                    <stop offset="25%" stop-color="#a855f7"/>
                    <stop offset="50%" stop-color="#ec4899"/>
                    <stop offset="75%" stop-color="#3b82f6"/>
                    <stop offset="100%" stop-color="#10b981"/>
                </linearGradient>
            </defs>
            <!-- Module 1 (DIMM Channel A2) -->
            <g transform="translate(24, 10)">
                <!-- PCB -->
                <rect x="0" y="4" width="48" height="138" rx="3" fill="#022c22" stroke="#059669" stroke-width="1.2" filter="url(#metalShadow)"/>
                <!-- Brushed Aluminum Heatshield -->
                <rect x="2" y="14" width="44" height="110" rx="3" fill="url(#ramAluminum)" stroke="#475569" stroke-width="1.5"/>
                <!-- Geometric Cutouts & Lines -->
                <polygon points="6,24 42,24 36,40 6,40" fill="#334155" opacity="0.6"/>
                <polygon points="6,50 42,50 36,66 6,66" fill="#334155" opacity="0.6"/>
                <text x="24" y="90" font-size="7.5" font-family="'Orbitron', sans-serif" fill="#c084fc" text-anchor="middle" transform="rotate(-90 24 90)" font-weight="900" letter-spacing="1">8GB DDR4</text>
                <!-- Frosted ARGB Diffuser Light Bar -->
                <rect x="2" y="4" width="44" height="10" rx="3" fill="url(#ramRgbBar)" filter="drop-shadow(0 0 6px #00f3ff)"/>
                <!-- Gold Edge Connector Pins & Key Notch -->
                <rect x="3" y="132" width="18" height="10" fill="#fbbf24" stroke="#ca8a04" stroke-width="0.8"/>
                <rect x="27" y="132" width="18" height="10" fill="#fbbf24" stroke="#ca8a04" stroke-width="0.8"/>
            </g>
            <!-- Module 2 (DIMM Channel B2) -->
            <g transform="translate(86, 10)">
                <!-- PCB -->
                <rect x="0" y="4" width="48" height="138" rx="3" fill="#022c22" stroke="#059669" stroke-width="1.2" filter="url(#metalShadow)"/>
                <!-- Brushed Aluminum Heatshield -->
                <rect x="2" y="14" width="44" height="110" rx="3" fill="url(#ramAluminum)" stroke="#475569" stroke-width="1.5"/>
                <!-- Geometric Cutouts & Lines -->
                <polygon points="6,24 42,24 36,40 6,40" fill="#334155" opacity="0.6"/>
                <polygon points="6,50 42,50 36,66 6,66" fill="#334155" opacity="0.6"/>
                <text x="24" y="90" font-size="7.5" font-family="'Orbitron', sans-serif" fill="#c084fc" text-anchor="middle" transform="rotate(-90 24 90)" font-weight="900" letter-spacing="1">8GB DDR4</text>
                <!-- Frosted ARGB Diffuser Light Bar -->
                <rect x="2" y="4" width="44" height="10" rx="3" fill="url(#ramRgbBar)" filter="drop-shadow(0 0 6px #ec4899)"/>
                <!-- Gold Edge Connector Pins & Key Notch -->
                <rect x="3" y="132" width="18" height="10" fill="#fbbf24" stroke="#ca8a04" stroke-width="0.8"/>
                <rect x="27" y="132" width="18" height="10" fill="#fbbf24" stroke="#ca8a04" stroke-width="0.8"/>
            </g>
        </svg>`
    },
    ssd: {
        id: 'ssd',
        step: 4,
        name: 'NVMe SSD',
        shortName: '1TB NVMe SSD',
        slotPlaceholder: 'M.2 SSD',
        category: 'High-Speed Storage',
        targetSlot: 'slot-ssd',
        prereq: null,
        hintEn: 'Slide the NVMe SSD into the M.2 slot',
        funFactEn: '7,450 MB/s Gen4 storage mounted!',
        educational: 'Direct PCIe Gen4 x4 lanes deliver ultra-fast OS boot and instant game loading.',
        specs: [
            { label: 'Protocol', val: 'PCIe 4.0 x4 NVMe' },
            { label: 'Form Factor', val: 'M.2 2280 (1TB)' },
            { label: 'Read / Write', val: '7,450 / 6,900 MB/s' },
            { label: 'NAND Type', val: '3D TLC NAND' }
        ],
        svg: `
        <svg viewBox="0 0 160 160" class="comp-svg photoreal-svg">
            <g transform="translate(12, 45)">
                <!-- Matte Black 2280 FR-4 PCB -->
                <rect x="0" y="0" width="136" height="68" rx="4" fill="#090d16" stroke="#10b981" stroke-width="1.8" filter="url(#metalShadow)"/>
                <!-- Brushed Metal Label Foil Heatspreader -->
                <rect x="8" y="6" width="112" height="56" rx="3" fill="#1e293b" stroke="#475569" stroke-width="1"/>
                
                <!-- Nickel-Plated High-Speed PCIe Controller Chip -->
                <rect x="18" y="12" width="26" height="44" rx="2" fill="#475569" stroke="#94a3b8" stroke-width="1.5"/>
                <text x="31" y="36" font-size="6" font-family="'JetBrains Mono', monospace" fill="#ffffff" text-anchor="middle" font-weight="900">GEN4</text>
                
                <!-- 3D TLC NAND Flash Chips -->
                <rect x="52" y="12" width="32" height="44" rx="2" fill="#0f172a" stroke="#10b981" stroke-width="1"/>
                <text x="68" y="32" font-size="5" font-family="'JetBrains Mono', monospace" fill="#6ee7b7" text-anchor="middle" font-weight="bold">512GB</text>
                <text x="68" y="42" font-size="4" font-family="'Courier New', monospace" fill="#94a3b8" text-anchor="middle">3D-NAND</text>

                <rect x="88" y="12" width="32" height="44" rx="2" fill="#0f172a" stroke="#10b981" stroke-width="1"/>
                <text x="104" y="32" font-size="5" font-family="'JetBrains Mono', monospace" fill="#6ee7b7" text-anchor="middle" font-weight="bold">512GB</text>
                <text x="104" y="42" font-size="4" font-family="'Courier New', monospace" fill="#94a3b8" text-anchor="middle">3D-NAND</text>

                <!-- Gold M-Key Edge Connector Fingers with Key Notch -->
                <rect x="128" y="18" width="8" height="32" fill="#fbbf24" stroke="#ca8a04" stroke-width="0.8"/>
                <line x1="131" y1="28" x2="135" y2="28" stroke="#090d16" stroke-width="2.5"/>

                <!-- Semicircular M.2 Mounting Screw Notch -->
                <circle cx="0" cy="34" r="5" fill="#090d16" stroke="#64748b" stroke-width="1.5"/>
                <circle cx="0" cy="34" r="2.5" fill="#cbd5e1"/>
            </g>
        </svg>`
    },
    gpu: {
        id: 'gpu',
        step: 5,
        name: 'Graphics Card',
        shortName: '12GB GPU',
        slotPlaceholder: 'PCIe x16 GPU',
        category: 'Graphics',
        targetSlot: 'slot-gpu',
        prereq: null,
        hintEn: 'Lock the GPU into the PCIe x16 slot',
        funFactEn: '12GB GDDR6 Graphics locked in!',
        educational: 'Dedicated parallel cores & GDDR6 memory render 3D worlds and real-time ray tracing.',
        specs: [
            { label: 'VRAM', val: '12GB GDDR6' },
            { label: 'Cores', val: '4,352 Parallel Cores' },
            { label: 'Interface', val: 'PCIe 4.0 x16' },
            { label: 'Outputs', val: '3x DP 1.4a, 1x HDMI 2.1' }
        ],
        svg: `
        <svg viewBox="0 0 160 160" class="comp-svg photoreal-svg">
            <defs>
                <linearGradient id="gpuArmorShroud" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#334155"/>
                    <stop offset="30%" stop-color="#1e293b"/>
                    <stop offset="70%" stop-color="#0f172a"/>
                    <stop offset="100%" stop-color="#020617"/>
                </linearGradient>
            </defs>
            <!-- Heavy-Duty Stainless Steel Rear I/O Bracket -->
            <rect x="4" y="26" width="10" height="110" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="1.5" filter="url(#metalShadow)"/>
            <rect x="6" y="44" width="6" height="14" fill="#0f172a" rx="1"/>
            <rect x="6" y="66" width="6" height="14" fill="#0f172a" rx="1"/>
            <rect x="6" y="88" width="6" height="14" fill="#0f172a" rx="1"/>

            <!-- Main GPU Shroud Body -->
            <rect x="14" y="34" width="140" height="92" rx="8" fill="url(#gpuArmorShroud)" stroke="#38bdf8" stroke-width="1.8" filter="url(#metalShadow)"/>
            <!-- Brushed Gunmetal Angular Accents -->
            <path d="M22 38 L70 38 L84 54 L22 54 Z" fill="#475569" opacity="0.6"/>
            <path d="M80 38 L146 38 L146 54 L96 54 Z" fill="#475569" opacity="0.6"/>

            <!-- Axial Fan 1 (Left) -->
            <g class="gpu-fan fan-rotator" transform-origin="56 80">
                <circle cx="56" cy="80" r="30" fill="#090d16" stroke="#ec4899" stroke-width="2"/>
                <circle cx="56" cy="80" r="9" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
                <circle cx="56" cy="80" r="3" fill="#00f3ff"/>
                <line x1="56" y1="52" x2="56" y2="108" stroke="#fda4af" stroke-width="3" stroke-linecap="round"/>
                <line x1="28" y1="80" x2="84" y2="80" stroke="#fda4af" stroke-width="3" stroke-linecap="round"/>
                <line x1="36" y1="60" x2="76" y2="100" stroke="#fda4af" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="76" y1="60" x2="36" y2="100" stroke="#fda4af" stroke-width="2.5" stroke-linecap="round"/>
            </g>

            <!-- Axial Fan 2 (Right) -->
            <g class="gpu-fan fan-rotator" transform-origin="114 80">
                <circle cx="114" cy="80" r="30" fill="#090d16" stroke="#ec4899" stroke-width="2"/>
                <circle cx="114" cy="80" r="9" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
                <circle cx="114" cy="80" r="3" fill="#00f3ff"/>
                <line x1="114" y1="52" x2="114" y2="108" stroke="#fda4af" stroke-width="3" stroke-linecap="round"/>
                <line x1="86" y1="80" x2="142" y2="80" stroke="#fda4af" stroke-width="3" stroke-linecap="round"/>
                <line x1="94" y1="60" x2="134" y2="100" stroke="#fda4af" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="134" y1="60" x2="94" y2="100" stroke="#fda4af" stroke-width="2.5" stroke-linecap="round"/>
            </g>

            <!-- 8-Pin PCIe Auxiliary Power Socket on Top Edge -->
            <rect x="124" y="24" width="22" height="10" rx="1" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.5"/>
            <!-- Gold PCIe x16 Connector with Retention Lock Notch -->
            <rect x="30" y="126" width="96" height="10" fill="#fbbf24" stroke="#ca8a04" stroke-width="1"/>
            <line x1="52" y1="126" x2="52" y2="136" stroke="#090d16" stroke-width="3"/>
        </svg>`
    },
    psu: {
        id: 'psu',
        step: 6,
        name: 'Power Supply',
        shortName: '650W Gold PSU',
        slotPlaceholder: 'PSU BAY',
        category: 'Power Unit',
        targetSlot: 'slot-psu',
        prereq: null,
        hintEn: 'Install the PSU to auto-route power cables',
        funFactEn: '650W Gold PSU & braided cables connected!',
        educational: '80 PLUS Gold PSU delivers clean +12V/+5V/+3.3V DC power through sleeved cables.',
        specs: [
            { label: 'Output', val: '650W Continuous' },
            { label: 'Efficiency', val: '80 PLUS Gold (90%)' },
            { label: 'Cables', val: 'Sleeved 24-Pin & 8-Pin PCIe' },
            { label: 'Protections', val: 'OVP, UVP, OCP, SCP' }
        ],
        svg: `
        <svg viewBox="0 0 160 160" class="comp-svg photoreal-svg">
            <defs>
                <linearGradient id="psuSteel" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#334155"/>
                    <stop offset="50%" stop-color="#1e293b"/>
                    <stop offset="100%" stop-color="#090d16"/>
                </linearGradient>
            </defs>
            <!-- Heavy-Gauge Powder-Coated Steel Chassis -->
            <rect x="12" y="28" width="136" height="104" rx="6" fill="url(#psuSteel)" stroke="#facc15" stroke-width="2" filter="url(#metalShadow)"/>
            
            <!-- 120mm FDB Fan Intake Grille -->
            <circle cx="76" cy="80" r="38" fill="#0f172a" stroke="#475569" stroke-width="2.5"/>
            <g class="fan-rotator" transform-origin="76 80">
                <circle cx="76" cy="80" r="12" fill="#1e293b" stroke="#eab308" stroke-width="2"/>
                <line x1="76" y1="44" x2="76" y2="116" stroke="#94a3b8" stroke-width="3"/>
                <line x1="40" y1="80" x2="112" y2="80" stroke="#94a3b8" stroke-width="3"/>
                <line x1="50" y1="54" x2="102" y2="106" stroke="#94a3b8" stroke-width="2.5"/>
                <line x1="102" y1="54" x2="50" y2="106" stroke="#94a3b8" stroke-width="2.5"/>
            </g>

            <!-- 80 Plus Gold Official Badge -->
            <rect x="120" y="38" width="20" height="24" rx="2" fill="#ca8a04" stroke="#fef08a" stroke-width="1.2"/>
            <text x="130" y="50" font-size="5" font-family="'Orbitron', sans-serif" fill="#000000" text-anchor="middle" font-weight="900">80</text>
            <text x="130" y="58" font-size="4" font-family="'Orbitron', sans-serif" fill="#000000" text-anchor="middle" font-weight="bold">GOLD</text>

            <!-- AC Power Rocker Switch & C14 Inlet -->
            <rect x="122" y="70" width="18" height="28" fill="#020617" stroke="#64748b" stroke-width="1.2" rx="2"/>
            <rect x="125" y="104" width="12" height="10" fill="#ef4444" rx="1.5"/>

            <text x="34" y="52" font-size="11" font-family="'Orbitron', sans-serif" fill="#facc15" font-weight="900">650W</text>
        </svg>`
    }
};

window.PC_COMPONENTS = PC_COMPONENTS;
