import "./scss/styles.scss";

import { Catalog } from "./components/Models/Catalog";
import { Basket } from "./components/Models/Basket";
import { API_URL } from "./utils/constants";
import { ApiClient } from "./components/base/ApiClient";
import { Api } from "./components/base/Api";
import { apiProducts } from "./utils/data";
import { BuyersData } from "./components/Models/BuyersData";
import { IBuyer } from "./types";

const catalogModel = new Catalog();
const basketModel = new Basket();
const buyerModel = new BuyersData();

/* Так как иначе, чем переписыванием всего main, обработать одно из замечаний не получилось, поменяла подход построения целиком

Демонстрация методов каталога и корзины на локальных данных apiProducts.items */
catalogModel.saveAllItems(apiProducts.items);
console.log("Массив товаров из локальных данных:", catalogModel.getAllItems());

const pricedItem = catalogModel.getAllItems().find((item) => item.price !== null);

if (pricedItem) {
  const selectedItem = catalogModel.getItemById(pricedItem.id);  
  if (selectedItem) {
    catalogModel.saveItemCard(selectedItem);
    console.log("Выбранный товар:", catalogModel.getItemCard());
    basketModel.addItem(selectedItem);
    console.log("Наличие товара в корзине:", basketModel.getItemAvailability(selectedItem.id));
    console.log("Товаров в корзине:", basketModel.countItems());
    console.log("Товары в корзине списком:", basketModel.getBasketItems());
    console.log("Общая стоимость корзины:", basketModel.getCostItems());
    basketModel.removeItem(selectedItem);
    console.log("Наличие товара в корзине после удаления:", basketModel.getItemAvailability(selectedItem.id));
    console.log("Корзина после удаления товара:", basketModel.getBasketItems());
    
    /*повторное добавление для теста */ 
    basketModel.addItem(selectedItem);
    console.log(`Состояние корзины после повторного добавления товара`, basketModel.getBasketItems);
    console.log("Товаров в корзине:", basketModel.countItems());
    basketModel.removeAllItems();
    console.log("Корзина была очищена")
    console.log("Товаров в корзине:", basketModel.countItems());
    console.log("Корзина после вновь удаления товара:", basketModel.getBasketItems());
  }
} else {
  console.log("В apiProducts.items нет товаров с ценой для проверки корзины");
}


/* Запрос к серверу и сохранение ответа в ту же модель каталога */
const api = new Api(API_URL);
const apiClient = new ApiClient(api);

try {
  const serverItems = await apiClient.getItemsList();
  catalogModel.saveAllItems(serverItems);
  console.log("Массив товаров из каталога после ответа сервера:", catalogModel.getAllItems());
} catch (error) {
  console.error("Ошибка при получении товаров с сервера:", error);
}

/* Проверка модели покупателя */
const fullBuyerData: IBuyer = {
  payment: "cash",
  email: "user@example.com",
  phone: "+79001234567",
  address: "проспект Мира 29",
};

buyerModel.saveData(fullBuyerData);
console.log("Данные сохранены и проверены. Вы указали:", buyerModel.getData());
console.log("Ошибки при заполненных данных:", buyerModel.checkData());

buyerModel.removeAllData();
console.log("Данные после очистки:", buyerModel.getData());
console.log("Ошибки после очистки:", buyerModel.checkData());