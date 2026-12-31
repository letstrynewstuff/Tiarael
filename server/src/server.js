// import { env } from "./config/env.js";
// import { sql } from "./config/db.js";
// import app from "./app.js";
// import { seedAdmin } from "./services/seedAdmin.js";
// import { startNotificationRetries } from "./services/notification.service.js";

// let server;

// const startServer = async () => {
//   try {
//     // 1. Verify database connection
//     await sql`SELECT 1`;
//     console.log("Database connected.");

//     // 2. Seed admin before starting the API
//     await seedAdmin();
//     console.log("Admin seeding completed.");

//     // 3. Start the Express server
//     server = app.listen(env.PORT, () => {
//       console.log(`API running on port ${env.PORT}`);
//     });
//   } catch (err) {
//     console.error("Server startup failed:", err.message);

//     // Close database connection if startup fails
//     await sql.end({ timeout: 5 }).catch(() => {});
//     process.exit(1);
//   }
// };

// // 4. Graceful shutdown
// const shutdown = async (signal) => {
//   console.log(`${signal} received. Shutting down server...`);

//   if (server) {
//     server.close(async () => {
//       await sql.end({ timeout: 5 });
//       console.log("Server and database connection closed.");
//       process.exit(0);
//     });
//   } else {
//     await sql.end({ timeout: 5 });
//     process.exit(0);
//   }
// };

// process.on("SIGTERM", () => shutdown("SIGTERM"));
// process.on("SIGINT", () => shutdown("SIGINT"));

// // Start application
// startServer();

import { env } from "./config/env.js";
import { sql } from "./config/db.js";
import app from "./app.js";
import { seedAdmin } from "./services/seedAdmin.js";
import { startNotificationRetries } from "./services/notification.service.js";

let server;

const startServer = async () => {
  try {
    // 1. Verify database connection
    await sql`SELECT 1`;
    console.log("Database connected.");

    // 2. Seed admin before starting the API
    await seedAdmin();
    console.log("Admin seeding completed.");

    // 3. Start the Express server
    server = app.listen(env.PORT, () => {
      console.log(`API running on port ${env.PORT}`);

      // 4. Start retrying any failed notifications in the background
      startNotificationRetries();
    });
  } catch (err) {
    console.error("Server startup failed:", err.message);

    // Close database connection if startup fails
    await sql.end({ timeout: 5 }).catch(() => {});
    process.exit(1);
  }
};

// 5. Graceful shutdown
const shutdown = async (signal) => {
  console.log(`${signal} received. Shutting down server...`);

  if (server) {
    server.close(async () => {
      await sql.end({ timeout: 5 });
      console.log("Server and database connection closed.");
      process.exit(0);
    });
  } else {
    await sql.end({ timeout: 5 });
    process.exit(0);
  }
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

// Start application
startServer();