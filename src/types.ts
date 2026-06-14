export interface NavItem {
  label: string;
  href: string;
}

export interface ProblemCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
  image?: string;
}

export interface ProductConceptPoint {
  id: string;
  text: string;
}

export interface PhilosophyCard {
  id: string;
  title: string;
  description: string;
  accentText: string;
}

export interface MechatronicNode {
  id: string;
  label: string;
  type: 'operator' | 'module' | 'controller' | 'output' | 'sensor';
  description: string;
}

export interface MissionCard {
  id: string;
  title: string;
  description: string;
  specDetails: string[];
}

export interface ComparisonItem {
  id: string;
  text: string;
}

export interface ProjectInfo {
  label: string;
  value: string;
}

export interface ModulePayload {
  id: string;
  name: string;
  description: string;
  sensors: string[];
  powerConsumption: string;
  primaryUse: string;
}
