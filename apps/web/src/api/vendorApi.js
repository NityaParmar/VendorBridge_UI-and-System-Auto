import API from './axios';

export const getVendors = async () => {
  const { data } = await API.get('/vendors');
  return data;
};

export const updateVendorStatus = async (vendorId, status) => {
  const { data } = await API.patch(`/vendors/${vendorId}/status`, { status });
  return data;
};
