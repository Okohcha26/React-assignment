const products = [
    {
        id: 1,
        name: "Regera",
        price: 10.99
    },
    {
        id: 2,
        name: "Agera",
        price: 15.99
    },
    {
        id: 3,
        name: "One:1",
        price: 20.99
    }
];
const users = [
    {
        id: 1,
        name: "John Doe",
        email: "john@example.com"
    },
    {
        id: 2,
        name: "Jane Doe",
        email: "jane@example.com"
    },
    {
        id: 3,
        name: "Jim Doe",
        email: "jim@example.com"
    }
];
const carts = [
    {
        id: 1,
        userId: 1,
        productId: 1,
        quantity: 2
    }
];
const orders = [
    {
        id: 1,
        userId: 1,
        productId: 1,
    }
]
module.exports = {
    products,
    users,
    carts,
    orders
}
