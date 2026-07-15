import express from "express"

const app = express();
const PORT = 5000;

//middleware อ่าน json จาก request body
app.use(express.json());

let products = [
    {id: 1, name: "Laptop1", price: 1590},
    {id: 2, name: "Laptop2", price: 1800},
    {id: 3, name: "Laptop3", price: 2000}
]

//Routing
app.get("/",(req, res) =>{
    res.status(200).send("Hello Word!")
});

//ดึงข้อมูลสินค้าทั้งหมด
app.get("/api/products", (req, res) => {
    return res.status(200).json(products)
});
//ดึงข้อมูลสินค้าเฉพาะชิ้นที่ระบุ
app.get("/api/products/:id", (req, res) => {
    const productId= Number(req.params.id);
    const product = products.find((p) => p.id === productId);
    if (!product) {
      return res.status(404).json({ message: "ไม่พบสินค้าชิ้นนี้" });
    }
    return res.status(200).json(product);
});
//เพิ่มสินค้าใหม่
app.post("/api/products", (req, res) => {
    const { name, price } = req.body;
    if(!name || !price){
        return res.status(400).json({ message: "กรุณากรอกข้อมูลชื่อสินค้า" });
    }
    const newProducts = {
        id: products.length > 0 ? Math.max(...products.map((p)=> p.id)) +1 : 1,
        name: name,
        price: Number(price),
    };
    products.push(newProducts);
    return res.status(201).json(newProducts);
});
//แก้ไขข้อมูลสินค้าชิ้นที่ระบุแบบทั้งหมด
app.put("/api/products/:id", (req, res) => {
  const { name, price } = req.body;
  const productId = Number(req.params.id);
  const productIndex = products.findIndex((p) => p.id === productId);
  if (productIndex === -1) {
    return res.status(404).json({ message: "ไม่พบสินค้า" });
  }
  products[productIndex] = {
    id: productId,
    name: name || products[productIndex].name,
    price: Number(price) || products[productIndex].price,
  };
  return res.status(200).json(products[productIndex]);
});
//ลบสินค้าชิ้นที่ระบุ
app.delete("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);
    const productIndex = products.findIndex((p) => p.id === productId);
    if (productIndex === -1) {
      return res.status(404).json({ message: "ไม่พบสินค้า" });
    }
    const deletedProduct = productId.splice(productIndex, 1);
    return res.status(200).json({
        message: "ลบสินค้าออกแล้ว",
        deletedProduct: deletedProduct[0],
    });
});

//ดักฟัง request
app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
})