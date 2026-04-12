import React, { useContext, useMemo } from 'react';
import { GlobalContext } from '../context/globalState';
import './summary.css';

export const Summary = () => {
  const { transactions } = useContext(GlobalContext);

  const { balance, income, expense } = useMemo(() => {
    let income = 0, expense = 0;
    transactions.forEach((t) => {
      t.amount > 0 ? (income += t.amount) : (expense += t.amount);
    });
    return {
      balance: (income + expense).toFixed(2),
      income:  income.toFixed(2),
      expense: Math.abs(expense).toFixed(2),
    };
  }, [transactions]);

  return (
    <div className="summary">
      <p className="summary__label">Your Balance</p>
      <h1 className="summary__balance">₹{balance}</h1>
      <div className="summary__cards">
        <div className="summary__card">
          <p className="summary__card-label">Income</p>
          <h3 className="summary__card-amount summary__card-amount--income">₹{income}</h3>
        </div>
        <div className="summary__card">
          <p className="summary__card-label">Expenses</p>
          <h3 className="summary__card-amount summary__card-amount--expense">₹{expense}</h3>
        </div>
      </div>
    </div>
  );
};