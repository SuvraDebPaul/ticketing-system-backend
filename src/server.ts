import app from "./app";
import config from "./config/env";

app.listen(config.port, () => {
  console.log(`Server is Running on Port ${config.port}`);
});
