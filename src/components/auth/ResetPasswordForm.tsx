import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@radix-ui/react-label';
import { cn } from '@/lib/utils';
import { styles } from '@/lib/constants/styles';
import {
  gradientButtonStyles,
  shineEffect,
  glowEffect,
} from '@/lib/styles/buttons';
import axios from 'axios';
import { message } from 'antd';
import { NoticeType } from 'antd/es/message/interface';

const resetPasswordSchema = z.object({
  otp: z.string().min(4, 'OTP is required'),
  new_password: z.string().min(8, 'Password must be at least 8 characters'),
  confirm_password: z.string().min(8, 'Confirm password is required'),
}).refine((data) => data.new_password === data.confirm_password, {
  message: 'Passwords do not match',
  path: ['confirm_password'],
});

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export function ResetPasswordForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';

  const [isLoading, setIsLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const successToast = (type: NoticeType, content: string) => {
    messageApi.open({ type, content });
  };

  const errorToast = (type: NoticeType, content: string) => {
    messageApi.open({ type, content });
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    setIsLoading(true);
    try {
      const baseurl = import.meta.env.VITE_BASE_URL;
      const payload = {
        email,
        otp: data.otp,
        new_password: data.new_password,
        confirm_password: data.confirm_password,
      };

      const response = await axios.post(`${baseurl}/reset-password/`, payload, {
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.status === 200) {
        successToast('success', response.data.message);
        setTimeout(() => {
          navigate('/signin');
        }, 700);
      } else {
        throw new Error(response.data.message || 'Password reset failed.');
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        errorToast('error', error.response.data.message);
      } else if (error instanceof Error) {
        errorToast('error', error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {contextHolder}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          {/* OTP Field */}
          <div>
            <Label htmlFor="otp">OTP</Label>
            <Input
              id="otp"
              type="text"
              {...register('otp')}
              className={cn(styles.input, errors.otp && 'border-red-500')}
            />
            {errors.otp && (
              <p className="mt-1 text-sm text-red-500">
                {errors.otp.message}
              </p>
            )}
          </div>

          {/* New Password Field */}
          <div>
            <Label htmlFor="new_password">New Password</Label>
            <Input
              id="new_password"
              type="password"
              {...register('new_password')}
              className={cn(styles.input, errors.new_password && 'border-red-500')}
            />
            {errors.new_password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.new_password.message}
              </p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div>
            <Label htmlFor="confirm_password">Confirm Password</Label>
            <Input
              id="confirm_password"
              type="password"
              {...register('confirm_password')}
              className={cn(styles.input, errors.confirm_password && 'border-red-500')}
            />
            {errors.confirm_password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.confirm_password.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className={cn(
              gradientButtonStyles.base,
              gradientButtonStyles.primary,
              'w-full'
            )}
          >
            <span className="relative z-10">
              {isLoading ? 'Resetting...' : 'Reset Password'}
            </span>
            <div className={shineEffect} />
            <div className={glowEffect} />
          </Button>

          {/* Contact Info */}
          <p className="text-center text-sm text-[#37255b]/70">
            Need help? Contact us at{' '}
            <a
              href="mailto:contact@styly.io"
              className="text-[#4120a9] hover:underline font-medium"
            >
              [SUPPORT EMAIL]
            </a>
          </p>
        </div>
      </form>
    </>
  );
}
