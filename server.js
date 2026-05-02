require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");
const startConsumer = require("./broker/listener");

const PORT = process.env.PORT || 5002;

const startServer = async () => {
  try {
    await connectDB();
    console.log("MongoDB Connected");

    await startConsumer();
    console.log("RabbitMQ Consumer Started");

    app.listen(PORT, () => {
      console.log(`Inventory service running on port ${PORT}`);
    });

  } catch (err) {
    console.error("Startup failed:", err.message);
    process.exit(1);
  }
};

startServer();