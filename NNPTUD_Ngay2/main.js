function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}


const products = [
    new Product(1, "Laptop Dell XPS 13", 25000000, 5, "Electronics", true),
    new Product(2, "iPhone 15 Pro", 32000000, 3, "Electronics", true),
    new Product(3, "Samsung Watch", 8000000, 0, "Electronics", false),
    new Product(4, "Leather Bag", 5000000, 2, "Accessories", true),
    new Product(5, "Gold Necklace", 12000000, 1, "Accessories", true),
    new Product(6, "Bluetooth Earbuds", 3000000, 8, "Accessories", true),
    new Product(7, "Wireless Mouse", 2000000, 10, "Electronics", true)
];

console.log("=== Danh sach sp ===");
products.forEach(p => console.log(`${p.name} - ${p.category}`));


console.log("\n=== mảng chứa name và price ===");
const productNamePrice = products.map(p => ({ name: p.name, price: p.price }));
console.log(productNamePrice);


console.log("\n=== Sản phẩm còn hàng ===");
const inStockProducts = products.filter(p => p.quantity > 0);
console.log(inStockProducts);


const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log(`\n=== Có sản phẩm giá > 30.000.000: ${hasExpensiveProduct} ===`);


const allAccessoriesAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);
console.log(`=== Tất cả Accessories đang được bán: ${allAccessoriesAvailable} ===`);



const totalInventoryValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
console.log(`=== Tổng giá trị kho: ${totalInventoryValue.toLocaleString('vi-VN')} VND ===`);


console.log("\n=== Tên sản phẩm - danh mục - trạng thái ===");
for (const product of products) {
    const status = product.isAvailable ? "Còn bán" : "Không bán";
    console.log(`${product.name} – ${product.category} – ${status}`);
}


console.log("\n=== thuộc tính của sản phẩm ===");
const firstProduct = products[0];
for (const key in firstProduct) {
    console.log(`${key}: ${firstProduct[key]}`);
}

const secondProduct = products[1];
for (const key in secondProduct) {
    console.log(`${key}: ${secondProduct[key]}`);
}

console.log("\n=== Danh sách tên sản phẩm đang bán và còn hàng ===");
const availableInStockNames = products
    .filter(p => p.isAvailable === true && p.quantity > 0)
    .map(p => p.name);
console.log(availableInStockNames);
