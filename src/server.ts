import app from "./app.js";
import { PORT } from "./config/env.js";

app.listen(PORT ?? 3001, () => {
  console.warn(`Server is running on port http://localhost:${PORT}`);
});
