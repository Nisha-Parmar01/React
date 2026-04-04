import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { listenToAuthChanges } from "./Service/Actions/Authaction";

import Header from "./Components/Header/Header";
import PostList from "./Components/PostList/PostlList";
import PostForm from "./Components/PostForm/Postform";
import Signin from "./Components/Login/Signin";
import Signup from "./Components/Login/Signup";
import PostDetails from "./Components/Postdetails/PostDetails";
import Edit from "./Components/Edit/Edit";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(listenToAuthChanges());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

function AppRoutes() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<PostList />} />
        <Route path="/add" element={<PostForm />} />
        <Route path="/post/:id" element={<PostDetails />} />
        <Route path="/edit/:id" element={<Edit />} />
        <Route path="/login" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
}

export default App;