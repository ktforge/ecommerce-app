const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const GitHubStrategy = require("passport-github2").Strategy;
const bcrypt = require("bcryptjs");
const db = require("../db");

// runs on POST /login: find the user, then check the password against the hash
passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const { rows } = await db.query(
        "SELECT * FROM users WHERE username = $1",
        [username],
      );
      const user = rows[0];
      // github accounts have no password, so they can't use this form
      if (!user || !user.password_hash) return done(null, false);

      const match = await bcrypt.compare(password, user.password_hash);
      if (!match) return done(null, false);

      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }),
);

// runs after github sends the user back: find their account or make one
passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: process.env.GITHUB_CALLBACK_URL,
      scope: ["user:email"],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // been here before? log them into the same account
        const existing = await db.query(
          "SELECT * FROM users WHERE github_id = $1",
          [profile.id],
        );
        if (existing.rows.length > 0) return done(null, existing.rows[0]);

        // a github name can clash with one made on the register page
        const taken = await db.query(
          "SELECT id FROM users WHERE username = $1",
          [profile.username],
        );
        const username =
          taken.rows.length > 0
            ? `${profile.username}-${profile.id}`
            : profile.username;

        // private emails come back empty, and an email already used here stays with that account
        let email = profile.emails?.[0]?.value || null;
        if (email) {
          const used = await db.query("SELECT id FROM users WHERE email = $1", [
            email,
          ]);
          if (used.rows.length > 0) email = null;
        }

        const { rows } = await db.query(
          `INSERT INTO users (username, email, github_id)
           VALUES ($1, $2, $3)
           RETURNING *`,
          [username, email, profile.id],
        );
        done(null, rows[0]);
      } catch (err) {
        done(err);
      }
    },
  ),
);

// only the user id gets stored in the session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// on later requests, turn that id back into a user, without the hash
passport.deserializeUser(async (id, done) => {
  try {
    const { rows } = await db.query(
      "SELECT id, username, email, first_name, last_name, created_at FROM users WHERE id = $1",
      [id],
    );
    done(null, rows[0] || false);
  } catch (err) {
    done(err);
  }
});

module.exports = passport;
