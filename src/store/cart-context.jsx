import { createContext } from "react";

const CartContext = createContext({
  items: [],
  addItem: (item) => {},
  removeItem: (id) => {},
  totalItems:0,
  loadCart: (items) => {}
});

export default CartContext;
