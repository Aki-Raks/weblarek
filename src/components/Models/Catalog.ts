import { IItem } from "../../types/index";

export class Catalog {
  private IItemsArray: IItem[] = [];
  private IItemCard: IItem | undefined = undefined;

  constructor() {}

  // Получить список всех товаров
  getAllItems(): IItem[] {
    return this.IItemsArray;
  }

  // Сохранить массив всех товаров
  saveAllItems(IItemsArray: IItem[]): void {
    const selectedId = this.IItemCard?.id;
    this.IItemsArray = IItemsArray;

    this.IItemCard = selectedId ? this.getItemById(selectedId) : undefined;
  }

  // Получить выбранную карточку товара
  getItemCard(): IItem | undefined {
    return this.IItemCard;
  }

  //найти конкретный продукт из всего массива по айди
  getItemById(id: string): IItem | undefined {
    return this.IItemsArray.find((item) => item.id === id);
  }

  // Сохранить выбранную карточку товара
  saveItemCard(IItemCard: IItem): void {
    this.IItemCard = IItemCard;
  }
}
