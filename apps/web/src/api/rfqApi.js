import API from './axios';

export const getAllRfqs = async () => {
  const { data } = await API.get('/rfqs');
  return data; // { status, data: { rfqs: [...] } }
};

export const createRfq = async (rfqData) => {
  const { data } = await API.post('/rfqs', rfqData);
  return data;
};
