import API from './axios';

export const getDashboardAnalytics = async () => {
  const { data } = await API.get('/analytics/dashboard-summary');
  return data; // { status, data: { counters, financials, activityTimeline } }
};

export const getAuditLogs = async () => {
  const { data } = await API.get('/analytics/audit-trail');
  return data;
};
