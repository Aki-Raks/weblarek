import { IItem } from "../../types/index";

export class Catalog {
  private itemsArray: IItem[] = [];
  private itemCard: IItem | undefined = undefined;

  constructor() {}

  // Получить список всех товаров
  getAllItems(): IItem[] {
    return this.itemsArray;
  }

  // Сохранить массив всех товаров
  saveAllItems(itemsArray: IItem[]): void {
    const selectedId = this.itemCard?.id;
    this.itemsArray = itemsArray;

    this.itemCard = selectedId ? this.getItemById(selectedId) : undefined;
  }

  // Получить выбранную карточку товара
  getItemCard(): IItem | undefined {
    return this.itemCard;
  }

  //найти конкретный продукт из всего массива по айди
  getItemById(id: string): IItem | undefined {
    return this.itemsArray.find((item) => item.id === id);
  }

  // Сохранить выбранную карточку товара
  saveItemCard(itemCard: IItem): void {
    this.itemCard = itemCard;
  }
}
