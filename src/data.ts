import { NavItem, ProblemCard, PhilosophyCard, MechatronicNode, MissionCard, ComparisonItem, ProjectInfo, ModulePayload } from './types';

export const navItems: NavItem[] = [
  { label: 'Overview', href: '#overview' },
  { label: 'Concept', href: '#concept' },
  { label: 'Design', href: '#design' },
  { label: 'System', href: '#system' },
  { label: 'Missions', href: '#missions' },
  { label: 'Comparison', href: '#comparison' },
  { label: 'Contact', href: '#contact' }
];

export const problemCards: ProblemCard[] = [
  {
    id: 'human-risk',
    title: 'Human Risk',
    description: 'Manual operations can expose people to unsafe and unpredictable water conditions.',
    iconName: 'ShieldAlert',
    image: '/card-human-risk.png'
  },
  {
    id: 'high-cost',
    title: 'High Cost',
    description: 'Traditional inspections require boats, fuel, personnel, and repeated field operations.',
    iconName: 'DollarSign',
    image: '/card-high-cost.png'
  },
  {
    id: 'environmental-impact',
    title: 'Environmental Impact',
    description: 'Fuel-powered operations may increase emissions, noise, and disturbance to aquatic environments.',
    iconName: 'Droplet',
    image: '/card-environmental-impact.png'
  }
];

export const conceptPoints = [
  'Compact platform for small and medium-scale missions',
  'Modular structure for different payloads',
  'Suitable for inspection, monitoring, research, and observation',
  'Designed for stable and reliable water surface performance'
];

export const philosophyCards = [
  {
    id: 'stability',
    title: 'Stability',
    description: 'A catamaran hull provides balanced operation on water, supporting camera and sensor-based missions with improved stability.',
    accentText: 'Dual-hull hydrodynamics'
  },
  {
    id: 'simplicity',
    title: 'Simplicity',
    description: 'A dual-motor layout enables differential thrust control without requiring a complex rudder mechanism.',
    accentText: 'Zero-rudder actuation'
  },
  {
    id: 'modularity',
    title: 'Modularity',
    description: 'The platform can be adapted with different sensors, payloads, and mission modules for various operational needs.',
    accentText: 'Plug-and-play architecture'
  }
];

// Nodes in our mechatronic system diagram
export const systemNodes: MechatronicNode[] = [
  {
    id: 'remote',
    label: 'Operator Remote Controller',
    type: 'operator',
    description: 'Allows remote manual piloting, mission overrides, and real-time sensor visualization.'
  },
  {
    id: 'comm',
    label: 'Communication Module',
    type: 'module',
    description: 'Bridges raw RF, WiFi, or cellular telemetry back to the ground control station.'
  },
  {
    id: 'mcu',
    label: 'Main Control Board',
    type: 'controller',
    description: 'The core processing unit interpreting navigational vectors, telemetry packets, and feedback loops.'
  },
  {
    id: 'driver',
    label: 'Motor Drivers',
    type: 'output',
    description: 'High-current H-bridge drivers regulating power flow based on software thrust demands.'
  },
  {
    id: 'motors',
    label: 'Left & Right Motors',
    type: 'output',
    description: 'Brushless dual thrusters providing direct differential drive and instant vector maneuvering.'
  }
];

export const systemSensors: MechatronicNode[] = [
  { id: 'gps', label: 'GPS Receiver', type: 'sensor', description: 'Tracks absolute geolocational coordinates for mission waypoints.' },
  { id: 'imu', label: 'IMU (Inertial Unit)', type: 'sensor', description: 'Monitors real-time pitch, roll, and heading changes for stabilization.' },
  { id: 'camera', label: 'HD Optical Camera', type: 'sensor', description: 'Streams first-person low-latency optical video feed.' },
  { id: 'payload', label: 'Payload Sensor Stack', type: 'sensor', description: 'Interacts with mission-specific probes and modular monitoring payloads.' }
];

