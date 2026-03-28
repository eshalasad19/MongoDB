use ('ecommerce')

// Delete One

// db.contacts.deleteOne({ name: "Alice" })

db.orders.deleteMany({ status: "Delivered" })