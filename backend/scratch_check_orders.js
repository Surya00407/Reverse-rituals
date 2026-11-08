const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const Order = require('./models/Order');

async function checkOrders() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const start = new Date('2026-11-03T18:30:00.000Z'); // 2026-11-04 00:00:00 IST
    const end = new Date('2026-11-08T18:30:00.000Z');   // 2026-11-08 23:59:59 IST

    const orders = await Order.find({ createdAt: { $gte: start, $lte: end } }).sort({ createdAt: 1 }).lean();
    console.log(`Total orders found between Nov 4 and Nov 8: ${orders.length}`);

    const summary = {};
    orders.forEach(o => {
      const d = new Date(o.createdAt);
      const istTime = new Date(d.getTime() + (5.5 * 60 * 60 * 1000));
      const bookingDate = istTime.toISOString().slice(0, 10);
      const deliveryDate = o.estimatedDelivery ? o.estimatedDelivery.toISOString().slice(0, 10) : 'none';
      const key = `${bookingDate} (booking) -> ${deliveryDate} (delivery)`;
      summary[key] = (summary[key] || 0) + 1;
    });

    console.log('\nOrder Breakdown:');
    console.table(summary);
  } catch (error) {
    console.error('Error checking orders:', error);
  } finally {
    await mongoose.disconnect();
  }
}

checkOrders();
