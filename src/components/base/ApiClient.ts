import { IApi, IItem, IItemList, IOrder,IOrderResult} from "../../types";

export class ApiClient{
  private api: IApi;

  constructor(api: IApi) {
    this.api = api
  }

  async getItemsList(): Promise<IItem[]> {
    try {
      const response = await this.api.get<IItemList>('/product/')
        return response.items
    } catch (error) {
        console.error('Ошибка при получении товаров:', error);
          throw error;
      }
    }

  async createOrder(orderData: IOrder): Promise<IOrderResult> {
    try {
      const response = await this.api.post<IOrderResult>('/order/', orderData)
        return response
    } catch (error) {
        console.error('Ошибка при создании заказа:', error);
          throw error;
      }
    }
}