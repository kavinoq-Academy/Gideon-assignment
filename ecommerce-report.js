// ecommerce-report.js
const transactions = [
  { id: 'tr_1', customerId: 'c_1', items: [{ productId: 'p_1', price: 50, quantity: 2 }, { productId: 'p_2', price: 25, quantity: 1 }], status: 'completed' },
  { id: 'tr_2', customerId: 'c_2', items: [{ productId: 'p_3', price: 120, quantity: 1 }], status: 'completed' },
  { id: 'tr_3', customerId: 'c_1', items: [{ productId: 'p_2', price: 25, quantity: 3 }], status: 'pending' },
  { id: 'tr_4', customerId: 'c_3', items: [{ productId: 'p_4', price: 80, quantity: 1 }], status: 'completed' },
  { id: 'tr_5', customerId: 'c_1', items: [{ productId: 'p_1', price: 50, quantity: 1 }], status: 'completed' },
];


const report = transactions
.filter(transaction => transaction.status === 'completed')
.reduce((acc, transaction) => {
const totalPrice =transaction.items.reduce((itemAcc, item) => {
itemAcc += item.price * item.quantity;
return itemAcc;
}, 0);

const sumCustomerIdPrice = transaction.items.reduce((itemAcc, item) => {
itemAcc += item.price 
return itemAcc;
}, 0);

const keys = Object.entries(acc.customers)
const found = keys.find(([key]) => key === transaction.customerId)

if(found) {
  acc.customers[transaction.customerId] += sumCustomerIdPrice
} else {
    acc.customers[transaction.customerId] = sumCustomerIdPrice
}
acc.totalRevenue += totalPrice 
return acc;
},  { totalRevenue: 0, customers: {} });
console.log(report);
