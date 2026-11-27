export interface LoginResponse {
  id: number;
  username: string;
  email: string;
  accessToken: string;
  refreshToken: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
}

export interface ProductList {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface CartLine {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
}

export interface Cart {
  id: number;
  userId: number;
  products: CartLine[];
  total: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface ErrorBody {
  message: string;
}
