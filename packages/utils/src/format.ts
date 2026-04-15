export const formatPhoneNumber = (phone: string) => {
  return phone.replace(/\D/g, "");
};

export const formatCurrency = (amount: number) => {
  return `${amount.toFixed(2)} ₼`;
};

export const capitalize = (text: string) => {
  return text.charAt(0).toUpperCase() + text.slice(1);
};
