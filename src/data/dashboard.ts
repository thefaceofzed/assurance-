import type { DashboardKpi, Filiale } from '../types';
import { filiales } from './filiales';

export const dashboardKpis: DashboardKpi[] = [
  {
    id: 'contrats',
    label: 'Contrats actifs',
    value: '171',
    trend: 'up',
    delta: '+8.5%',
    secondary: 'vs. trimestre précédent'
  },
  {
    id: 'sinistres',
    label: 'Sinistres en cours',
    value: '24',
    trend: 'down',
    delta: '-3 cas',
    secondary: 'sur 30 jours glissants'
  },
  {
    id: 'prime',
    label: 'Prime totale',
    value: '9.74 M MAD',
    trend: 'up',
    delta: '+620 k MAD',
    secondary: 'YTD'
  },
  {
    id: 'taux-reglement',
    label: 'Taux de règlement',
    value: '86%',
    trend: 'up',
    delta: '+4 pts',
    secondary: 'vs. objectif 2024'
  }
];

export const sinistresTrend = [
  { mois: 'Jan', sinistres: 18, regles: 10 },
  { mois: 'Fév', sinistres: 22, regles: 12 },
  { mois: 'Mar', sinistres: 19, regles: 14 },
  { mois: 'Avr', sinistres: 25, regles: 16 },
  { mois: 'Mai', sinistres: 23, regles: 18 },
  { mois: 'Jun', sinistres: 28, regles: 20 },
  { mois: 'Jul', sinistres: 32, regles: 22 },
  { mois: 'Aoû', sinistres: 30, regles: 25 },
  { mois: 'Sep', sinistres: 27, regles: 23 }
];

export const primeRepartition = filiales.map((filiale: Filiale) => ({
  name: filiale.code,
  value: filiale.stats.primeTotale
}));
