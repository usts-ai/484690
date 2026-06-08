export interface Client {
  id: string;
  name: string;
  avatar: string;
  status: 'actif' | 'en_attente' | 'archivé';
  lastSession: string;
  progress: number;
  specialty: string;
}

export interface KpiData {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  color: string;
}

export interface ChartPoint {
  label: string;
  value: number;
}

export interface Document {
  id: string;
  title: string;
  type: string;
  date: string;
  status: 'généré' | 'en_cours' | 'brouillon';
}

export interface Activity {
  id: string;
  action: string;
  client: string;
  time: string;
  icon: string;
}

export const kpis: KpiData[] = [
  { label: 'Clients actifs', value: '128', change: '+12%', trend: 'up', color: '#98FF98' },
  { label: 'Documents générés', value: '342', change: '+28%', trend: 'up', color: '#ADD8E6' },
  { label: 'Sessions ce mois', value: '89', change: '+8%', trend: 'up', color: '#E6E6FA' },
  { label: 'Taux de satisfaction', value: '96%', change: '+3%', trend: 'up', color: '#98FF98' },
];

export const clientsActivity: ChartPoint[] = [
  { label: 'Jan', value: 45 },
  { label: 'Fév', value: 52 },
  { label: 'Mar', value: 48 },
  { label: 'Avr', value: 67 },
  { label: 'Mai', value: 72 },
  { label: 'Juin', value: 89 },
];

export const documentsGenerated: ChartPoint[] = [
  { label: 'Lun', value: 12 },
  { label: 'Mar', value: 18 },
  { label: 'Mer', value: 15 },
  { label: 'Jeu', value: 22 },
  { label: 'Ven', value: 28 },
  { label: 'Sam', value: 8 },
  { label: 'Dim', value: 5 },
];

export const recentClients: Client[] = [
  {
    id: '1',
    name: 'Sophie Martin',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    status: 'actif',
    lastSession: 'Il y a 2h',
    progress: 78,
    specialty: 'Thérapie cognitive',
  },
  {
    id: '2',
    name: 'Thomas Dubois',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    status: 'actif',
    lastSession: 'Hier',
    progress: 65,
    specialty: 'Coaching bien-être',
  },
  {
    id: '3',
    name: 'Marie Lefebvre',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    status: 'en_attente',
    lastSession: 'Il y a 3j',
    progress: 42,
    specialty: 'Nutrition holistique',
  },
  {
    id: '4',
    name: 'Lucas Bernard',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    status: 'actif',
    lastSession: 'Aujourd\'hui',
    progress: 91,
    specialty: 'Sophrologie',
  },
];

export const documents: Document[] = [
  { id: '1', title: 'Bilan de suivi - Sophie M.', type: 'Rapport', date: '08/06/2026', status: 'généré' },
  { id: '2', title: 'Plan de soins personnalisé', type: 'Plan', date: '07/06/2026', status: 'généré' },
  { id: '3', title: 'Consentement éclairé', type: 'Légal', date: '07/06/2026', status: 'en_cours' },
  { id: '4', title: 'Évaluation initiale - Thomas D.', type: 'Évaluation', date: '06/06/2026', status: 'brouillon' },
];

export const activities: Activity[] = [
  { id: '1', action: 'Document généré', client: 'Sophie Martin', time: '10:32', icon: '📄' },
  { id: '2', action: 'Nouvelle session', client: 'Lucas Bernard', time: '09:15', icon: '✨' },
  { id: '3', action: 'Dossier mis à jour', client: 'Thomas Dubois', time: '08:45', icon: '📋' },
  { id: '4', action: 'Rappel envoyé', client: 'Marie Lefebvre', time: 'Hier', icon: '🔔' },
];

export const navItems = [
  { id: 'overview', label: 'Vue d\'ensemble', icon: '◉' },
  { id: 'clients', label: 'Dossiers clients', icon: '◎' },
  { id: 'documents', label: 'Documents', icon: '▣' },
  { id: 'decision', label: 'Aide à la décision', icon: '◈' },
];

export const decisionInsights = [
  {
    title: 'Suivi recommandé',
    description: '3 clients nécessitent une relance cette semaine selon leur progression.',
    priority: 'haute',
    color: '#98FF98',
  },
  {
    title: 'Optimisation documents',
    description: 'Les rapports de suivi peuvent être automatisés pour gagner 2h par semaine.',
    priority: 'moyenne',
    color: '#ADD8E6',
  },
  {
    title: 'Tendance positive',
    description: 'Le taux de complétion des plans de soins a augmenté de 15% ce mois.',
    priority: 'info',
    color: '#E6E6FA',
  },
];
