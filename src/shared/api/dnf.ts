import axios from 'axios';

const apiKey = import.meta.env.VITE_NEOPLE_API_KEY;

const baseURL = import.meta.env.DEV
  ? '/dnf'
  : (import.meta.env.VITE_DNF_BASE_URL ?? 'https://api.neople.co.kr/df');

export const dnf = axios.create({
  baseURL,
  timeout: 8000,
  params: { apikey: apiKey },
});