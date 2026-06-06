import API from './axios';

export const submitQuotation = async (quotationData) => {
  const { data } = await API.post('/quotations', quotationData);
  return data;
};

export const getComparisonMatrix = async (rfqId) => {
  const { data } = await API.get(`/quotations/comparison/${rfqId}`);
  return data;
};
