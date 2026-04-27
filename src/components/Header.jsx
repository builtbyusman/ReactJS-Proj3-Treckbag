import { userItemsStore } from "../stores/itemsStore";
import Counter from "./Counter";
import Logo from "./Logo";

export default function Header() {
  const items = userItemsStore((state) => state.items);
  return (
    <>
      <header>
        <Logo />
        <Counter
          numberOfItemsPacked={items.filter((item) => item.packed).length}
          totleNumberOfItem={items.length}
        />
      </header>
    </>
  );
}
