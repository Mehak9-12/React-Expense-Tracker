import React, { useContext } from 'react';
import { GlobalContext } from '../context/globalState';
import './item.css';

export const TransactionItem = ({ t }) => {
  const { deleteTransaction, startEditing } = useContext(GlobalContext);
  const isExpense = t.amount < 0;

  return (
    <li className={`tx-item ${isExpense ? 'tx-item--minus' : 'tx-item--plus'}`}>
      <span className="tx-item__name">{t.text}</span>
      <div className="tx-item__right">
        <span className={`tx-item__amount ${isExpense ? 'tx-item__amount--minus' : 'tx-item__amount--plus'}`}>
          {isExpense ? '-' : '+'}₹{Math.abs(t.amount).toFixed(2)}
        </span>
        <button
          className="tx-item__btn tx-item__btn--edit"
          onClick={() => startEditing(t)}
          title="Edit"
        >
          ✎
        </button>
        <button
          className="tx-item__btn tx-item__btn--delete"
          onClick={() => deleteTransaction(t.id)}
          title="Delete"
        >
          ✕
        </button>
      </div>
    </li>
  );
};