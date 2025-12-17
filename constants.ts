import { LogEntry, ServiceItem, FileItem } from './types';

export const INITIAL_LOGS: LogEntry[] = [
  { id: '1', timestamp: '2023-10-27 10:15:22', level: 'ERROR', service: 'nginx', message: 'worker_connections are not enough' },
  { id: '2', timestamp: '2023-10-27 10:14:55', level: 'INFO', service: 'sshd', message: 'Accepted password for root from 192.168.1.50 port 54322 ssh2' },
  { id: '3', timestamp: '2023-10-27 10:12:10', level: 'WARN', service: 'mysql', message: 'Aborted connection 1042 to db: \'unconnected\' user: \'root\' host: \'localhost\' (Got an error reading communication packets)' },
  { id: '4', timestamp: '2023-10-27 09:55:01', level: 'INFO', service: 'systemd', message: 'Started Apache Web Server.' },
  { id: '5', timestamp: '2023-10-27 09:50:00', level: 'ERROR', service: 'kernel', message: 'Out of memory: Kill process 1234 (node) score 890 or sacrifice child' },
];

export const INITIAL_SERVICES: ServiceItem[] = [
  { name: 'nginx', status: 'running', uptime: '4d 12h', cpu: 1.2, memory: 128 },
  { name: 'mysql', status: 'running', uptime: '12d 4h', cpu: 5.4, memory: 1024 },
  { name: 'docker', status: 'running', uptime: '15d 1h', cpu: 2.1, memory: 512 },
  { name: 'ufw', status: 'stopped', uptime: '-', cpu: 0, memory: 0 },
  { name: 'fail2ban', status: 'failed', uptime: '1h', cpu: 0, memory: 10 },
];

export const MOCK_FILES: FileItem[] = [
  { name: 'var', type: 'folder', size: '-', permissions: 'drwxr-xr-x', modified: 'Oct 25 10:00' },
  { name: 'etc', type: 'folder', size: '-', permissions: 'drwxr-xr-x', modified: 'Oct 21 09:12' },
  { name: 'home', type: 'folder', size: '-', permissions: 'drwxr-xr-x', modified: 'Oct 20 14:22' },
  { name: 'config.json', type: 'file', size: '2.4 KB', permissions: '-rw-r--r--', modified: 'Oct 27 11:00' },
  { name: 'server.log', type: 'file', size: '14 MB', permissions: '-rw-r-----', modified: 'Oct 27 11:30' },
  { name: '.env', type: 'file', size: '400 B', permissions: '-rw-------', modified: 'Oct 26 16:45' },
];
