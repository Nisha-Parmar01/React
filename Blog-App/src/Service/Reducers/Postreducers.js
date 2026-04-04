const initialState = {
  posts: [],
  loading: false,
  error: null,
};

const postReducer = (state = initialState, action) => {
  switch (action.type) {
    case "POST_LOADING":
      return { ...state, loading: true, error: null };

    case "FETCH_POSTS_SUCCESS":
      return { ...state, posts: action.payload, loading: false };

    case "ADD_POST_SUCCESS":
      return { ...state, posts: [action.payload, ...state.posts], loading: false };

    case "UPDATE_POST_SUCCESS":
      return {
        ...state,
        posts: state.posts.map(post =>
          post.id === action.payload.id ? action.payload : post
        ),
        loading: false
      };

    case "DELETE_POST_SUCCESS":
      return { ...state, posts: state.posts.filter(post => post.id !== action.payload), loading: false };

    case "POST_ERROR":
      return { ...state, error: action.payload, loading: false };

    default:
      return state;
  }
};

export default postReducer;