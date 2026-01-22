import React from "react";
import { createBrowserRouter,RouterProvider} from "react-router-dom";
import App from "../App";
import Counter from "../CounterByReducer/Counter";
import ToDoList from "../To Do List/ToDoList";

const RoutingArea = () => {

  const ways = createBrowserRouter([
    {
      path: "/",
      element: <App />,
      children: [
        {path:"/", element:<ToDoList/>},
        { path: "ToDoList", element: <ToDoList /> },
        { path: "Counter", element: <Counter /> }
      ]
    }
  ]);

  return <RouterProvider router={ways} />;
};

export default RoutingArea;