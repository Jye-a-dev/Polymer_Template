import { httpClient } from '@/lib/http-client';
import type { ApiResponse } from '@/types/api';
import type { CreateExampleInput, ExampleItem } from '../types';

export const exampleApi = {
  list(): Promise<ApiResponse<ExampleItem[]>> {
    return httpClient.get<ApiResponse<ExampleItem[]>>('/examples');
  },
  create(payload: CreateExampleInput): Promise<ApiResponse<ExampleItem>> {
    return httpClient.post<ApiResponse<ExampleItem>>('/examples', payload);
  },
};
