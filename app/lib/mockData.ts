import { Payment, Bill } from './types';

export const mockPayments: Payment[] = [
  {
    id: 101,
    creationDate: '2025-08-19',
    type: 'электронный',
    amount: 15000.00,
    customer: 'ООО "Ромашка"',
    customerInn: '7701234567',
    contractor: 'Учебный Центр "Прогресс"',
    contractorInn: '7709876543',
    examineeName: 'Иванов Иван Иванович',
    paymentComment: 'Оплата за обучение по курсу "Продвинутый JS"',
  },
  {
    id: 102,
    creationDate: '2025-08-20',
    type: 'наличный',
    amount: 850.50,
    customer: 'ИП Сидоров А.В.',
    customerInn: '6601234567',
    contractor: 'Учебный Центр "Прогресс"',
    contractorInn: '7709876543',
    examineeName: 'Петров Петр Петрович',
    paymentComment: 'Госпошлина за аттестацию',
    accountantComment: 'Нужно проверить назначение'
  },
];

export const mockBills: Bill[] = [
  {
    id: 201,
    type: 'обучение',
    examineeName: 'Иванов Иван Иванович',
    qualification: 'JS-DEV-L2',
    amount: 15000.00,
    customer: 'ООО "Ромашка"',
    customerInn: '7701234567',
    contractor: 'Учебный Центр "Прогресс"',
    contractorInn: '7709876543',
    paymentPurpose: 'Счет №201 от 15.08.2025 за обучение сотрудника Иванов И.И. по программе "Продвинутый JavaScript".',
  },
  {
    id: 202,
    type: 'пошлина',
    examineeName: 'Петров Петр Петрович',
    qualification: 'QA-AUTO-L1',
    amount: 850.50,
    customer: 'ИП Сидоров А.В.',
    customerInn: '6601234567',
    contractor: 'Учебный Центр "Прогресс"',
    contractorInn: '7709876543',
    paymentPurpose: 'Счет №202 от 18.08.2025 за уплату государственной пошлины для аттестации.',
  },
];