// import { useContext, useEffect, useState } from "react";
// import CartContext from "./cart-context";
// import AuthContext from "./auth-context";

// export default function CartProvider({ children }) {
//   const [items, setItems] = useState([]);
//   const authCtx = useContext(AuthContext);
  
//   // FIX 1: Remove "/cart" from the end of BASE_URL
//   const BASE_URL = "https://698245f1c9a606f5d44994d8.mockapi.io";

//   useEffect(() => {
//     console.log("Current User Email in Context:", authCtx.email);
//     if (!authCtx.email) {
//       setItems([]); // Clear cart on logout
//       return;
//     }

//     fetch(`${BASE_URL}/cart?email=${authCtx.email}`)
//       .then((res) => {
//         if (!res.ok) throw new Error("Failed to fetch");
//         return res.json();
//       })
//       .then((data) => {
//         // FIX 2: Ensure data is an array before setting state
//         if (Array.isArray(data)) {
//           setItems(data);
//         } else {
//           setItems([]);
//         }
//       })
//       .catch((err) => console.error("Cart fetch error:", err));
//   }, [authCtx.email]);

//   function addItem(item) {
//     // 1. Safety Check: If there's no email, stop immediately
//     if (!authCtx.email) {
//       console.error("No user email found. Cannot add to cart.");
//       return; 
//     }

//     const existing = items.find((i) => i.title === item.title);

//     if (existing) {
//       const updated = {
//         ...existing,
//         quantity: existing.quantity + 1,
//       };

//       fetch(`${BASE_URL}/cart/${existing.id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(updated),
//       });

//       setItems((prev) =>
//         prev.map((i) => (i.id === existing.id ? updated : i))
//       );
//     } else {
//       // 2. Explicitly use authCtx.email here
//       const newItem = {
//         ...item,
//         quantity: 1,
//         email: authCtx.email, // This is retrieved from your AuthProvider state
//       };

//       fetch(`${BASE_URL}/cart`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(newItem),
//       })
//         .then((res) => {
//           if (!res.ok) throw new Error("Post failed");
//           return res.json();
//         })
//         .then((data) => {
//           setItems((prev) => [...prev, data]);
//         })
//         .catch(err => console.error("Error adding item:", err));
//     }
//   }

//   function removeItem(id) {
//     fetch(`${BASE_URL}/cart/${id}`, { method: "DELETE" });
//     setItems((prev) => prev.filter((i) => i.id !== id));
//   }

//   // FIX 3: Calculate totalItems here
//   const totalItems = Array.isArray(items) 
//     ? items.reduce((sum, item) => sum + (item.quantity || 0), 0) 
//     : 0;

//   const value = {
//     items,
//     addItem,
//     removeItem,
//     totalItems, // Add this to the context value!
//   };

//   return (
//     <CartContext.Provider value={value}>
//       {children}
//     </CartContext.Provider>
//   );
// }
import { useContext, useEffect, useState, useCallback } from "react";
import CartContext from "./cart-context";
import AuthContext from "./auth-context";

export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const authCtx = useContext(AuthContext);
  const BASE_URL = "https://698245f1c9a606f5d44994d8.mockapi.io";

  // We use useCallback so we can call this function whenever we need a fresh sync
  const fetchCart = useCallback(async (userEmail) => {
    try {
      const response = await fetch(`${BASE_URL}/cart?email=${userEmail}`);
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      
      // Safety check: MockAPI sometimes returns an object instead of array on error
      if (Array.isArray(data)) {
        setItems(data);
      } else {
        setItems([]);
      }
    } catch (err) {
      console.error("Cart Loading Error:", err);
    }
  }, []);

  // Sync with Backend on login or refresh
  useEffect(() => {
    // 1. Check if email exists (either in context or directly in localStorage)
    const activeEmail = authCtx.email || localStorage.getItem("email");

    if (activeEmail) {
      fetchCart(activeEmail);
    } else {
      setItems([]); // Clear UI if no one is logged in
    }
  }, [authCtx.email, fetchCart]); 

  function addItem(item) {
    const activeEmail = authCtx.email || localStorage.getItem("email");
    if (!activeEmail) return;

    const existing = items.find((i) => i.title === item.title);

    if (existing) {
      const updated = { ...existing, quantity: existing.quantity + 1 };
      
      // Update Backend
      fetch(`${BASE_URL}/cart/${existing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      // Update UI
      setItems((prev) => prev.map((i) => (i.id === existing.id ? updated : i)));
    } else {
      const newItem = {
        ...item,
        quantity: 1,
        email: activeEmail,
      };

      // Add to Backend
      fetch(`${BASE_URL}/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem),
      })
        .then((res) => res.json())
        .then((data) => {
          setItems((prev) => [...prev, data]);
        });
    }
  }

  function removeItem(id) {
    fetch(`${BASE_URL}/cart/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  const totalItems = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

  const value = {
    items,
    addItem,
    removeItem,
    totalItems,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}