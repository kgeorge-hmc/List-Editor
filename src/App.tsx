import "./App.css";
import { useState } from "react";

function App() {
  const [items, setItems] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  function handleAddItem(e: { preventDefault: () => void }) {
    e.preventDefault();

    if (inputValue.trim() === "") return;
    setItems([...items, inputValue]);
    setInputValue("");
  }

  function handleDeleteItem(index: number) {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  }

  function handleDrop(index: number) {
    if (dragIndex === null) return;
    if (dragIndex === index) return;

    const newItems = [...items];

    const draggedItem = newItems[dragIndex];
    newItems.splice(dragIndex, 1);
    newItems.splice(index, 0, draggedItem);

    setItems(newItems);
    setDragIndex(null);
  }

  return (
    <>
      <div className="container">
        <div className="app">
          <div className="list-editor">
            <div className="title">
              <h1>List Editor</h1>
            </div>
            {items.length > 0 && (
              <div className="list">
                {items.map((item, index) => (
                  <div
                    key={index}
                    className="list-item"
                    draggable
                    onDrag={() => setDragIndex(index)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDrop(index)}
                  >
                    <span className="drag-handle">☰</span>
                    <span className="item-name">{item}</span>
                    <button
                      className="delete-button"
                      onClick={() => handleDeleteItem(index)}
                    >
                      X
                    </button>
                  </div>
                ))}
              </div>
            )}
            <form onSubmit={handleAddItem}>
              <div className="input-item">
                <input
                  type="text"
                  placeholder="Enter item..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />

                <button type="submit">Add</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
