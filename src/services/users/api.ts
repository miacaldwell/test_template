import { queryKeys } from '@/services/queryKeys';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/services/apiClient';
import type { User } from './types';

const fetchMe = async (): Promise<User> => {
  const response = await apiClient.get<User>('api/v1/users/me');
  return response.data;
};

export const useGetMe = (enabled = true) => {
  return useQuery({
    queryKey: queryKeys.member.me(),
    queryFn: fetchMe,
    staleTime: 0,
    enabled,
  });
};
