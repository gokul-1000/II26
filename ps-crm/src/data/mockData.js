// Mock data for PS-CRM Dashboard

export const COMPLAINTS = [
  { id: 'GRV-2024-001', title: 'Broken streetlights on MG Road', category: 'Infrastructure', ward: 'Ward 12', status: 'progress', priority: 'high', sentiment: 'frustrated', sentimentScore: 0.72, date: '2024-03-10', citizen: 'Rajesh Kumar', channel: 'web', department: 'PWD', aiSummary: 'Citizen reports 6 non-functional streetlights causing safety hazard near school zone. High footfall area. Requires urgent attention.', tags: ['safety', 'lighting', 'school-zone'] },
  { id: 'GRV-2024-002', title: 'Water supply disruption for 3 days', category: 'Water & Sanitation', ward: 'Ward 7', status: 'escalated', priority: 'critical', sentiment: 'angry', sentimentScore: 0.91, date: '2024-03-11', citizen: 'Priya Sharma', channel: 'whatsapp', department: 'Water Board', aiSummary: 'Entire street affected by water supply cut for 72+ hours. Multiple households impacted. Pattern indicates pipeline rupture upstream.', tags: ['water', 'urgent', 'multi-household'] },
  { id: 'GRV-2024-003', title: 'Garbage not collected for a week', category: 'Sanitation', ward: 'Ward 3', status: 'open', priority: 'medium', sentiment: 'dissatisfied', sentimentScore: 0.58, date: '2024-03-12', citizen: 'Amit Verma', channel: 'kiosk', department: 'Municipal Corp', aiSummary: 'Garbage accumulation at 3 collection points. Possible health hazard if unaddressed. Sanitation truck route likely needs revision.', tags: ['sanitation', 'health', 'recurring'] },
  { id: 'GRV-2024-004', title: 'Pothole causing accidents near market', category: 'Roads', ward: 'Ward 15', status: 'resolved', priority: 'high', sentiment: 'neutral', sentimentScore: 0.3, date: '2024-03-08', citizen: 'Sunita Patel', channel: 'web', department: 'PWD', aiSummary: 'Large pothole (approx 2ft diameter) in high-traffic commercial zone. 2 accident reports filed. Road patching completed on 12th March.', tags: ['roads', 'safety', 'accident'] },
  { id: 'GRV-2024-005', title: 'Encroachment on public footpath', category: 'Encroachment', ward: 'Ward 9', status: 'pending', priority: 'medium', sentiment: 'frustrated', sentimentScore: 0.65, date: '2024-03-13', citizen: 'Vikram Singh', channel: 'web', department: 'Town Planning', aiSummary: 'Shop owner has extended structure onto public footpath by approximately 4ft. Pedestrians forced onto road. Third complaint on this address.', tags: ['encroachment', 'footpath', 'recurring'] },
  { id: 'GRV-2024-006', title: 'Park lights not working', category: 'Infrastructure', ward: 'Ward 4', status: 'open', priority: 'low', sentiment: 'neutral', sentimentScore: 0.25, date: '2024-03-14', citizen: 'Meena Joshi', channel: 'whatsapp', department: 'Parks Dept', aiSummary: 'Solar-powered park lighting system failure in Nehru Park. Evening usage affected. May require panel inspection.', tags: ['parks', 'lighting'] },
  { id: 'GRV-2024-007', title: 'Open manhole near residential area', category: 'Water & Sanitation', ward: 'Ward 12', status: 'progress', priority: 'critical', sentiment: 'angry', sentimentScore: 0.88, date: '2024-03-13', citizen: 'Rakesh Gupta', channel: 'mobile', department: 'Water Board', aiSummary: 'Uncovered manhole on busy residential street poses extreme safety risk, especially for children. Immediate barricading required.', tags: ['safety', 'manhole', 'critical'] },
  { id: 'GRV-2024-008', title: 'Noise pollution from construction site', category: 'Environment', ward: 'Ward 6', status: 'open', priority: 'low', sentiment: 'dissatisfied', sentimentScore: 0.45, date: '2024-03-14', citizen: 'Anita Reddy', channel: 'web', department: 'Environment', aiSummary: 'Construction work happening past permitted hours (post 10pm). Hospital and school nearby. Noise ordinance violation.', tags: ['noise', 'environment', 'ordinance'] },
];

