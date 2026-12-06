// loads the variables from .env into process.env
require("dotenv").config();
const cors = require("cors");

const express = require("express");
const session = require("express-session");
// saves sessions in postgres instead of server memory
const pgSession = require("connect-pg-simple")(session);
const fs = require("fs");
const path = require("path");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yaml");

const db = require("./db");
const passport = require("./config/passport");
const authRouter = require("./routes/auth");
const productsRouter = require("./routes/products");
const usersRouter = require("./routes/users");
const requireLogin = require("./middleware/requireLogin");
const cartRouter = require("./routes/cart");
const ordersRouter = require("./routes/orders");
const checkoutRouter = require("./routes/checkout");

const app = express();

// render sits in front of the app on https, so trust it for secure cookies
app.set("trust proxy", 1);
// use the PORT from the environment if there is one, otherwise 3000
const PORT = process.env.PORT || 3000;

// lets routes read json request bodies
app.use(express.json());

// lets the react dev server on port 5173 call this api and send its cookie
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

// sessions have to be set up before passport can use them
app.use(
  session({
    // a server restart no longer logs everyone out
    store: new pgSession({ pool: db.pool, createTableIfMissing: true }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24,
      // https only on the live site, plain http is fine on localhost
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    },
  }),
);
app.use(passport.initialize());
app.use(passport.session());

// /api/register, /api/login, /api/logout
app.use("/api", authRouter);

// browsing is public, no login needed
app.use("/api/products", productsRouter);

// every /users route needs a logged in session
app.use("/api/users", requireLogin, usersRouter);

// carts belong to a user, so login is required
app.use("/api/cart", requireLogin, cartRouter);

// orders belong to a user, so login is required
app.use("/api/orders", requireLogin, ordersRouter);

// starting a payment needs a logged in user with a cart
app.use("/api/checkout", requireLogin, checkoutRouter);

// turns openapi.yaml into a live docs page at /api-docs
const openapiDoc = YAML.parse(
  fs.readFileSync(path.join(__dirname, "openapi.yaml"), "utf8"),
);
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(openapiDoc, {
    // send the session cookie along when testing protected routes from the page
    swaggerOptions: { withCredentials: true },
  }),
);

// quick check that the server is up, only while developing since the live site serves react at /
if (process.env.NODE_ENV !== "production") {
  app.get("/", (req, res) => {
    res.send("E-commerce API is running");
  });
}

// confirms the app can talk to postgres
app.get("/health", async (req, res) => {
  const { rows } = await db.query("SELECT COUNT(*) FROM products");
  res.json({ status: "ok", products: Number(rows[0].count) });
});

// on the live site, express also serves the built react app from client/dist
if (process.env.NODE_ENV === "production") {
  const clientDist = path.join(__dirname, "../client/dist");
  app.use(express.static(clientDist));

  // react router pages like /cart don't exist as files, so send index.html and let react pick the page
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) return next();
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

// any error a route throws ends up here instead of crashing the server
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
