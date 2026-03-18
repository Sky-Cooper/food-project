export type OrderDraft = {
  fullName: string;
  phoneNumber: string;
  address: string;
  notes?: string;
};

export function openWhatsAppOrder(args: {
  toPhone: string; // "2126...." no plus
  mealName: string;
  priceMAD: number;
  quantity: number;
  customer: OrderDraft;
}) {
  const { toPhone, mealName, priceMAD, quantity, customer } = args;

  const total = priceMAD * quantity;

  const msg = `
سلام 👋

🍽️ طلب جديد من MZ-delice

✅ الوجبة: ${mealName}
🔢 الكمية: ${quantity}
💰 الثمن: ${priceMAD} MAD
🧾 المجموع: ${total} MAD

👤 الإسم: ${customer.fullName}
📞 الهاتف: ${customer.phoneNumber}
📍 العنوان: ${customer.address}
📝 ملاحظات: ${customer.notes?.trim() ? customer.notes : "-"}

شكراً 🙏
`.trim();

  const url = `https://wa.me/${toPhone}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
