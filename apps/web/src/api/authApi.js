import API from './axios';

export const loginUser = async (credentials) => {
  const { data } = await API.post('/auth/signin', credentials);
  return data;
};

export const signupUser = async (userData) => {
  const { data } = await API.post('/auth/signup', userData);
  return data;
};

export const oauthLoginUser = async (oauthData) => {
  const { data } = await API.post('/auth/oauth', oauthData);
  return data;
};
