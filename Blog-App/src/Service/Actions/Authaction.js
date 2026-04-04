import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  getAuth
} from "firebase/auth";

import app from "../../Firebase/Firebase.Config";
const auth = getAuth(app);


export const loginUser = (email, password) => async (dispatch) => {
  try {
    dispatch({ type: "AUTH_LOADING" });

    const res = await signInWithEmailAndPassword(auth, email, password);

    dispatch({
      type: "LOGIN_SUCCESS",
      payload: res.user
    });

  } catch (err) {
    dispatch({ type: "AUTH_ERROR", payload: err.message });
  }
};


export const signupUser = (email, password) => async (dispatch) => {
  try {
    dispatch({ type: "AUTH_LOADING" });

    const res = await createUserWithEmailAndPassword(auth, email, password);

    dispatch({
      type: "LOGIN_SUCCESS",
      payload: res.user
    });

  } catch (err) {
    dispatch({ type: "AUTH_ERROR", payload: err.message });
  }
};


export const googleLogin = () => async (dispatch) => {
  try {
    dispatch({ type: "AUTH_LOADING" });

    const provider = new GoogleAuthProvider();
    const res = await signInWithPopup(auth, provider);

    dispatch({
      type: "LOGIN_SUCCESS",
      payload: res.user
    });

  } catch (err) {
    dispatch({ type: "AUTH_ERROR", payload: err.message });
  }
};


export const logoutUser = () => async (dispatch) => {
  await signOut(auth);
  dispatch({ type: "LOGOUT" });
};


export const listenToAuthChanges = () => (dispatch) => {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      dispatch({ type: "LOGIN_SUCCESS", payload: user });
    } else {
      dispatch({ type: "LOGOUT" });
    }
  });
};