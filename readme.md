# Message Queue Implementation with BullMQ

This repository contains my implementation of a background processing system using **BullMQ** and **Redis**, inspired by [Piyush Garg's comprehensive crash course](https://youtu.be/yXPKB7fHxfo?si=5Y-VWm3kvsz3dJ5G).

## What I Learned

During the development of this project, I gained a deep understanding of **System Design** patterns, specifically how to handle long-running tasks without blocking the main execution thread.

### Key Technical Concepts:
* **Asynchronous Processing:** Moving heavy tasks (like email sending) out of the Request-Response cycle to keep the API responsive.
* **Producer-Consumer Architecture:**  
    * **Producer:** How to add jobs to the queue with specific data.
    * **Consumer/Worker:** How to create dedicated workers that "listen" for jobs and execute them.
* **Redis as a Backend:** Using Redis not just for caching, but as a robust state management layer for tracking "Waiting," "Active," and "Completed" jobs.
* **BullMQ Features:** Implementing advanced queue features like job retries, delays, and priority management.

![output](./Screenshot%202026-03-28%20at%201.12.47 AM.png)

---

## Why this Tutorial was Helpful

The video [What are Message Queues?](https://youtu.be/yXPKB7fHxfo?si=5Y-VWm3kvsz3dJ5G/) was instrumental in bridging the gap between theory and code.

* **The "Why" Before the "How":** The first 30 minutes of theory  provided the necessary context on why we need queues in a real-world backend.
* **Visualizing the Flow:** The explanation of how messages move through different states in the queue made debugging much easier.
* **Real-world Application:** Instead of just a "Hello World," the tutorial focused on scaling and handling, which is a common pain point in production.

---

## Tech Stack
* **Runtime:** Node.js
* **Library:** [BullMQ](https://bullmq.io/)
* **Storage:** Redis in Docker
* **Language:** JavaScript

---