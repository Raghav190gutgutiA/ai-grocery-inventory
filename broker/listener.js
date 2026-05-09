const amqp = require("amqplib");
const Inventory = require("../model/Inventory");

const startConsumer = async () => {
  const connection = await amqp.connect(process.env.RABBITMQ_URI);

  const channel = await connection.createChannel();

  await channel.assertQueue("inventory_events", {
    durable: true
  });

  channel.consume("inventory_events", async (msg) => {

    const data = JSON.parse(msg.content.toString());

    if (data.type === "PRODUCT_CREATED") {

      await Inventory.create({
        product: data.product,
        stock: 0
      });
    }

    if (data.type === "PRODUCT_UPDATED") {

      await Inventory.findOneAndUpdate(
        {
          "product._id": data.product._id
        },
        {
          $set: {
            product: data.product
          }
        }
      );
    }

    if (data.type === "PRODUCT_DELETED") {

      await Inventory.deleteOne({
        "product._id": data.product._id
      });
    }

    channel.ack(msg);

  });
};

module.exports = startConsumer;