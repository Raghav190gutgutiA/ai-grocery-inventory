const amqp = require("amqplib");
const Inventory = require("../model/Inventory");

const startConsumer = async () => {
  const connection = await amqp.connect(process.env.RABBITMQ_URI);
  const channel = await connection.createChannel();

  await channel.assertQueue("inventory_events", { durable: true });

  channel.consume("inventory_events", async (msg) => {
    const data = JSON.parse(msg.content.toString());

    if (data.type === "PRODUCT_CREATED") {
      await Inventory.create({
        productId: data.productId,
        stock: 0
      });
    }

    if (data.type === "PRODUCT_DELETED") {
      await Inventory.deleteOne({
        productId: data.productId
      });
    }

    channel.ack(msg);
  });
};

module.exports = startConsumer;