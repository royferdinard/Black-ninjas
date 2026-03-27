# 🛡️ Defense Capsule - Military Threat Detection System

A comprehensive web-based defense system for detecting and neutralizing external and internal threats including aircraft, drones, missiles, and nuclear weapons.

## Features

### 📡 Radar Display
- Real-time 2D radar visualization showing the defense capsule and detected threats
- Detection range indicators (External and Internal)
- Grid overlay for spatial reference
- Distance markers and threat position tracking

### 🎯 Threat Detection
Detects four types of threats:
- **✈️ Aircraft** - Fast-moving external threats
- **🚁 Drones** - Internal/external aerial threats
- **🚀 Missiles** - High-speed incoming projectiles
- **☢️ Nuclear** - Critical mass-destruction threats

### ⚙️ Defense Systems
1. **AI Detection System** - Enables/disables threat identification
2. **Missile Launch System** - Active weapon deployment
3. **Energy Shield** - Defensive barrier protection

### 🎮 Control Panel
- **Detection Range Sliders**: Adjust external (2000-10000 km) and internal (500-5000 km) detection parameters
- **Threat Filters**: Toggle specific threat type detection
- **System Controls**: Enable/disable individual defense systems
- **Defense Actions**:
  - ENGAGE ALL THREATS - Launch missiles against all detected threats
  - ACTIVATE SHIELD - Deploy energy shield to absorb incoming threats
  - LAUNCH EMP BLAST - Disable all drones with electromagnetic pulse

### 📊 Threat Management
- Real-time threat list sorted by distance from capsule
- Threat information display:
  - Threat type and classification
  - Distance from capsule (km)
  - Current health/integrity percentage
  - Speed and heading information
- Automatic threat removal when neutralized or escaped

### 📋 System Monitoring
- **Status Bar**: Shows system status, threat level, and active threat count
- **Threat Level Indicator**: LOW, MEDIUM, HIGH, CRITICAL based on proximity
- **System Log**: Records all system events and actions with timestamps

## How to Use

1. **Open the System**
   - Open `index.html` in a web browser
   - System activates automatically in ready mode

2. **Generate Threats**
   - Click "Generate Threats" to start simulating detected threats
   - Threats will appear randomly from external and internal zones

3. **Monitor Detection**
   - View threats on the radar display in real-time
   - Check the "Detected Threats" panel for detailed information
   - Monitor threat level changes on the status bar

4. **Defend the Capsule**
   - Use "ENGAGE ALL THREATS" to deploy missiles
   - Activate "SHIELD" to create a protective barrier
   - Use "EMP BLAST" specifically for drone threats

5. **Adjust Parameters**
   - Modify detection ranges with sliders
   - Toggle threat type filters to focus on specific threats
   - Enable/disable individual systems as needed

6. **Monitor Operations**
   - Check the system log for real-time event tracking
   - View updated threat list and details
   - Monitor threat levels and distances

## System Architecture

### Threat Zones
- **External Zone**: 2000-10000 km range (aircraft, missiles approaching from outside)
- **Internal Zone**: 500-2000 km range (breached drones, infiltration threats)
- **Danger Zone**: <500 km (imminent threat, critical proximity)

### Threat Types & Characteristics
| Type | Speed | Acceleration | Detection Color |
|------|-------|--------------|-----------------|
| Aircraft | Medium | Low | Cyan (#00d4ff) |
| Drone | Low-Med | Low | Green (#00ff00) |
| Missile | Fast | High | Orange (#ffb000) |
| Nuclear | Med-Fast | Medium | Red (#ff3333) |

## Visual Indicators

- **Green Circle**: Defense Capsule with protective shield
- **Colored Dots**: Individual detected threats
- **Detection Rings**: External (green) and Internal (yellow) detection boundaries
- **Threat Lines**: Connections showing threat trajectories
- **Color Codes**: 
  - Status: Green (Active), Red (Critical)
  - Threat Level: Green (Low) → Yellow (Medium) → Red (High) → Blinking Red (Critical)

## Keyboard Controls
- All controls available via graphical interface
- No keyboard shortcuts required

## Browser Compatibility
- Chrome/Chromium (Recommended)
- Firefox
- Edge
- Safari (Limited support for some CSS features)

## Performance
- Optimized for real-time rendering with Canvas API
- Supports multiple simultaneous threat tracking
- Smooth 60 FPS radar updates

## Development Notes

### Key Classes
- `DefenseSystem`: Main system controller managing threats and rendering

### Main Functions
- `createThreat()`: Generate new threats at specified parameters
- `updateThreats()`: Update threat positions and states
- `drawRadar()`: Render the radar display
- `engageAllThreats()`: Deploy defensive weapons
- `activateShield()`: Enable protective barrier
- `launchEMP()`: Launch EMP against drones

### Event Listeners
- Radar controls (toggle, generate, clear)
- System toggles (AI, Missiles, Shield)
- Parameter adjustments (detection ranges)
- Defense actions (engage, shield, EMP)

## Future Enhancements
- [ ] Multi-layer defense strategy AI
- [ ] Threat prediction algorithms
- [ ] Advanced weapon systems (lasers, railguns)
- [ ] Multiple base defense network
- [ ] Historical tracking and statistics
- [ ] Sound effects and notifications
- [ ] Mobile optimization
- [ ] Network integration for team coordination

## Notes
This is a simulation system designed for demonstration and educational purposes. All threat scenarios are randomized and fictional.

---

**Version**: 1.0  
**Created**: 2026  
**Status**: 🟢 All Systems Operational
