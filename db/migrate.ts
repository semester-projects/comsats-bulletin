import { ensureDbReady } from "./index";

ensureDbReady()
  .then(() => {
    console.log("Database migrations applied cleanly.");
  })
  .catch((err) => {
    console.error("Migration failed:", err);
    process.exit(1);
  });
