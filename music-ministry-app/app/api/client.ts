import axios from 'axios';

import { getApiBaseUrl } from '../utils/network';

export const apiClient = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 10000,
});

export default apiClient;
