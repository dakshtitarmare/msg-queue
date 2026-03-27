const { Worker } = require('bullmq');

const sendEmail = () =>
  new Promise((res) => setTimeout(res, 2 * 1000));

const worker = new Worker(
  "email-queue",
  async (job) => {
    console.log(`Message received id: ${job.id}`);
    console.log('Processing Message...');
    console.log(`Sending email to ${job.data.email}`);
    await sendEmail();
    console.log("Email Sent!!");
  },
  {
    connection: {
      host: '127.0.0.1',
      port: 6379 
    }
  }
);