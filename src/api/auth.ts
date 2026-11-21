import { useMutation, useQuery } from '@tanstack/react-query';
import { api } from './api';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

export interface LoginDTO {
  email: string;
  password: string;
}

export async function login(data: LoginDTO) {
  const response = await api.post('/auth/login', data);
  return response.data;
}

export async function logout() {
  const response = await api.post('/auth/logout');
  return response.data;
}

export async function userData() {
  const response = await api.get('/auth/user');
  return response.data;
}

export function useLogin() {
  return useMutation({
    mutationFn: (data: LoginDTO) => login(data),
  });
}

export function useLogout() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      navigate('/');
      toast.success('登出成功');
    },
    onError: () => {
      toast.error('登出失敗');
    },
  });
}

export function useUserData() {
  return useQuery({
    queryFn: userData,
    queryKey: ['auth', 'user'],
    staleTime: 0,
    gcTime: 0,
  });
}
