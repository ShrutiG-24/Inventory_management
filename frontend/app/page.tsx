"use client";

import { useEffect, useState } from "react";
import axios from "axios";

type Item = {
  _id: string;
  name: string;
  quantity: number;
  threshold: number;
  status: string;
};

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [threshold, setThreshold] = useState("");

  /* ================= READ ================= */
  const fetchInventory = async () => {
    const res = await axios.get("http://localhost:5000/api/inventory");
    setItems(res.data);
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  /* ================= CREATE ================= */
  const addItem = async () => {
    if (!name || !quantity || !threshold) return;

    await axios.post("http://localhost:5000/api/inventory/add", {
      name,
      quantity: Number(quantity),
      threshold: Number(threshold),
    });

    setName("");
    setQuantity("");
    setThreshold("");
    fetchInventory();
  };

  /* ================= UPDATE ================= */
  const updateQuantity = async (id: string, qty: number) => {
    await axios.put(`http://localhost:5000/api/inventory/update/${id}`, {
      quantity: qty,
    });
    fetchInventory();
  };

  /* ================= DELETE ================= */
  const deleteItem = async (id: string) => {
    await axios.delete(
      `http://localhost:5000/api/inventory/delete/${id}`
    );
    fetchInventory();
  };
  /* ================= SELL ITEM ================= */
const sellItem = async (id: string) => {
  try {
    await axios.post(`http://localhost:5000/api/inventory/sell/${id}`);
    fetchInventory(); // refresh table after selling
  } catch (err) {
    console.error("Error selling item", err);
  }
};



  return (
    <main style={{ padding: 20 }}>
      <h1>📦 Inventory Dashboard</h1>

      {/* CREATE */}
      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Item Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Quantity"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <input
          placeholder="Threshold"
          type="number"
          value={threshold}
          onChange={(e) => setThreshold(e.target.value)}
        />
        <button onClick={addItem}>Add Item</button>
      </div>

      {/* READ */}
      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td>{item.name}</td>

              {/* UPDATE */}
              <td>
                <input
                  type="number"
                  defaultValue={item.quantity}
                  onBlur={(e) =>
                    updateQuantity(item._id, Number(e.target.value))
                  }
                  style={{ width: "60px" }}
                />
              </td>
              <td>
  <button onClick={() => deleteItem(item._id)}>❌ Delete</button>
</td>


              <td
                style={{
                  fontWeight: "bold",
                  color:
                    item.status === "DEAD STOCK"
                      ? "red"
                      : item.status === "LOW STOCK"
                      ? "orange"
                      : "green",
                }}
              >
                {item.status}
              </td>

              {/* DELETE */}
              <td>
                <button onClick={() => deleteItem(item._id)}>❌ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
