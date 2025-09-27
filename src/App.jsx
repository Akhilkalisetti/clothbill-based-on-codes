import React, { useState } from "react";
import Name from "./Name";
const products = {
  SH001: { name: "Shirt", price: 500 },
  PT001: { name: "Pants", price: 800 },
  JK001: { name: "Jacket", price: 1200 },
  TS001: { name: "T-Shirt", price: 300 },
};

function App() {
  const [code, setCode] = useState("");
  const [bill, setBill] = useState([]);

  const addItem = () => {
    if (products[code]) {
      setBill((prev) => {
        const existing = prev.find((item) => item.code === code);
        if (existing) {
          return prev.map((item) =>
            item.code === code ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [...prev, { code, ...products[code], qty: 1 }];
      });
    } else {
      alert("Invalid product code");
    }
    setCode("");
  };

  const total = bill.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "auto" }}>
      <input placeholder="Name"></input>
      <div>
        <p>
          SH001: "Shirt", price: 500 <br></br>
          PT001 : "Pants", price: 800  <br></br>
          JK001: "Jacket", price: 1200 <br></br>
          TS001: "T-Shirt", price: 300 
        </p>
      </div>
      <h1>Clothing Billing System</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter Product Code (e.g., SH001)"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button onClick={addItem} style={{ padding: "8px 15px" }}>
          Add
        </button>
      </div>

      <table border="1" cellPadding="8" cellSpacing="0" width="100%">
        <thead>
          <tr>
            <th>Code</th>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {bill.map((item) => (
            <tr key={item.code}>
              <td>{item.code}</td>
              <td>{item.name}</td>
              <td>{item.qty}</td>
              <td>₹{item.price}</td>
              <td>₹{item.price * item.qty}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ textAlign: "right", marginTop: "20px" }}>
        Grand Total: ₹{total}
      </h2>
    </div>
  );
}

export default App;
