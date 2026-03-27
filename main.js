//post da put ver gavakete, ver gavige

const express = require("express");
const app = express();
const fs = require("fs/promises");

app.use(express.json());

app.get("/products", async (req, res) => {
  const products = JSON.parse(await fs.readFile("./products.json", "utf-8"));
  res.json(products);
});

app.get("/products/:id", async (req, res) => {
  const products = JSON.parse(await fs.readFile("./products.json", "utf-8"));
  const idToFind = parseInt(req.params.id);
  const product = products.find((p) => p.id === idToFind);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

app.get("/products-ids", async (req, res) => {
  const products = JSON.parse(await fs.readFile("./products.json", "utf-8"));
  const ids = products.map((p) => p.id);
  res.json(ids);
});

app.delete("/products/:id", async (req, res) => {
  const products = JSON.parse(await fs.readFile("./products.json", "utf-8"));
  const idToDelete = parseInt(req.params.id);
  const product = products.find((p) => p.id === idToDelete);
  if (!product) return res.status(404).json({ error: "Product not found" });

  const filteredProducts = products.filter((p) => p.id !== idToDelete);
  await fs.writeFile(
    "./products.json",
    JSON.stringify(filteredProducts, null, 2),
  );

  res.json({ message: `Product with id ${idToDelete} has been deleted` });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
