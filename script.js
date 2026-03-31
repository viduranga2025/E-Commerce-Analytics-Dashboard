// 1. Chart Configuration
const ctx = document.getElementById('salesChart').getContext('2d');
const salesChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{
            label: 'Monthly Sales ($)',
            data: [1200, 1900, 3000, 2500, 4000],
            borderColor: '#3498db',
            tension: 0.4
        }]
    }
});

// 2. Product Data Management
let products = [
    { name: 'Laptop', price: 1200, stock: 5 },
    { name: 'Mouse', price: 25, stock: 50 },
    { name: 'Keyboard', price: 75, stock: 20 }
];

function renderProducts() {
    const tableBody = document.querySelector('#productTable tbody');
    tableBody.innerHTML = products.map(p => `
        <tr>
            <td>${p.name}</td>
            <td>$${p.price}</td>
            <td>${p.stock}</td>
        </tr>
    `).join('');
    
    // Update Stats
    document.getElementById('total-sales').innerText = `$${products.reduce((a, b) => a + b.price, 0)}`;
    document.getElementById('order-count').innerText = products.length;
}

// 3. Simple Interaction
document.getElementById('add-product-btn').addEventListener('click', () => {
    const name = prompt("Enter Product Name:");
    if(name) {
        products.push({ name: name, price: 100, stock: 10 });
        renderProducts();
    }
});

// Initial Load
renderProducts();