export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  description: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  username: string;
  text: string;
  date: string;
}
