import { useContext } from "react";
import { ItemsContext } from "../contexts/ItemContextProvider";

 export function useItemsContext() {
  const context = useContext(ItemsContext);

  if (!context) {
    throw new Error("useItemsContest must be within an ItemsContextProvider");
  }
  return context;
}
