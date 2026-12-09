import { IItem } from "../../types/index";

export class Basket {
  private itemsArray: IItem[] = [];

  constructor() {}

  // Добавить товар в корзину
  addItem(item: IItem): void {
    if (item.price !== null) {
      this.itemsArray.push(item);
    }
  }

  // Убрать товар из корзины
  removeItem(itemToRemove: IItem): void {
    this.itemsArray = this.itemsArray.filter(
      (item) => item.id !== itemToRemove.id,
    );
  }

  // Удалить все товары из корзины
  removeAllItems(): void {
    this.itemsArray = [];
  }

  // Получить количество товаров в корзине
  countItems(): number {
    return this.itemsArray.length;
  }

  // Получить список товаров в корзине
  getBasketItems(): IItem[] {
    return this.itemsArray;
  }

  // Получить общую стоимость товаров в корзине
  getCostItems(): number {
    return this.itemsArray.reduce((total, product) => {
      return total + (product.price ?? 0);
    }, 0);
  }

  // Узнать наличие товара
  getItemAvailability(itemId: string): boolean {
    return this.itemsArray.some((item) => item.id === itemId);
  }
}
