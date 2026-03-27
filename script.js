// ========================================
// DEFENSE CAPSULE - THREAT DETECTION SYSTEM
// ========================================

class DefenseSystem {
    constructor() {
        this.threats = [];
        this.radarActive = true;
        this.threatGenerationActive = false;
        this.canvas = document.getElementById('radarCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.capsuleX = this.canvas.width / 2;
        this.capsuleY = this.canvas.height / 2;
        this.capsuleRadius = 30;
        
        this.config = {
            externalDetectionRange: 5000,
            internalDetectionRange: 2000,
            aiSystemActive: true,
            missileLaunchActive: true,
            shieldSystemActive: true,
            threatFilters: {
                plane: true,
                drone: true,
                missile: true,
                nuclear: true
            }
        };

        this.threatTypes = {
            plane: { emoji: '✈️', speed: 2, acceleration: 0.3, color: '#00d4ff' },
            drone: { emoji: '🚁', speed: 1.5, acceleration: 0.2, color: '#00ff00' },
            missile: { emoji: '🚀', speed: 3.5, acceleration: 0.5, color: '#ffb000' },
            nuclear: { emoji: '☢️', speed: 2.5, acceleration: 0.4, color: '#ff3333' }
        };

        this.init();
    }

    init() {
        this.attachEventListeners();
        this.startRadarLoop();
        this.addLogEntry('System initialized and ready', 'info');
    }

    attachEventListeners() {
        document.getElementById('toggleRadar').addEventListener('click', () => this.toggleRadar());
        document.getElementById('toggleThreats').addEventListener('click', () => this.toggleThreatGeneration());
        document.getElementById('clearThreats').addEventListener('click', () => this.clearAllThreats());
        
        document.getElementById('extRange').addEventListener('change', (e) => {
            this.config.externalDetectionRange = parseInt(e.target.value);
            document.getElementById('extRangeValue').textContent = e.target.value;
        });
        
        document.getElementById('intRange').addEventListener('change', (e) => {
            this.config.internalDetectionRange = parseInt(e.target.value);
            document.getElementById('intRangeValue').textContent = e.target.value;
        });

        document.getElementById('aiSystem').addEventListener('change', (e) => {
            this.config.aiSystemActive = e.target.checked;
            this.addLogEntry(`AI Detection System: ${e.target.checked ? 'ONLINE' : 'OFFLINE'}`, 'warning');
        });

        document.getElementById('missileLaunch').addEventListener('change', (e) => {
            this.config.missileLaunchActive = e.target.checked;
            this.addLogEntry(`Missile Launch System: ${e.target.checked ? 'ARMED' : 'DISARMED'}`, 'warning');
        });

        document.getElementById('shieldSystem').addEventListener('change', (e) => {
            this.config.shieldSystemActive = e.target.checked;
            this.addLogEntry(`Energy Shield: ${e.target.checked ? 'ACTIVATED' : 'DEACTIVATED'}`, 'warning');
        });

        document.querySelectorAll('.threat-checkbox').forEach(cb => {
            cb.addEventListener('change', (e) => {
                this.config.threatFilters[e.target.dataset.type] = e.target.checked;
            });
        });

        document.getElementById('engageAll').addEventListener('click', () => this.engageAllThreats());
        document.getElementById('activateShield').addEventListener('click', () => this.activateShield());
        document.getElementById('launchEMP').addEventListener('click', () => this.launchEMP());
    }

    toggleRadar() {
        this.radarActive = !this.radarActive;
        document.getElementById('toggleRadar').textContent = `Radar: ${this.radarActive ? 'ON' : 'OFF'}`;
        this.addLogEntry(`Radar System: ${this.radarActive ? 'ACTIVATED' : 'DEACTIVATED'}`, 'warning');
    }

    toggleThreatGeneration() {
        this.threatGenerationActive = !this.threatGenerationActive;
        if (this.threatGenerationActive) {
            this.addLogEntry('Threat generation started - Simulating detected threats', 'danger');
            this.startThreatGeneration();
        } else {
            this.addLogEntry('Threat generation stopped', 'info');
        }
    }

    startThreatGeneration() {
        if (!this.threatGenerationActive) return;

        const threatTypeKeys = Object.keys(this.threatTypes);
        const randomType = threatTypeKeys[Math.floor(Math.random() * threatTypeKeys.length)];
        const isInternal = Math.random() > 0.6; // 40% chance internal

        this.createThreat(randomType, isInternal);

        setTimeout(() => this.startThreatGeneration(), 2000 + Math.random() * 3000);
    }

    createThreat(type, isInternal = false) {
        if (!this.config.threatFilters[type]) return;

        const angle = Math.random() * Math.PI * 2;
        const range = isInternal 
            ? Math.random() * this.config.internalDetectionRange * 0.2 + 300
            : this.config.externalDetectionRange * (0.5 + Math.random() * 0.5);

        const threat = {
            id: Date.now() + Math.random(),
            type: type,
            x: this.capsuleX + Math.cos(angle) * range,
            y: this.capsuleY + Math.sin(angle) * range,
            velocityX: Math.cos(angle) * -this.threatTypes[type].speed,
            velocityY: Math.sin(angle) * -this.threatTypes[type].speed,
            distance: range,
            detectedTime: Date.now(),
            isInternal: isInternal,
            heading: angle,
            health: 100
        };

        this.threats.push(threat);
        this.addLogEntry(`${this.threatTypes[type].emoji} NEW THREAT DETECTED: ${type.toUpperCase()} (${isInternal ? 'INTERNAL' : 'EXTERNAL'})`, 'danger');
    }

    updateThreats() {
        this.threats = this.threats.filter(threat => {
            // Update position
            threat.x += threat.velocityX;
            threat.y += threat.velocityY;

            // Add some acceleration
            threat.velocityX *= 1 + this.threatTypes[threat.type].acceleration * 0.01;
            threat.velocityY *= 1 + this.threatTypes[threat.type].acceleration * 0.01;

            // Calculate distance from capsule
            const dx = threat.x - this.capsuleX;
            const dy = threat.y - this.capsuleY;
            threat.distance = Math.sqrt(dx * dx + dy * dy);

            // Remove threat if too far or arrived at capsule
            if (threat.distance > this.config.externalDetectionRange * 1.5 || threat.distance < 10) {
                if (threat.distance < 10) {
                    this.addLogEntry(`🔥 THREAT IMPACT: ${this.threatTypes[threat.type].emoji} REACHED CAPSULE!`, 'danger');
                }
                return false;
            }

            return true;
        });
    }

    drawRadar() {
        // Clear canvas
        this.ctx.fillStyle = '#0a0e27';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw grid
        this.drawGrid();

        // Draw detection ranges
        this.drawDetectionRanges();

        // Draw defense capsule
        this.drawCapsule();

        // Draw threats
        this.drawThreats();

        // Draw UI overlays
        this.drawUIOverlay();
    }

    drawGrid() {
        this.ctx.strokeStyle = 'rgba(0, 255, 0, 0.1)';
        this.ctx.lineWidth = 1;
        const gridSize = 50;

        for (let i = 0; i <= this.canvas.width; i += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(i, 0);
            this.ctx.lineTo(i, this.canvas.height);
            this.ctx.stroke();

            this.ctx.beginPath();
            this.ctx.moveTo(0, i);
            this.ctx.lineTo(this.canvas.width, i);
            this.ctx.stroke();
        }
    }

    drawDetectionRanges() {
        // External detection range
        this.ctx.strokeStyle = 'rgba(0, 255, 0, 0.2)';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(this.capsuleX, this.capsuleY, this.config.externalDetectionRange / 10, 0, Math.PI * 2);
        this.ctx.stroke();

        // Internal detection range
        this.ctx.strokeStyle = 'rgba(255, 255, 0, 0.3)';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(this.capsuleX, this.capsuleY, this.config.internalDetectionRange / 10, 0, Math.PI * 2);
        this.ctx.stroke();

        // Danger zone
        this.ctx.strokeStyle = 'rgba(255, 0, 0, 0.4)';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.arc(this.capsuleX, this.capsuleY, 50, 0, Math.PI * 2);
        this.ctx.stroke();
    }

    drawCapsule() {
        // Shield effect
        if (this.config.shieldSystemActive) {
            const shieldRadius = this.capsuleRadius + 15;
            this.ctx.strokeStyle = 'rgba(0, 255, 255, 0.3)';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(this.capsuleX, this.capsuleY, shieldRadius, 0, Math.PI * 2);
            this.ctx.stroke();
        }

        // Capsule body
        this.ctx.fillStyle = '#00ff00';
        this.ctx.beginPath();
        this.ctx.arc(this.capsuleX, this.capsuleY, this.capsuleRadius, 0, Math.PI * 2);
        this.ctx.fill();

        // Capsule glow
        this.ctx.strokeStyle = '#00ff00';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(this.capsuleX, this.capsuleY, this.capsuleRadius, 0, Math.PI * 2);
        this.ctx.stroke();

        // Capsule icon
        this.ctx.fillStyle = '#000';
        this.ctx.font = '20px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('⬤', this.capsuleX, this.capsuleY);
    }

    drawThreats() {
        this.threats.forEach(threat => {
            const scaledX = threat.x / 10;
            const scaledY = threat.y / 10;

            // Draw threat line from capsule to threat
            this.ctx.strokeStyle = `${this.threatTypes[threat.type].color}40`;
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.moveTo(this.capsuleX, this.capsuleY);
            this.ctx.lineTo(scaledX, scaledY);
            this.ctx.stroke();

            // Draw threat circle
            this.ctx.fillStyle = this.threatTypes[threat.type].color;
            this.ctx.beginPath();
            this.ctx.arc(scaledX, scaledY, 8, 0, Math.PI * 2);
            this.ctx.fill();

            // Draw threat glow
            this.ctx.strokeStyle = this.threatTypes[threat.type].color;
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(scaledX, scaledY, 8, 0, Math.PI * 2);
            this.ctx.stroke();

            // Draw threat heading
            const headingScale = 15;
            const endX = scaledX + Math.cos(threat.heading) * headingScale;
            const endY = scaledY + Math.sin(threat.heading) * headingScale;
            this.ctx.strokeStyle = this.threatTypes[threat.type].color;
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.moveTo(scaledX, scaledY);
            this.ctx.lineTo(endX, endY);
            this.ctx.stroke();
        });
    }

    drawUIOverlay() {
        // Draw distance markers
        this.ctx.fillStyle = 'rgba(0, 255, 0, 0.5)';
        this.ctx.font = '10px Arial';
        this.ctx.textAlign = 'right';

        const ranges = [
            { range: this.config.externalDetectionRange / 10, label: 'EXT', color: '#00ff00' },
            { range: this.config.internalDetectionRange / 10, label: 'INT', color: '#ffff00' }
        ];

        ranges.forEach(r => {
            this.ctx.fillStyle = r.color;
            this.ctx.fillText(r.label, this.capsuleX + r.range + 10, 30);
        });

        // Draw timestamp
        const timestamp = new Date().toLocaleTimeString();
        this.ctx.fillStyle = '#00ff00';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`T: ${timestamp}`, 10, 20);

        // Draw threat count
        this.ctx.fillText(`THREATS: ${this.threats.length}`, 10, this.canvas.height - 10);
    }

