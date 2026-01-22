import React, { useContext } from "react";
import { DataProvider } from "../store/store";

const Counter = () => {
  const { state, dispatch } = useContext(DataProvider);
  const { count, method } = state;

  return (
    <div className="container ">
      <div className="row ">
        <div className="col-md-6 mx-auto text-center border">

          {/* <div className="card shadow-lg p-4 text-center"> */}
           <h1>
            <span className="text-warning ">Counter <span className="text-success">App</span></span>
          </h1>
            <h1>
              Count: <span className="text-info">{count}</span>
            </h1>
           <h1>
            <p className="text-muted">
              Method: <b>{method}</b>
            </p>
           </h1>
            <div className="d-flex justify-content-between mx-4">
              <button
                className="btn btn-success px-4"
                onClick={() => dispatch({ type: "increment" })}
              >
                Incrment
              </button>

              <button
                className="btn btn-danger px-4"
                onClick={() => dispatch({ type: "decrement" })}
              >
                Decrement
              </button>

              <button
                className="btn btn-warning px-4"
                onClick={() => dispatch({ type: "reset" })}
              >
                Reset
              </button>
            </div>
          </div>

        </div>
      </div>
    // </div>
  );
};

export default Counter;
