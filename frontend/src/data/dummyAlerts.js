export const alerts = [
  {
    id: 'ALERT-001',
    satelliteId: 'SAT-001',
    satelliteName: 'Sentinel-Alpha',
    type: 'collision',
    severity: 'critical',
    timestamp: '2026-02-21T10:45:00Z',
    description: 'Potential collision detected with space debris. Immediate evasive maneuver required.',
    riskLevel: 92,
    status: 'active',
    estimatedImpactTime: '45 minutes',
  },
  {
    id: 'ALERT-002',
    satelliteId: 'SAT-007',
    satelliteName: 'Vigilant-Eta',
    type: 'trajectory',
    severity: 'critical',
    timestamp: '2026-02-21T10:30:00Z',
    description: 'Trajectory deviation detected. Satellite entered unplanned orbital path.',
    riskLevel: 88,
    status: 'active',
    estimatedImpactTime: '2 hours',
  },
  {
    id: 'ALERT-003',
    satelliteId: 'SAT-006',
    satelliteName: 'Phoenix-Zeta',
    type: 'communication',
    severity: 'warning',
    timestamp: '2026-02-21T10:15:00Z',
    description: 'Intermittent signal loss detected. Communication system experiencing anomalies.',
    riskLevel: 74,
    status: 'active',
    estimatedImpactTime: 'N/A',
  },
  {
    id: 'ALERT-004',
    satelliteId: 'SAT-003',
    satelliteName: 'Defender-Gamma',
    type: 'proximity',
    severity: 'warning',
    timestamp: '2026-02-21T09:50:00Z',
    description: 'Close proximity with foreign satellite detected at 580km altitude.',
    riskLevel: 68,
    status: 'monitoring',
    estimatedImpactTime: '4 hours',
  },
  {
    id: 'ALERT-005',
    satelliteId: 'SAT-002',
    satelliteName: 'Guardian-Beta',
    type: 'system',
    severity: 'info',
    timestamp: '2026-02-21T09:20:00Z',
    description: 'Routine system diagnostic completed. All systems nominal.',
    riskLevel: 45,
    status: 'resolved',
    estimatedImpactTime: 'N/A',
  },
  {
    id: 'ALERT-006',
    satelliteId: 'SAT-008',
    satelliteName: 'Horizon-Theta',
    type: 'maintenance',
    severity: 'info',
    timestamp: '2026-02-21T08:45:00Z',
    description: 'Scheduled maintenance window approaching. Systems check required.',
    riskLevel: 35,
    status: 'scheduled',
    estimatedImpactTime: 'N/A',
  },
  {
    id: 'ALERT-007',
    satelliteId: 'SAT-004',
    satelliteName: 'Watcher-Delta',
    type: 'environmental',
    severity: 'info',
    timestamp: '2026-02-21T08:10:00Z',
    description: 'Solar flare activity detected. Minor impact on communication systems expected.',
    riskLevel: 28,
    status: 'monitoring',
    estimatedImpactTime: 'N/A',
  },
  {
    id: 'ALERT-008',
    satelliteId: 'SAT-005',
    satelliteName: 'Shield-Epsilon',
    type: 'operational',
    severity: 'info',
    timestamp: '2026-02-21T07:30:00Z',
    description: 'Satellite successfully completed orbital adjustment maneuver.',
    riskLevel: 15,
    status: 'resolved',
    estimatedImpactTime: 'N/A',
  },
];

export const getAlertsBySeverity = (severity) => {
  return alerts.filter(alert => alert.severity === severity);
};

export const getActiveAlerts = () => {
  return alerts.filter(alert => alert.status === 'active');
};

export const getCriticalAlerts = () => {
  return alerts.filter(alert => alert.severity === 'critical');
};

export const getAlertById = (id) => {
  return alerts.find(alert => alert.id === id);
};
