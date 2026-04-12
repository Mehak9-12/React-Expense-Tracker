import React, { useContext } from 'react';
import { GlobalContext } from '../context/globalState';
import { TransactionItem } from './transactionItem';
import './list.css';

export const TransactionList = () => {
  const { transactions } = useContext(GlobalContext);

  return (
    <div className="tx-list">
      <h3 className="tx-list__title">Transactions</h3>
      <ul className="tx-list__ul">
        {transactions.length === 0 ? (
          <p className="tx-list__empty">No transactions yet</p>
        ) : (
          transactions.map((t) => <TransactionItem key={t.id} t={t} />)
        )}
      </ul>
    </div>
  );
};