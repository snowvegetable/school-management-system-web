import { useMutation, useQuery } from '@tanstack/react-query';
import { api } from './api';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { Roles, type Role } from '../constants/roles';

export interface RolesData {
  id: string;
  name: string;
  level: number;
}

export interface UserData {
  name: string;
  email: string;
  phone_number: string;
  mailing_address: string;
  roles: RolesData[];
}

export interface GetTeacherListResponse {
  message: string;
  data: UserData[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
}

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

export async function getTeacherList(page: number) {
  const response = await api.get<GetTeacherListResponse>('/teacher', {
    params: {
      per_page: 10,
      page,
    },
  });

  return response.data;
}

export async function getStudentList(page: number) {
  const response = await api.get<GetTeacherListResponse>('/student', {
    params: {
      per_page: 10,
      page,
    },
  });

  return response.data;
}

export function useLogin() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: LoginDTO) => login(data),
    onSuccess: (response) => {
      switch (response.roles.name as Role) {
        case Roles.ADMIN:
          navigate('/admin');
          break;
        case Roles.TEACHER:
          navigate('/teacher');
          break;
        case Roles.STUDENT:
          navigate('/student');
          break;
      }

      toast.success('登入成功');
    },
    onError: () => {
      toast.error('帳號或密碼錯誤');
    },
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

export function useGetTeacherList(page: number) {
  return useQuery({
    queryKey: ['teacher', 'page', { page }],
    queryFn: () => getTeacherList(page),
  });
}

export function useGetStudentList(page: number) {
  return useQuery({
    queryKey: ['student', 'page', { page }],
    queryFn: () => getStudentList(page),
  });
}
