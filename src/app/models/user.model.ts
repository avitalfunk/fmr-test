export interface Order {
  id: number;
  amount: number;
}

export interface User {
  id: number;
  name: string;
  orders: Order[];
}
