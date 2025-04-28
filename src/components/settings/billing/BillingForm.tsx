import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { styles } from "@/lib/constants/styles";

const billingSchema = z.object({
  cardName: z.string().min(2, "Name is required"),
  cardNumber: z.string().regex(/^\d{16}$/, "Invalid card number"),
  expiry: z.string().regex(/^\d{2}\/\d{2}$/, "Invalid expiry date"),
  cvc: z.string().regex(/^\d{3,4}$/, "Invalid CVC"),
});

type BillingFormData = z.infer<typeof billingSchema>;

interface BillingFormProps {
  onCancel: () => void;
}

export function BillingForm({ onCancel }: BillingFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BillingFormData>({
    resolver: zodResolver(billingSchema),
  });

  const onSubmit = async (data: BillingFormData) => {
    console.log("data", data);
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onCancel();
    } catch (error) {
      console.error("Failed to update billing information:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="cardName">Name on card</Label>
          <Input
            id="cardName"
            {...register("cardName")}
            className={cn(styles.input, errors.cardName && "border-red-500")}
          />
          {errors.cardName && (
            <p className="text-sm text-red-500">{errors.cardName.message}</p>
          )}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="cardNumber">Card number</Label>
          <Input
            id="cardNumber"
            {...register("cardNumber")}
            className={cn(styles.input, errors.cardNumber && "border-red-500")}
          />
          {errors.cardNumber && (
            <p className="text-sm text-red-500">{errors.cardNumber.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="expiry">Expiry date</Label>
            <Input
              id="expiry"
              placeholder="MM/YY"
              {...register("expiry")}
              className={cn(styles.input, errors.expiry && "border-red-500")}
            />
            {errors.expiry && (
              <p className="text-sm text-red-500">{errors.expiry.message}</p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="cvc">CVC</Label>
            <Input
              id="cvc"
              type="password"
              maxLength={4}
              {...register("cvc")}
              className={cn(styles.input, errors.cvc && "border-red-500")}
            />
            {errors.cvc && (
              <p className="text-sm text-red-500">{errors.cvc.message}</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          disabled={isLoading}
          className={styles.buttonBase}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isLoading}
          className={cn(
            "bg-gradient-to-r from-[#FF8138] to-[#FFB938]",
            "hover:from-[#FF9852] hover:to-[#FFC252]",
            "text-white shadow-lg shadow-orange-500/20",
            "hover:shadow-orange-500/30",
            "transition-all duration-300",
            "hover:scale-[1.02]",
            styles.buttonBase
          )}
        >
          {isLoading ? "Saving..." : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
