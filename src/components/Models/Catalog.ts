import {IItem} from '../../types/index'

export class Catalog {
  private IItems_array: IItem[]=[];
  private IItem_card: IItem|undefined=undefined;

  constructor() {
  }

  // Получить список всех товаров
  get_all_Items(): IItem[] {
    return this.IItems_array;
  }

  // Сохранить массив всех товаров
  save_all_Items(IItems_array: IItem[]): void {
     this.IItems_array = IItems_array;
  }

  // Получить выбранную карточку товара
  get_Item_card(): IItem|undefined {
    return this.IItem_card;
  }

  //найти конкретный продукт из всего массива по айди
  get_item_by_id(id: string): IItem| undefined {
    return this.IItems_array.find(item => item.id === id);
  }

  // Сохранить выбранную карточку товара
  save_item_card(IItem_card: IItem): void {
    this.IItem_card = IItem_card;
  }
}