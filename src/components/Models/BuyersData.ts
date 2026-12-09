import { IBuyer, TPayment } from "../../types/index";

export class BuyersData {
  private payment: TPayment = "";
  private address: string = "";
  private email: string = "";
  private phone: string = "";

  constructor() {}

  // Получение данных покупателя
  getData(): IBuyer {
    return {
      payment: this.payment,
      address: this.address,
      email: this.email,
      phone: this.phone,
    };
  }

  // Проверка данных покупателя
  checkData(): Partial<Record<keyof IBuyer, string>> {
    const errorsMessages: Partial<Record<keyof IBuyer, string>> = {};

    if (this.payment.trim().length == 0) {
      errorsMessages.payment = "Не выбран вид оплаты";
    }
    if (this.email.trim().length == 0) {
      errorsMessages.email = "Укажите адрес электронной почты";
    }
    if (this.phone.trim().length == 0) {
      errorsMessages.phone = "Введите номер телефона";
    }
    if (this.address.trim().length == 0) {
      errorsMessages.address = "Укажите адрес для доставки";
    }

    return errorsMessages;
  }

  // Сохранение данных покупателя
  saveData(data: Partial<IBuyer>): void {
    if (data.payment !== undefined) {
      this.payment = data.payment;
    }

    if (data.email !== undefined) {
      this.email = data.email;
    }

    if (data.phone !== undefined) {
      this.phone = data.phone;
    }

    if (data.address !== undefined) {
      this.address = data.address;
    }
  }

  // Удаление всех сохраненных данных покупателя
  removeAllData(): void {
    this.payment = "";
    this.address = "";
    this.email = "";
    this.phone = "";
  }
}
