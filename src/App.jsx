import React from 'react';
import { GlobalProvider } from './context/globalState';
import { Summary } from './components/Summary';
// import { TransactionList } from './components/transactionList';
// import { TransactionForm } from './components/transactionForm';

function App() {
  return (
    <GlobalProvider>
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="w-full max-w-5xl bg-white rounded-[3rem] shadow-2xl p-6 md:p-12">
          <h2 className="text-3xl font-black text-center mb-10 text-gray-800">Expense Tracker</h2>
          
          <Summary />
          
          <div className="flex flex-col md:flex-row gap-12">
            {/* <TransactionList />
            <TransactionForm /> */}
          </div>
        </div>
      </div>
    </GlobalProvider>
  );
}

export default App;