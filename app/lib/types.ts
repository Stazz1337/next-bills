export interface Payment {
  id: number;
  creationDate: string;
  type: 'электронный' | 'наличный';
  amount: number;
  customer: string;
  customerInn: string;
  contractor: string;
  contractorInn: string;
  examineeName: string;
  paymentComment?: string;
  accountantComment?: string;
}

export interface Bill {
  id: number;
  type: 'обучение' | 'пошлина';
  examineeName: string;
  qualification: string;
  amount: number;
  customer: string;
  customerInn: string;
  contractor: string;
  contractorInn: string;
  paymentPurpose: string;
}