import axios, { type AxiosError } from 'axios';
import type { AnalyzeResponse, ApiError, ChatMessage, ChatContext, ChatResponse } from '../types/api';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  timeout: 60000,
});

export async function analyzeVCF(formData: FormData): Promise<AnalyzeResponse> {
  try {
    const response = await client.post<AnalyzeResponse>('/api/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (err) {
    const error = err as AxiosError<ApiError>;
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timed out. Please try again.');
    }
    if (!error.response) {
      throw new Error('Unable to connect to the server. Is the backend running?');
    }
    throw new Error('An unexpected error occurred. Please try again.');
  }
}

export async function chatWithGroq(
  message: string,
  context: ChatContext,
  history: ChatMessage[]
): Promise<ChatResponse> {
  try {
    const response = await client.post<ChatResponse>('/api/chat', {
      message,
      context,
      history,
    });
    return response.data;
  } catch (err) {
    const error = err as AxiosError<ApiError>;
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('Failed to get chat response. Please try again.');
  }
}
