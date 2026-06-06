import API from './axios';

export const processApproval = async (approvalData) => {
  const { data } = await API.post('/approvals/process', approvalData);
  return data;
};