    updateThreatUI() {
        const threatListElement = document.getElementById('threatList');
        document.getElementById('activeThreatCount').textContent = this.threats.length;

        if (this.threats.length === 0) {
            threatListElement.innerHTML = '<p class="no-threats">No active threats detected</p>';
            return;
        }

        // Sort threats by distance
        const sortedThreats = [...this.threats].sort((a, b) => a.distance - b.distance);

        threatListElement.innerHTML = sortedThreats.map(threat => `
            <div class="threat-item ${threat.type}">
                <div class="threat-item-header">
                    <span>${this.threatTypes[threat.type].emoji} ${threat.type.toUpperCase()}</span>
                    <span>${threat.isInternal ? '🔴 INTERNAL' : '🟡 EXTERNAL'}</span>
                </div>
                <div class="threat-item-details">
                    <div>Distance: ${Math.round(threat.distance)} km</div>
                    <div>Health: ${threat.health.toFixed(1)}%</div>
                    <div>Speed: ${Math.round(Math.sqrt(threat.velocityX ** 2 + threat.velocityY ** 2) * 100)} km/h</div>
                    <div>Heading: ${(threat.heading * 180 / Math.PI).toFixed(1)}°</div>
                </div>
            </div>
        `).join('');

        this.updateThreatLevel();
    }

