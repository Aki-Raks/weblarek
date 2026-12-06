import {IItem} from '../../types/index';

export class Basket {
  private items_array: IItem[]=[];

  constructor() {
  }

  // Добавить товар в корзину
  add_item(item: IItem): void {
    if (item.price !== null) {
            this.items_array.push(item)
        }
  }

  // Убрать товар из корзины
  remove_item(item_to_remove: IItem): void {
    this.items_array = this.items_array.filter(item => item.id !== item_to_remove.id)      
  }

  // Удалить все товары из корзины
  remove_all_items(): void {
    this.items_array=[];
  }

  // Получить количество товаров в корзине
  count_items(): number {
    return this.items_array.length;
  }

  // Получить список товаров в корзине
  get_basket_items(): IItem[] {
    return this.items_array;
  }

  // Получить общую стоимость товаров в корзине
 get_cost_items(): number {
     return this.items_array.reduce((total, product) => {
            return total + (product.price ?? 0)
        }, 0)
}

  // Узнать наличие товара
  get_item_availability(item_id: string): boolean {
    return this.items_array.some(item=> item.id===item_id);
  }
}