export const WARDS = [
  { id: 'w1', name: 'Ward 1', healthScore: 82, totalComplaints: 23, resolved: 19, pending: 4, lat: 30.3398, lng: 76.3869, population: 12400, topIssue: 'Roads' },
  { id: 'w2', name: 'Ward 2', healthScore: 91, totalComplaints: 11, resolved: 10, pending: 1, lat: 30.3450, lng: 76.3920, population: 9800, topIssue: 'Sanitation' },
  { id: 'w3', name: 'Ward 3', healthScore: 54, totalComplaints: 45, resolved: 24, pending: 21, lat: 30.3310, lng: 76.3800, population: 18200, topIssue: 'Sanitation' },
  { id: 'w4', name: 'Ward 4', healthScore: 78, totalComplaints: 29, resolved: 22, pending: 7, lat: 30.3500, lng: 76.3750, population: 14600, topIssue: 'Infrastructure' },
  { id: 'w5', name: 'Ward 5', healthScore: 66, totalComplaints: 38, resolved: 25, pending: 13, lat: 30.3250, lng: 76.3950, population: 16900, topIssue: 'Water' },
  { id: 'w6', name: 'Ward 6', healthScore: 73, totalComplaints: 31, resolved: 22, pending: 9, lat: 30.3580, lng: 76.3820, population: 11200, topIssue: 'Environment' },
  { id: 'w7', name: 'Ward 7', healthScore: 41, totalComplaints: 62, resolved: 25, pending: 37, lat: 30.3200, lng: 76.3700, population: 21000, topIssue: 'Water' },
  { id: 'w8', name: 'Ward 8', healthScore: 88, totalComplaints: 14, resolved: 13, pending: 1, lat: 30.3620, lng: 76.3680, population: 8700, topIssue: 'Roads' },
  { id: 'w9', name: 'Ward 9', healthScore: 60, totalComplaints: 44, resolved: 26, pending: 18, lat: 30.3150, lng: 76.3820, population: 19400, topIssue: 'Encroachment' },
  { id: 'w12', name: 'Ward 12', healthScore: 49, totalComplaints: 57, resolved: 28, pending: 29, lat: 30.3350, lng: 76.3650, population: 22100, topIssue: 'Infrastructure' },
  { id: 'w15', name: 'Ward 15', healthScore: 71, totalComplaints: 36, resolved: 25, pending: 11, lat: 30.3480, lng: 76.4000, population: 15800, topIssue: 'Roads' },
];

export const TREND_DATA = [
  { month: 'Oct', complaints: 180, resolved: 142, escalated: 12 },
  { month: 'Nov', complaints: 210, resolved: 168, escalated: 18 },
  { month: 'Dec', complaints: 195, resolved: 159, escalated: 14 },
  { month: 'Jan', complaints: 245, resolved: 198, escalated: 22 },
  { month: 'Feb', complaints: 228, resolved: 185, escalated: 19 },
  { month: 'Mar', complaints: 262, resolved: 201, escalated: 31 },
];

export const CATEGORY_DATA = [
  { name: 'Roads', value: 28, color: '#1A4B8C' },
  { name: 'Water', value: 22, color: '#2563C4' },
  { name: 'Sanitation', value: 19, color: '#E8813A' },
  { name: 'Infrastructure', value: 15, color: '#2A7A4B' },
  { name: 'Encroachment', value: 9, color: '#D97706' },
  { name: 'Environment', value: 7, color: '#C0392B' },
];

