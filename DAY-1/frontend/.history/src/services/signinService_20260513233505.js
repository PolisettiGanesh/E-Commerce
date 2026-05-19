import axios from 'axios';
import { toast } from 'react-toastify';

const signin_api = 'http://localhost:5500/api/users/signin';

export async function signinService(data, navigate, login) {
  try {
    const res = await axios.post(signin_api, data);

    if (res.data.ok) {
      // Save user in context
      login(res.data);

      // Optional: save token in localStorage
      localStorage.setItem('token', res.data.token);

      toast.success('Login Successful', {
        autoClose: 1000,
      });

      // Redirect
      navigate('/profile');
    } else {
      toast.error(res.data.message, {
        autoClose: 1000,
      });
    }
  } catch (error) {
    console.log('Signin Error:', error);

    toast.error(
      error.response?.data?.message || 'Login failed',
      {
        autoClose: 1000,
      }
    );
  }
}
