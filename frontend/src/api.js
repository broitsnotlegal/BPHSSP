import axios from 'axios';

const api = axios.create({
  baseURL: 'https://bpgg.kr/api', // 실제 서버 주소로 변경
});

// 모든 요청을 가로채서 토큰을 붙여줌
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token'); // 저장된 토큰 가져오기
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;