export const SENTIMENT_TREND = [
  { day: 'Mon', angry: 18, frustrated: 32, neutral: 28, satisfied: 12 },
  { day: 'Tue', angry: 22, frustrated: 28, neutral: 31, satisfied: 14 },
  { day: 'Wed', angry: 15, frustrated: 35, neutral: 26, satisfied: 18 },
  { day: 'Thu', angry: 25, frustrated: 30, neutral: 22, satisfied: 9 },
  { day: 'Fri', angry: 19, frustrated: 27, neutral: 33, satisfied: 16 },
  { day: 'Sat', angry: 12, frustrated: 24, neutral: 38, satisfied: 21 },
  { day: 'Sun', angry: 8, frustrated: 19, neutral: 42, satisfied: 25 },
];

export const DEPARTMENT_PERFORMANCE = [
  { dept: 'PWD', assigned: 89, resolved: 71, avgDays: 4.2, score: 80 },
  { dept: 'Water Board', assigned: 72, resolved: 48, avgDays: 6.8, score: 67 },
  { dept: 'Municipal Corp', assigned: 61, resolved: 52, avgDays: 3.1, score: 85 },
  { dept: 'Town Planning', assigned: 38, resolved: 22, avgDays: 9.4, score: 58 },
  { dept: 'Parks Dept', assigned: 29, resolved: 26, avgDays: 2.8, score: 90 },
  { dept: 'Environment', assigned: 18, resolved: 11, avgDays: 7.2, score: 61 },
];

export const AI_INSIGHTS = [
  { id: 1, type: 'pattern', severity: 'critical', title: 'Water Crisis Cluster in Wards 5 & 7', body: 'AI has detected a 340% spike in water-related complaints over 72 hours in adjacent wards. Cross-correlation suggests upstream pipeline failure. Immediate inspection of Zone-B water mains recommended.', confidence: 94, timestamp: '2024-03-14T09:15:00', actionable: true },
  { id: 2, type: 'prediction', severity: 'warning', title: 'Road Condition Deterioration Forecast', body: 'Post-monsoon damage patterns + recent rainfall data suggest 60% probability of road complaints doubling in Wards 3, 9, 12 within 2 weeks. Pre-emptive patching of identified hotspots could prevent 40+ escalations.', confidence: 78, timestamp: '2024-03-14T08:30:00', actionable: true },
  { id: 3, type: 'sentiment', severity: 'info', title: 'Citizen Sentiment Improving in Ward 8', body: 'Following last week\'s rapid response to sanitation complaints, Ward 8 sentiment score improved by 23 points. Citizens expressing appreciation via WhatsApp bot. Model response time: 1.4 days.', confidence: 91, timestamp: '2024-03-14T07:00:00', actionable: false },
  { id: 4, type: 'rootcause', severity: 'warning', title: 'Recurring Issues: Town Planning Backlog', body: 'Encroachment complaints show 67% re-submission rate, suggesting inadequate first-resolution. Root cause traced to understaffing in enforcement division. 3 officers covering 8 wards.', confidence: 86, timestamp: '2024-03-13T16:00:00', actionable: true },
];

export const KPI_STATS = {
  totalComplaints: 1847,
  resolvedThisMonth: 201,
  avgResolutionDays: 4.6,
  citizenSatisfaction: 71,
  pendingEscalations: 31,
  wardHealthAvg: 68,
  activeWards: 32,
  aiClassified: 98.4,
};

export const NOTIFICATIONS = [
  { id: 1, type: 'escalation', message: 'GRV-2024-002 auto-escalated to Commissioner', time: '12m ago', read: false },
  { id: 2, type: 'insight', message: 'New AI insight: Water crisis cluster detected', time: '1h ago', read: false },
  { id: 3, type: 'resolved', message: 'GRV-2024-004 marked resolved by PWD', time: '2h ago', read: true },
  { id: 4, type: 'submitted', message: '8 new grievances submitted this hour', time: '3h ago', read: true },
];