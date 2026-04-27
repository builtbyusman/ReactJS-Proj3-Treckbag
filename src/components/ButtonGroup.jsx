import Button from "./Button";
import { userItemsStore } from "../stores/itemsStore";

export default function ButtonGroup() {
  const MarlAllAsComplete = userItemsStore((state) => state.MarkAllAsComplete);
  const MarlAllAsInComplete = userItemsStore((state) => state.MarkAllAsInComplete);
  const ResetToInitial = userItemsStore((state) => state.ResetToInitial);
  const RemoveAllItems = userItemsStore((state) => state.RemoveAllItems);
  return (
    <section className="button-group">
      <Button onClick={MarlAllAsComplete} buttonType="secondary">
        Mark all as complete
      </Button>
      <Button onClick={MarlAllAsInComplete} buttonType="secondary">
        Mark all as incomplete
      </Button>
      <Button onClick={ResetToInitial} buttonType="secondary">
        Reset to initial
      </Button>
      <Button onClick={RemoveAllItems} buttonType="secondary">
        Remove all items
      </Button>
    </section>
  );
}
