export const isEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
export type Delivery = {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  postal: string;
  city: string;
  country: string;
};
export type DeliveryErrors = Partial<Record<keyof Delivery | 'consent', string>>;
export function validateDelivery(data: Delivery, consent: boolean): DeliveryErrors {
  const errors: DeliveryErrors = {};
  if (!data.firstName.trim()) errors.firstName = 'Indiquez votre prénom.';
  if (!data.lastName.trim()) errors.lastName = 'Indiquez votre nom.';
  if (!isEmail(data.email.trim())) errors.email = 'Saisissez une adresse e-mail valide.';
  if (data.address.trim().length < 5) errors.address = 'Indiquez une adresse complète.';
  if (!/^\d{5}$/.test(data.postal.trim()))
    errors.postal = 'Le code postal doit contenir 5 chiffres.';
  if (data.city.trim().length < 2) errors.city = 'Indiquez votre ville.';
  if (data.country !== 'France') errors.country = 'Cette démonstration est limitée à la France.';
  if (!consent) errors.consent = 'Confirmez que vous avez compris le mode démonstration.';
  return errors;
}
