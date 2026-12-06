import './scss/styles.scss';

import { Catalog } from './components/Models/Catalog';

import { Basket } from './components/Models/Basket';

import { API_URL } from './utils/constants';
import { ApiClient } from './components/base/ApiClient';
import { Api } from './components/base/Api';

/*тестирование функциональности класса Каталог*/ 

const newApi = new Api(API_URL)
const newApiClient = new ApiClient(newApi)

const itemListnew = await newApiClient.getItemsList();

const CatalogModel = new Catalog();
CatalogModel.save_all_Items(itemListnew);

console.log(`Массив товаров из каталога: `, CatalogModel.get_all_Items());

let id_test= CatalogModel.get_item_by_id('854cef69-976d-4c2a-a18c-2aa45046c390');

if(id_test){
  CatalogModel.save_item_card(id_test);
  console.log('Выбранный товар:', CatalogModel.get_Item_card());
}
else{
  console.log('Товар не найден');
}


/*Тестирование функциональности класса Корзина */
const BasketModel = new Basket();
let miniArray = await itemListnew;
BasketModel.add_item(miniArray[1]);
BasketModel.add_item(miniArray[0]);
console.log('Товары в корзине, всего:', BasketModel.count_items(), 'штук(а)'); 
console.log('Списком в:', BasketModel.get_basket_items()); 
console.log('Общей стоимостью:', BasketModel.get_cost_items());

if(BasketModel.get_item_availability('854cef69-976d-4c2a-a18c-2aa45046c390')){
  let itemFromCatalog =CatalogModel.get_item_by_id('854cef69-976d-4c2a-a18c-2aa45046c390');
  if (itemFromCatalog){
    BasketModel.remove_item(itemFromCatalog);
    console.log('Выбранный товар успешно удален')
  }
  console.log('Переходим к очистке всей корзины:')
  BasketModel.remove_all_items();
  console.log('Товары в корзине, всего:', BasketModel.count_items(), 'штук(а)');
}


/*const BuyerModel = new Buyers_data();
if(BuyerModel.check_data()){
  BuyerModel.save_data();
  BuyerModel.get_data()

  BuyerModel.remove_all_data();
}*/