'use client';

import React, { useState, useMemo } from 'react';
import DataTable, { Column } from './components/DataTable';
import styles from './page.module.css';
import { mockPayments, mockBills } from './lib/mockData';
import { Payment, Bill } from './lib/types';

export default function MatchingPage() {
  const [selectedPaymentId, setSelectedPaymentId] = useState<number | null>(null);
  const [selectedBillId, setSelectedBillId] = useState<number | null>(null);

  const paymentColumns: Column<Payment>[] = [
    { key: 'id', header: '№', width: '60px' },
    { key: 'creationDate', header: 'Дата создания', width: '120px' },
    { key: 'type', header: 'Тип', width: '120px' },
    { key: 'amount', header: 'Сумма', width: '120px' },
    { key: 'examineeName', header: 'ФИО экзаменуемого' },
    { key: 'customer', header: 'Заказчик' },
    { key: 'customerInn', header: 'ИНН Заказчика', width: '130px' },
    { key: 'paymentComment', header: 'Комментарий платежа' },
    { key: 'accountantComment', header: 'Комментарий бухгалтера' },
  ];

  const billColumns: Column<Bill>[] = [
    { key: 'id', header: '№', width: '60px' },
    { key: 'type', header: 'Тип', width: '120px' },
    { key: 'amount', header: 'Сумма', width: '120px' },
    { key: 'examineeName', header: 'ФИО экзаменуемого' },
    { key: 'qualification', header: 'Квалификация', width: '130px' },
    { key: 'customer', header: 'Заказчик' },
    { key: 'customerInn', header: 'ИНН Заказчика', width: '130px' },
    { key: 'paymentPurpose', header: 'Назначение платежа' },
  ];
  
  const selectedPayment = useMemo(
    () => mockPayments.find(p => p.id === selectedPaymentId),
    [selectedPaymentId]
  );
  const selectedBill = useMemo(
    () => mockBills.find(b => b.id === selectedBillId),
    [selectedBillId]
  );

  const handleMatch = () => {
    if (selectedPayment && selectedBill) {
      alert(`Сопоставление:\nПлатеж №${selectedPayment.id} и Счет №${selectedBill.id}\n\nСумма платежа: ${selectedPayment.amount}\nСумма счета: ${selectedBill.amount}`);
      console.log('Matching:', { paymentId: selectedPayment.id, billId: selectedBill.id });
      
      setSelectedPaymentId(null);
      setSelectedBillId(null);
    }
  };

  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <h1>Сопоставление счетов и платежей</h1>
      </header>

      <main className={styles.mainContent}>
        <DataTable<Payment>
          title="Платежи"
          data={mockPayments}
          columns={paymentColumns}
          selectedId={selectedPaymentId}
          onRowSelect={setSelectedPaymentId}
        />
        <DataTable<Bill>
          title="Счета"
          data={mockBills}
          columns={billColumns}
          selectedId={selectedBillId}
          onRowSelect={setSelectedBillId}
        />
      </main>

      <footer className={styles.actionPanel}>
        <div className={styles.selectionInfo}>
            <div className={styles.selectedItem}>
                <strong>Выбранный платеж:</strong>
                <span>{selectedPayment ? `№${selectedPayment.id} от ${selectedPayment.creationDate} на сумму ${selectedPayment.amount.toFixed(2)}` : 'Не выбран'}</span>
            </div>
            <div className={styles.selectedItem}>
                <strong>Выбранный счет:</strong>
                <span>{selectedBill ? `№${selectedBill.id} на сумму ${selectedBill.amount.toFixed(2)}` : 'Не выбран'}</span>
            </div>
        </div>
        <button
          className={styles.matchButton}
          onClick={handleMatch}
          disabled={!selectedPaymentId || !selectedBillId}
        >
          Сопоставить
        </button>
      </footer>
    </div>
  );
}
