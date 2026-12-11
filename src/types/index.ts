export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

export interface IItem {
  id: string;
  description: string;
  image: string; // SVG
  title: string;
  category: string;
  price: number | null;
}

// Тип для ответа списка товаров
export interface IItemList {
    total: number;
    items: IItem[];
}

export type TPayment = 'card' | 'cash' |''

export type TBuyerErrors = Partial<Record<keyof IBuyer, string>>;

export interface IBuyer {
  payment: TPayment;
  address: string;
  email: string;
  phone: string;
}

// Данные для отправки заказа
export interface IOrder extends IBuyer {
  total: number;
  items: string[];
}

// Ответ сервера после оформления заказа
export interface IOrderResult {
  id: string;
  total: number;
}

// Ответ сервера при ошибке
export interface IApiError {
  error: string;
}