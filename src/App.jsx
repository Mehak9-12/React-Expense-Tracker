import React from 'react';
import { GlobalProvider } from './context/globalState';
import { Summary }         from './components/Summary';
import { TransactionList } from './components/transactionList';
import { TransactionForm } from './components/transactionForm';
import './App.css';

function App() {
  return (
    <GlobalProvider>
      <div className="app">
        <div className="app__container">
          <h2 className="app__heading">Expense Tracker</h2>

          <Summary />

          <div className="app__grid">
            <div className="app__left">
              <TransactionList />
            </div>
            <div className="app__right">
              <TransactionForm />
            </div>
          </div>
        </div>
      </div>
    </GlobalProvider>
  );
}

export default App;