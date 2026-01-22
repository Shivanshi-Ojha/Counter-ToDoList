import React, { useReducer } from "react";
import { DataProvider } from "../store/store";

const initialState = {
  count: 0,
  method: "default",
};

const reducerFun = (state, action) => {
  switch (action.type) {
    case "increment":
      return { ...state, count: state.count + 1, method: action.type };

    case "decrement":
      return { ...state, count: state.count - 1, method: action.type };

    case "reset":
      return { ...state, count: 0, method: action.type };

    default:
      return state;
  }
};

const AllProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducerFun, initialState);

  return (
    <DataProvider.Provider value={{ state, dispatch }}>
      {children}
    </DataProvider.Provider>
  );
};

export default AllProvider;
 