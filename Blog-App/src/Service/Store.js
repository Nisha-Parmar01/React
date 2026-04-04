import { combineReducers, createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import authReducer from "./Reducers/AuthReducer";
import postReducer from "./Reducers/Postreducers";
const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const rootReducer = combineReducers({
  postReducer,
   authReducer
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export { store };
