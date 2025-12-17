export enum View {
  DASHBOARD = 'DASHBOARD',
  TERMINAL = 'TERMINAL',
  FILES = 'FILES',
  LOGS = 'LOGS',
  SERVICES = 'SERVICES',
  APPS = 'APPS',
  GENERIC_TOOL = 'GENERIC_TOOL',
  SETTINGS = 'SETTINGS',
  USERS = 'USERS',
  SSL_MANAGER = 'SSL_MANAGER'
}

export interface HostingPackage {
  id: string;
  name: string;
  diskSpace: string; // e.g. "10GB"
  bandwidth: string; // e.g. "100GB"
  maxDomains: number;
}

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'user';
  packageId?: string; // Links to HostingPackage
  status: 'active' | 'suspended';
  created: string;
}

export interface ServerStats {
  cpu: number;
  memory: number;
  disk: number;
  networkUp: number;
  networkDown: number;
  uptime: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  service: string;
  message: string;
}

export interface ServiceItem {
  name: string;
  status: 'running' | 'stopped' | 'failed';
  uptime: string;
  cpu: number;
  memory: number;
}

export interface FileItem {
  name: string;
  type: 'file' | 'folder';
  size: string;
  permissions: string;
  modified: string;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
  isCommand?: boolean;
}