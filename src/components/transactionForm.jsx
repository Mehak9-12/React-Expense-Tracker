import React, { useState, useContext, useEffect } from 'react';
import { GlobalContext } from '../context/globalState';
import './form.css';

export const TransactionForm = () => {
  const { addTransaction, updateTransaction, editData, stopEditing } = useContext(GlobalContext);

  const [text,   setText]   = useState('');
  const [amount, setAmount] = useState('');

  // Populate fields when editing starts
  useEffect(() => {
    if (editData.isEditing) {
      setText(editData.item.text);
      setAmount(editData.item.amount);
    } else {
      setText('');
      setAmount('');
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || amount === '') return;

    if (editData.isEditing) {
      updateTransaction({ ...editData.item, text: text.trim(), amount: +amount });
      stopEditing();
    } else {
      addTransaction({ id: Date.now(), text: text.trim(), amount: +amount });
    }

    setText('');
    setAmount('');
  };

  const handleCancel = () => {
    stopEditing();
    setText('');
    setAmount('');
  };

  return (
    <div className="tx-form">
      <h3 className="tx-form__title">
        {editData.isEditing ? 'Edit Transaction' : 'Add Transaction'}
      </h3>

      <form onSubmit={handleSubmit}>
        <div className="tx-form__field">
          <label className="tx-form__label">Description</label>
          <input
            type="text"
            className="tx-form__input"
            placeholder="Enter description..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
        </div>

        <div className="tx-form__field">
          <label className="tx-form__label">Amount</label>
          <input
            type="number"
            className="tx-form__input"
            placeholder="Enter amount..."
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
          <p className="tx-form__hint">Use negative (−) for expenses</p>
        </div>

        <button type="submit" className={`tx-form__submit ${editData.isEditing ? 'tx-form__submit--edit' : ''}`}>
          {editData.isEditing ? 'Update Transaction' : 'Add Transaction'}
        </button>

        {editData.isEditing && (
          <button type="button" className="tx-form__cancel" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};