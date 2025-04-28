import { AuthLayout } from '@/components/auth/AuthLayout';
import { AuthHeader } from '@/components/auth/AuthHeader';
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm';

export function ResetPassword() {
  return (
    <AuthLayout>
      <AuthHeader
        title="Reset Your Password."
        description="Enter otp, password and confirm password to reset your password"
      />
      <ResetPasswordForm />
    </AuthLayout>
  );
}
