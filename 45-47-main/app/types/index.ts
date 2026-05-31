export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  comment?: string;
  paymentMethod: "card" | "cash";
}

export interface ServerOrder {
  id: string;
  userId: string | null;
  customer: CustomerInfo;
  items: {
    id: number;
    name: string;
    price: number;
    quantity: number;
  }[];
  total: number;
  status: "Новый" | "Готовится" | "В пути" | "Доставлен";
  created_at: string;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  name: string;
}
