export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  avatar?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: string;
  image: string;
  badge?: string;
  description?: string;
  address?: string;
  phone?: string;
  isOpen?: boolean;
  priceRange?: string;
}

export interface Deal {
  id: string;
  title: string;
  description: string;
  image: string;
  originalPrice: string;
  discountPrice: string;
  discount: string;
  category: string;
  deliveryTime: string;
  rating: number;
  validUntil?: string;
  restaurant?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => void;
}