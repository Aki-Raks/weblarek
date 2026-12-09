import "./scss/styles.scss";

import { Catalog } from "./components/Models/Catalog";
import { Basket } from "./components/Models/Basket";

import { API_URL } from "./utils/constants";
import { ApiClient } from "./components/base/ApiClient";
import { Api } from "./components/base/Api";
import { apiProducts } from "./utils/data";
import { BuyersData } from "./components/Models/BuyersData";
import { IBuyer, IOrder } from "./types";

/*тестирование функциональности класса Каталог*/

const newApi = new Api(API_URL);
const newApiClient = new ApiClient(newApi);
let itemListnew;

try {
  itemListnew = await newApiClient.getItemsList();
} catch (error) {
  itemListnew = apiProducts.items;
}

const CatalogModel = new Catalog();
CatalogModel.saveAllItems(itemListnew);

console.log(`Массив товаров из каталога: `, CatalogModel.getAllItems());

const idTest = CatalogModel.getItemById("854cef69-976d-4c2a-a18c-2aa45046c390");

if (idTest) {
  CatalogModel.saveItemCard(idTest);
  console.log("Выбранный товар:", CatalogModel.getItemCard());
} else {
  console.log("Товар не найден");
}

/*Тестирование функциональности класса Корзина */
const BasketModel = new Basket();
if (!Array.isArray(itemListnew) || itemListnew.length === 0) {
  console.log("Список пуст, брать нечего");
} else {
  for (const item of itemListnew) {
    if (item) {
      BasketModel.addItem(item);
    }
  }

  console.log("Товары в корзине, всего:", BasketModel.countItems(), "штук(а)");
  console.log("Списком в:", BasketModel.getBasketItems());
  console.log("Общей стоимостью:", BasketModel.getCostItems());

  const selectedId = BasketModel.getBasketItems()[0]?.id;

  if (selectedId && BasketModel.getItemAvailability(selectedId)) {
    const itemToRemove = BasketModel.getBasketItems().find(
      (item) => item.id === selectedId,
    );
    if (itemToRemove) {
      BasketModel.removeItem(itemToRemove);
      console.log("Выбранный товар успешно удален");
      console.log(
        "Корзина после удаления, всего:",
        BasketModel.countItems(),
        "штук(а)",
      );
      console.log(
        "Корзина после удаления списком:",
        BasketModel.getBasketItems(),
      );
    }
  }

  console.log("Переходим к очистке всей корзины:");
  BasketModel.removeAllItems();
  console.log(
    "Товары в корзине после очистки, всего:",
    BasketModel.countItems(),
    "штук(а)",
  );
  console.log("Список после очистки:", BasketModel.getBasketItems());
}

const BuyerModel = new BuyersData();
const fullBuyerData: IBuyer = {
  payment: 'cash',
  email: 'user@example.com',
  phone: '+79001234567',
  address: 'проспект Мира 29',
};

/*const orderNew: IOrder ={
  ...fullBuyerData,
  total: BasketModel.getCostItems(),
  items: BasketModel.getBasketItems()  .map((item) => item.id)
}*/

BuyerModel.saveData(fullBuyerData);
const errors = BuyerModel.checkData();
const hasErrors = Object.keys(errors).length > 0;

if (!hasErrors) {
  console.log('Данные сохранены и проверены. Вы указали:', BuyerModel.getData());
  console.log(errors) /*если все корректно то текста на этом этапе не будет*/ 
  BuyerModel.removeAllData();
  console.log(`Ошибки после удаления данных:`,BuyerModel.checkData())
} else {
  console.log('Были найдены следующие ошибки:', errors);
  BuyerModel.removeAllData();
}


