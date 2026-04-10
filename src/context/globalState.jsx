import React,{createContext,useReducer,useEffect,useState} from 'react';
import AppReducer from './AppReducer';
const initialState={
    transactions:JSON.parse(localStorage.getItem('expense-tracker-data')) || []

};
export const GlobalContext=createContext(initialState);
export const GlobalProvider=({children})=>{
    const[state,dispatch]=useReducer(AppReducer,initialState);
     const [editData, setEditData] = useState({ item: {}, isEditing: false });
    useEffect(()=>{
        localStorage.setItem('expense-tracker-data', JSON.stringify(state.transactions));
    },[state.transactions]);

   const addTransaction = (t) => dispatch({ type: 'ADD_TRANSACTION', payload: t });
  const deleteTransaction = (id) => dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  const updateTransaction = (t) => dispatch({ type: 'UPDATE_TRANSACTION', payload: t });
  
  const startEditing = (t) => setEditData({ item: t, isEditing: true });
  const stopEditing = () => setEditData({ item: {}, isEditing: false })
  
  return(
    <GlobalContext.Provider value={{
transactions: state.transactions,
      deleteTransaction,
      addTransaction,
      updateTransaction,
      editData,
      startEditing,
      stopEditing
    }}>
        {children}
    </GlobalContext.Provider>
  )
}