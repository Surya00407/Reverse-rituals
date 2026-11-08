const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const Order = require('./models/Order');
const { getEstimatedDeliveryDate } = require('./utils/deliveryHelper');

async function updateOrders() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const start = new Date('2026-11-03T18:30:00.000Z'); // 2026-11-04 00:00:00 IST
    const end = new Date('2026-11-08T18:30:00.000Z');   // 2026-11-08 23:59:59 IST

    const orders = await Order.find({ createdAt: { $gte: start, $lte: end } });
    console.log(`Found ${orders.length} orders to update.`);

    let updatedCount = 0;
    for (const order of orders) {
      const newEstimatedDelivery = getEstimatedDeliveryDate(order.createdAt);
      order.estimatedDelivery = newEstimatedDelivery;
      await order.save();
      updatedCount++;
      if (updatedCount % 50 === 0 || updatedCount === orders.length) {
        console.log(`Progress: ${updatedCount}/${orders.length} orders updated`);
      }
    }

    console.log(`\nSuccessfully updated ${updatedCount} orders.`);
  } catch (error) {
    console.error('Error updating orders:', error);
  } finally {
    await mongoose.disconnect();
  }
}

updateOrders();
