import React, { createContext, useReducer, useEffect } from "react";
import { toast } from "sonner";
import WishlistContext from "./WishlistContext.jsx";

const initialState = {
  wishlist: [],
  loading: true,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_WISHLIST":
      return { ...state, favourite: action.payload, loading: false };
    case "ADD_TO_WISHLIST":
      return { ...state, favourite: [...state.favourite, action.payload] };
    case "REMOVE_FROM_WISHLIST":
      return {
        ...state,
        favourite: state.favourite.filter((item) => item.id !== action.payload),
      };
    default:
      return state;
  }
}

const WishlistProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const stored = JSON.stringify(localStorage.getItem("wishlist")) || [];
    dispatch({ type: "SET_WISHLIST", payload: stored });
  }, []);

  
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(state.favourite));
  }, [state.favourite]);

  const addToWishlist = (item) => {
    dispatch({ type: "ADD_TO_WISHLIST", payload: item });
    toast.success(`${item.name} added to wishlist ❤️`);
  };

  const removeFromWishlist = (id) => {
    dispatch({ type: "REMOVE_FROM_WISHLIST", payload: id });
    toast.error(`Item removed from wishlist 💔`);
  };

  return (
    <WishlistContext.Provider
      value={{
        favourite: state.favourite,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export { WishlistProvider };
export default WishlistContext;

// import { useEffect, useReducer } from "react";
// import Api from "../../../../Api/Api";
// import { toast } from "sonner";
// import WishlistContext from "./WishlistContext";

// const intialState = {
//   wishlist: [],
//   loding: true,
// };

// function reducer(state, action) {
//   switch (action.type) {
//     case "set_list":
//       return { ...state, favourite: action.payload, loading: false };

//     case "set_wish_list":
//       return {...state, favourite:[...state.favourite, action.payload]}

//     default:
//       return state;
//   }
// }
// export const WishlistProvider = ({ children }) => {
//   const [state, dispatch] = useReducer(reducer, intialState);

//   useEffect(() => {
//     const fetchData = async () => {
//       const res = await Api.get(`/wishlist`);
//       console.log("list: ", res?.data);
//       dispatch({ type: "set_list", payload: res?.data });
//     };
//     fetchData();
//   }, []);

//   const addToWishlist = async (product) => {
//     const res = await Api.post(`/wishlist`, product);
//     toast.success("Product Added to your wishlist ❤️");
//     dispatch({ type: "set_wish_list", payload: res.data });
//   };

//   return (
//     <WishlistContext.Provider value={{ wishlist: state.wishlist, addToWishlist }}>
//       {children}
//     </WishlistContext.Provider>
//   );
// };