    updateThreatLevel() {
        let threatLevel = 'LOW';
        let levelColor = 'threat-low';

        const criticalThreats = this.threats.filter(t => t.distance < 500).length;
        const warningThreats = this.threats.filter(t => t.distance < 2000).length;

        if (criticalThreats > 0) {
            threatLevel = 'CRITICAL';
            levelColor = 'threat-critical';
        } else if (warningThreats > 2) {
            threatLevel = 'HIGH';
            levelColor = 'threat-high';
        } else if (warningThreats > 0) {
            threatLevel = 'MEDIUM';
            levelColor = 'threat-medium';
        }

        const element = document.getElementById('threatLevel');
        element.textContent = threatLevel;
        element.className = levelColor;
    }

    updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { hour12: false });
        document.getElementById('lastUpdate').textContent = timeString;
    }

    addLogEntry(message, type = 'info') {
        const logContent = document.getElementById('alertLog');
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        const timestamp = new Date().toLocaleTimeString();
        entry.textContent = `[${timestamp}] ${message}`;
        logContent.insertBefore(entry, logContent.firstChild);

        // Keep log to last 50 entries
        while (logContent.children.length > 50) {
            logContent.removeChild(logContent.lastChild);
        }
    }

    clearAllThreats() {
        this.threats = [];
        this.addLogEntry('All threats cleared from system', 'info');
    }

    engageAllThreats() {
        if (!this.config.aiSystemActive || !this.config.missileLaunchActive) {
            this.addLogEntry('⚠️ Cannot engage: Required systems are offline', 'warning');
            return;
        }

        if (this.threats.length === 0) {
            this.addLogEntry('No threats to engage', 'info');
            return;
        }

        const threatCount = this.threats.length;
        this.threats.forEach(threat => {
            threat.health -= 30;
        });

        this.threats = this.threats.filter(t => t.health > 0);
        this.addLogEntry(`🔥 MISSILES LAUNCHED: ${threatCount} threats engaged - ${this.threats.length} remaining`, 'danger');
    }

    activateShield() {
        if (!this.config.shieldSystemActive) {
            this.addLogEntry('Shield system is offline', 'warning');
            return;
        }

        this.threats.forEach(threat => {
            threat.health -= 10;
        });

        this.threats = this.threats.filter(t => t.health > 0);
        this.addLogEntry('⚡ ENERGY SHIELD ACTIVATED - absorbing incoming threats', 'danger');
    }

    launchEMP() {
        if (!this.config.missileLaunchActive) {
            this.addLogEntry('Missile system is offline', 'warning');
            return;
        }

        const droneThreats = this.threats.filter(t => t.type === 'drone').length;
        this.threats = this.threats.filter(t => t.type !== 'drone');
        this.addLogEntry(`💥 EMP BLAST DEPLOYED: ${droneThreats} drone(s) neutralized`, 'danger');
    }

    startRadarLoop() {
        const loop = () => {
            if (this.radarActive) {
                this.updateThreats();
                this.drawRadar();
                this.updateThreatUI();
            }
            this.updateClock();
            requestAnimationFrame(loop);
        };
        loop();
    }
}

// Initialize system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.defenseSystem = new DefenseSystem();
});
