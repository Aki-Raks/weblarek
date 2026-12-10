import "./scss/styles.scss";

import { Catalog } from "./components/Models/Catalog";
import { Basket } from "./components/Models/Basket";

import { API_URL } from "./utils/constants";
import { ApiClient } from "./components/base/ApiClient";
import { Api } from "./components/base/Api";
import { apiProducts } from "./utils/data";
import { BuyersData } from "./components/Models/BuyersData";
import { IBuyer} from "./types";

/*тестирование функциональности класса Каталог*/

const newApi = new Api(API_URL);
const newApiClient = new ApiClient(newApi);
let itemListNew;

try {
  itemListNew = await newApiClient.getItemsList();
} catch (error) {
  itemListNew = apiProducts.items;
}

const catalogModel = new Catalog();
catalogModel.saveAllItems(itemListNew);

console.log(`Массив товаров из каталога: `, catalogModel.getAllItems());

const idTest = catalogModel.getItemById("854cef69-976d-4c2a-a18c-2aa45046c390");

if (idTest) {
  catalogModel.saveItemCard(idTest);
  console.log("Выбранный товар:", catalogModel.getItemCard());
} else {
  console.log("Товар не найден");
}

/*Тестирование функциональности класса Корзина */
const basketModel = new Basket();
if (!Array.isArray(itemListNew) || itemListNew.length === 0) {
  console.log("Список пуст, брать нечего");
} else {
  for (const item of itemListNew) {
    if (item) {
      basketModel.addItem(item);
    }
  }

  console.log("Товары в корзине, всего:", basketModel.countItems(), "штук(а)");
  console.log("Списком в:", basketModel.getBasketItems());
  console.log("Общей стоимостью:", basketModel.getCostItems());

  const selectedId = basketModel.getBasketItems()[0]?.id;

  if (selectedId && basketModel.getItemAvailability(selectedId)) {
    const itemToRemove = basketModel.getBasketItems().find(
      (item) => item.id === selectedId,
    );
    if (itemToRemove) {
      basketModel.removeItem(itemToRemove);
      console.log("Выбранный товар успешно удален");
      console.log(
        "Корзина после удаления, всего:",
        basketModel.countItems(),
        "штук(а)",
      );
      console.log(
        "Корзина после удаления списком:",
        basketModel.getBasketItems(),
      );
    }
  }

  console.log("Переходим к очистке всей корзины:");
  basketModel.removeAllItems();
  console.log(
    "Товары в корзине после очистки, всего:",
    basketModel.countItems(),
    "штук(а)",
  );
  console.log("Список после очистки:", basketModel.getBasketItems());
}

const buyerModel = new BuyersData();
const fullBuyerData: IBuyer = {
  payment: 'cash',
  email: 'user@example.com',
  phone: '+79001234567',
  address: 'проспект Мира 29',
};


buyerModel.saveData(fullBuyerData);
const errors = buyerModel.checkData();
const hasErrors = Object.keys(errors).length > 0;

if (!hasErrors) {
  console.log('Данные сохранены и проверены. Вы указали:', buyerModel.getData());
  console.log(errors) /*если все корректно то текста на этом этапе не будет*/ 
  buyerModel.removeAllData();
  console.log(`Ошибки после удаления данных:`,buyerModel.checkData())
} else {
  console.log('Были найдены следующие ошибки:', errors);
  buyerModel.removeAllData();
}


