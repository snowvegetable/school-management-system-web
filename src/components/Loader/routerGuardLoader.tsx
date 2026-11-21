import { redirect } from 'react-router';
import { userData } from '../../api/auth';
import { toast } from 'react-toastify';

export default async function routerGuardLoader() {
  try {
    await userData();
    return;
  } catch (error) {
    toast.error('未登入');
    return redirect('/');
  }
}
