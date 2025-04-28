import { useState } from 'react';
import { BillingForm } from './BillingForm';
import { BillingHeader } from './BillingHeader';
import { BillingInfo } from './BillingInfo';

export function BillingSection() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <section className="space-y-6">
      <BillingHeader onEdit={() => setIsEditing(true)} />
      {isEditing ? (
        <BillingForm onCancel={() => setIsEditing(false)} />
      ) : (
        <BillingInfo />
      )}
    </section>
  );
}