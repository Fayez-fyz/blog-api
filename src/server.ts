import app from "./app.js";
import { PORT } from "./config/env.js";

app.listen(PORT, () => {
  console.warn(`Server is running on port http://localhost:${PORT}`);
});
