import API from './axios';

export const getAllInvoices = async () => {
    const { data } = await API.get('/invoices');
    return data;
};

export const downloadInvoicePdf = async (invoiceId) => {
  const { data } = await API.get(`/invoices/${invoiceId}/download`, {
    responseType: 'blob' // Important for receiving binary data
  });
  return data;
};

export const emailInvoice = async (invoiceId) => {
  const { data } = await API.post(`/invoices/${invoiceId}/email`);
  return data;
};
