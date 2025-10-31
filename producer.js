const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "my-producer",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();

const run = async () => {
  await producer.connect();

  for (let i = 1; i <= 10; i++) {
    const message = `Order number ${i}`;
    await producer.send({
      topic: "orders",
      messages: [{ value: message }],
    });
    console.log(`✅ Sent: ${message}`);
  }

  await producer.disconnect();
};

run().catch(console.error);
