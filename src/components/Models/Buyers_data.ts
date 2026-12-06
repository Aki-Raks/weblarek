import {IBuyer, TPayment} from '../../types/index';

export class Buyers_data {
  private payment: TPayment='';
  private address: string='';
  private email: string='';
  private phone: string='';

  constructor() {
  }

  // Получение данных покупателя
  get_data(): IBuyer {
    return {
      payment: this.payment,
      address: this.address,
      email: this.email,
      phone: this.phone
        }
  }

  // Проверка данных покупателя
  check_data(): boolean {
    const errorsMessages: string[] = [];

    if (!this.payment) {
      errorsMessages.push('Не выбран вид оплаты');
    }

    if (!this.email) {
      errorsMessages.push('Укажите адрес электронной почты');
    }

    if (!this.phone) {
      errorsMessages.push('Введите номер телефона');
    }

    if (!this.address) {
      errorsMessages.push('Укажите адрес для доставки');
    }

    return errorsMessages.length === 0;
}

  // Сохранение данных покупателя
  save_data(data: Partial<IBuyer>): void {
    if (data.payment !== undefined) {
      this.payment = data.payment
      }

    if (data.email !== undefined) {
      this.email = data.email
      }

    if (data.phone !== undefined) {
      this.phone = data.phone
      }

    if (data.address !== undefined) {
      this.address = data.address
      }
  }

  // Удаление всех сохраненных данных покупателя
  remove_all_data(): void {
    this.payment='';
    this.address='';
    this.email='';
    this.phone='';
  }
}

