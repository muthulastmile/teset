import { cn } from '@/lib/utils';

interface PasswordStrengthProps {
  password: string;
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const getStrength = () => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };

  const strength = getStrength();
  const width = `${(strength / 5) * 100}%`;

  return (
    <div className="mt-2 space-y-2">
      <div className="h-1 w-full bg-[#d6d8ff] rounded-full overflow-hidden">
        <div 
          className={cn(
            "h-full transition-all duration-300",
            strength <= 2 ? "bg-red-500" :
            strength <= 3 ? "bg-yellow-500" :
            "bg-green-500"
          )}
          style={{ width }}
        />
      </div>
      <p className={cn(
        "text-xs",
        strength <= 2 ? "text-red-500" :
        strength <= 3 ? "text-yellow-500" :
        "text-green-500"
      )}>
        {strength <= 2 ? "Weak" :
         strength <= 3 ? "Medium" :
         "Strong"} password
      </p>
    </div>
  );
}