export const systemFeatureBlocks = [
  { title: 'Catamaran Hull Design', description: 'Symmetric dual-hull catamaran geometry minimizing hydro-drag and guaranteeing maximum roll resistance, providing a stable sensor platform.' },
  { title: 'Dual Motor Propulsion', description: 'Positioned low on each stern for direct underwater momentum, operating brushless marine thrusters with protective casing.' },
  { title: 'Differential Thrust Control', description: 'Translates turn demands into opposing rotational RPM profiles, enabling zero-turn radius maneuverability without moving mechanical surfaces.' },
  { title: 'Communication Module', description: 'Maintains consistent telemetry links over long ranges, handling both real-time commands and automated failsafes.' },
  { title: 'Main Control Board', description: 'Leverages low-power microcontrollers to implement PID heading holds, GPS waypoint following, and battery status reporting.' },
  { title: 'Sensor Integration System', description: 'Fuses high-rate IMU angles, GPS locations, and physical payloads with sub-millisecond precision for accurate spatial sampling.' }
];

export const missionCards: MissionCard[] = [
  {
    id: 'environmental',
    title: 'Environmental Monitoring',
    description: 'Supports water surface observation and environmental data collection missions.',
    specDetails: ['Multiparameter water quality mapping', 'Algal bloom tracking', 'Temperature profile sweeps']
  },
  {
    id: 'inspection',
    title: 'Harbor & Marina Inspection',
    description: 'Enables remote inspection in narrow, crowded, or hard-to-access water areas.',
    specDetails: ['Seawall cracks detection', 'Hull integrity screening', 'Mooring line verification']
  },
  {
    id: 'research',
    title: 'Research & Education',
    description: 'Provides a flexible platform for academic studies, prototyping, and engineering education.',
    specDetails: ['Autonomous navigation studies', 'Oceanography data gathering', 'Mechatronic systems testing']
  },
  {
    id: 'remote-obs',
    title: 'Remote Observation',
    description: 'Allows safer monitoring without requiring direct human presence on the water.',
    specDetails: ['Low-light safety patrols', 'Marina search & survey', 'Live visual surveillance feeds']
  }
];

export const traditionalOps: ComparisonItem[] = [
  { id: 't1', text: 'Requires onboard personnel' },
  { id: 't2', text: 'Uses boats and fuel' },
  { id: 't3', text: 'Higher field workload' },
  { id: 't4', text: 'Increased safety risk' },
  { id: 't5', text: 'Limited access in narrow areas' }
];

export const usvOps: ComparisonItem[] = [
  { id: 'u1', text: 'Remotely operated' },
  { id: 'u2', text: 'Compact electric platform' },
  { id: 'u3', text: 'Repeatable mission capability' },
  { id: 'u4', text: 'Reduced human risk' },
  { id: 'u5', text: 'Better access to confined water zones' }
];

export const projectInfo: ProjectInfo[] = [
  { label: 'Project Type', value: 'Unmanned Surface Vehicle' },
  { label: 'Focus Area', value: 'Smart Water Surface Operations' },
  { label: 'System Type', value: 'Compact Modular Catamaran Platform' },
  { label: 'Application Areas', value: 'Inspection, Monitoring, Research, Remote Observation' }
];

export const modularPayloads: ModulePayload[] = [
  {
    id: 'env',
    name: 'EcoSense Probe Stack',
    description: 'Designed for ecological sweeps and deep water quality telemetry mapping.',
    sensors: ['Optical pH Probe', 'Dissolved Oxygen Sensor', 'Conductivity Tracker', 'Turbidity Meter'],
    powerConsumption: '12V @ 250mA',
    primaryUse: 'Environmental Monitoring'
  },
  {
    id: 'inspect',
    name: 'OptiTrace Patrol Module',
    description: 'Optically optimized array with micro-LiDAR for marine assets surveying.',
    sensors: ['HD Zoom Camera', 'Solid-State LiDAR', 'Ultrasonic Ranging Sonar', 'PTZ Gimbal'],
    powerConsumption: '12V @ 850mA',
    primaryUse: 'Harbor & Marina Inspection'
  },
  {
    id: 'hydro',
    name: 'Bathymetric Survey Rig',
    description: 'Ultrasonic sounder bundle for ocean floor depth mapping and sub-surface profiling.',
    sensors: ['Active Sub-Bottom Sounder', 'Single-Beam Echo Sounder', 'Water Depth Transducer'],
    powerConsumption: '12V @ 600mA',
    primaryUse: 'Research & Education'
  },
  {
    id: 'thermal',
    name: 'Sentinel Infrared Array',
    description: 'Passive thermal array for night reconnaissance and safety sweeps.',
    sensors: ['FLIR LWIR Thermal Camera', 'Dual-Band RF Transceiver', 'High-Intensity LED Searchlight'],
    powerConsumption: '12V @ 1.1A',
    primaryUse: 'Remote Observation'
  }
];
