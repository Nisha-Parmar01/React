import { db } from "../../Firebase/Firebase.Config";
import { collection, getDocs, deleteDoc, doc, updateDoc, setDoc } from "firebase/firestore";

export const fetchPosts = () => async (dispatch) => {
  try {
    dispatch({ type: "POST_LOADING" });
    const querySnapshot = await getDocs(collection(db, "posts"));
    const posts = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    dispatch({ type: "FETCH_POSTS_SUCCESS", payload: posts });
  } catch (error) {
    dispatch({ type: "POST_ERROR", payload: error.message });
  }
};

export const addPost = (post) => async (dispatch) => {
  try {
    dispatch({ type: "POST_LOADING" });
    console.log("Adding post to Firebase:", post);
    const postRef = doc(db, "posts", post.id);
    await setDoc(postRef, post);
    console.log("Post added with ID:", post.id);
    dispatch({ type: "ADD_POST_SUCCESS", payload: post });
    return post;
  } catch (error) {
    console.log("Error adding post:", error);
    dispatch({ type: "POST_ERROR", payload: error.message });
    throw error;
  }
};

export const updatePost = (id, updatedPost) => async (dispatch) => {
  try {
    dispatch({ type: "POST_LOADING" });
    const postRef = doc(db, "posts", id);
    await updateDoc(postRef, updatedPost);
    dispatch({ type: "UPDATE_POST_SUCCESS", payload: { id, ...updatedPost } });
  } catch (error) {
    dispatch({ type: "POST_ERROR", payload: error.message });
  }
};

export const deletePost = (id) => async (dispatch) => {
  try {
    dispatch({ type: "POST_LOADING" });
    await deleteDoc(doc(db, "posts", id));
    dispatch({ type: "DELETE_POST_SUCCESS", payload: id });
  } catch (error) {
    dispatch({ type: "POST_ERROR", payload: error.message });
  }
};