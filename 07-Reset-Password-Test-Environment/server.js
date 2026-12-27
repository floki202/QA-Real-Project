const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
    resave: false,
    saveUninitialized: false,
  })
);

// =========================
// QA TEST DATA
// =========================

const users = [
  {
    id: 1,
    email: 'user@test.com',
    passwordHash: bcrypt.hashSync('Old@1234', 10),
    authType: 'password',
    status: 'Active',
    sessionVersion: 1,
  },
  {
    id: 2,
    email: 'locked_user@test.com',
    passwordHash: bcrypt.hashSync('Old@1234', 10),
    authType: 'password',
    status: 'Locked',
    sessionVersion: 1,
  },
  {
    id: 3,
    email: 'socialuser@test.com',
    passwordHash: null,
    authType: 'social',
    status: 'Active',
    sessionVersion: 1,
  },
];

const resetTokens = [];
const mailbox = [];
// =========================
// API - REQUEST PASSWORD RESET
// =========================

app.post('/api/reset-password/request', (req, res) => {
    const email = String(req.body.email || '').trim().toLowerCase();
  
    const user = users.find(
      (item) =>
        item.email.toLowerCase() === email &&
        item.authType === 'password'
    );
  
    const genericMessage =
      'If an eligible account exists for this email, a password reset link has been sent.';
  
    if (user) {
      // Invalidate previous unused reset links
      for (const token of resetTokens) {
        if (token.userId === user.id && !token.used) {
          token.invalidated = true;
        }
      }
  
      const tokenValue = crypto.randomBytes(24).toString('hex');
  
      resetTokens.push({
        token: tokenValue,
        userId: user.id,
        createdAt: Date.now(),
        expiresAt: Date.now() + 15 * 60 * 1000,
        used: false,
        invalidated: false,
      });
  
      mailbox.push({
        to: user.email,
        subject: 'Reset your password',
        resetUrl: `http://localhost:${PORT}/reset-password?token=${tokenValue}`,
        createdAt: new Date().toISOString(),
      });
    }
  
    return res.status(200).json({
      message: genericMessage,
    });
  });
// =========================
// FORGOT PASSWORD
// =========================

app.get('/forgot-password', (req, res) => {
    res.send(`
      <h1>Forgot Password</h1>
  
      <form method="POST" action="/forgot-password">
        <label>Email</label>
        <input type="email" name="email" required />
        <button type="submit">Submit</button>
      </form>
  
      <p><a href="/mailbox">Open Test Mailbox</a></p>
    `);
  });
  
  app.post('/forgot-password', (req, res) => {
    const email = String(req.body.email || '').trim().toLowerCase();
  
    const user = users.find(
      (item) =>
        item.email.toLowerCase() === email &&
        item.authType === 'password'
    );
  
    // Same generic response for registered/unregistered/social-only accounts.
    const genericMessage =
      'If an eligible account exists for this email, a password reset link has been sent.';
  
    if (user) {
      // A new reset request invalidates all previous links for this user.
      for (const token of resetTokens) {
        if (token.userId === user.id && !token.used) {
          token.invalidated = true;
        }
      }
  
      const tokenValue = crypto.randomBytes(24).toString('hex');
  
      const resetToken = {
        token: tokenValue,
        userId: user.id,
        createdAt: Date.now(),
        expiresAt: Date.now() + 15 * 60 * 1000,
        used: false,
        invalidated: false,
      };
  
      resetTokens.push(resetToken);
  
      mailbox.push({
        to: user.email,
        subject: 'Reset your password',
        resetUrl: `http://localhost:${PORT}/reset-password?token=${tokenValue}`,
        createdAt: new Date().toISOString(),
      });
    }
  
    res.send(`
      <h1>Forgot Password</h1>
      <p>${genericMessage}</p>
      <p><a href="/forgot-password">Back</a></p>
      <p><a href="/mailbox">Open Test Mailbox</a></p>
    `);
  });
  
  // =========================
  // TEST MAILBOX
  // =========================
  
  app.get('/mailbox', (req, res) => {
    const messages = mailbox
      .map(
        (message) => `
          <hr>
          <p><strong>To:</strong> ${message.to}</p>
          <p><strong>Subject:</strong> ${message.subject}</p>
          <p><a href="${message.resetUrl}">Open Reset Password Link</a></p>
          <p><small>${message.createdAt}</small></p>
        `
      )
      .join('');
  
    res.send(`
      <h1>QA Test Mailbox</h1>
      ${messages || '<p>No emails received.</p>'}
      <p><a href="/forgot-password">Forgot Password</a></p>
    `);
  });// =========================
  // RESET PASSWORD PAGE
  // =========================
  
  app.get('/reset-password', (req, res) => {
    const tokenValue = String(req.query.token || '');

  
    const resetToken = resetTokens.find(
      (item) => item.token === tokenValue
    );
  
    if (!resetToken) {
      return res.send(`
        <h1>Reset Password</h1>
        <p>This reset link is invalid.</p>
        <p><a href="/forgot-password">Request a new reset link</a></p>
      `);
    }
  
    if (resetToken.invalidated) {
      return res.send(`
        <h1>Reset Password</h1>
        <p>This reset link is no longer valid.</p>
        <p><a href="/forgot-password">Request a new reset link</a></p>
      `);
    }
  
    if (resetToken.used) {
      return res.send(`
        <h1>Reset Password</h1>
        <p>This reset link has already been used.</p>
        <p><a href="/forgot-password">Request a new reset link</a></p>
      `);
    }
  
    if (Date.now() > resetToken.expiresAt) {
      return res.send(`
        <h1>Reset Password</h1>
        <p>This reset link has expired.</p>
        <p><a href="/forgot-password">Request a new reset link</a></p>
      `);
    }
  
    res.send(`
      <h1>Reset Password</h1>
  
      <form method="POST" action="/reset-password">
        <input type="hidden" name="token" value="${tokenValue}" />
  
        <label>New Password</label>
        <input type="password" name="newPassword" required />
  
        <br><br>
  
        <label>Confirm Password</label>
        <input type="password" name="confirmPassword" required />
  
        <br><br>
  
        <button type="submit">Submit</button>
      </form>
    `);
  });
  // =========================
// RESET PASSWORD SUBMIT
// =========================

app.post('/reset-password', (req, res) => {
    const tokenValue = String(req.body.token || '');
    const newPassword = String(req.body.newPassword || '');
    const confirmPassword = String(req.body.confirmPassword || '');
  
    const resetToken = resetTokens.find(
      (item) => item.token === tokenValue
    );
  
    // Validate reset token
    if (
      !resetToken ||
      resetToken.invalidated ||
      resetToken.used ||
      Date.now() > resetToken.expiresAt
    ) {
      return res.send(`
        <h1>Reset Password</h1>
        <p>The reset link is no longer valid.</p>
        <p><a href="/forgot-password">Request a new reset link</a></p>
      `);
    }
  
    const user = users.find(
      (item) => item.id === resetToken.userId
    );
  
    if (!user) {
      return res.send('<p>User account not found.</p>');
    }
  
    // New Password and Confirm Password must match
    if (newPassword !== confirmPassword) {
      return res.send(`
        <h1>Reset Password</h1>
        <p>New Password and Confirm Password must match.</p>
        <a href="${req.get('referer') || '/forgot-password'}">Back</a>
      `);
    }
  
    // Password Policy
    const validPassword =
      newPassword.length >= 8 &&
      /[A-Z]/.test(newPassword) &&
      /[a-z]/.test(newPassword) &&
      /[0-9]/.test(newPassword) &&
      /[^A-Za-z0-9]/.test(newPassword);
  
    if (!validPassword) {
      return res.send(`
        <h1>Reset Password</h1>
        <p>Password does not meet the required password policy.</p>
        <p>
          Password must contain at least 8 characters,
          including uppercase, lowercase, number,
          and special character.
        </p>
      `);
    }
  
    // New password cannot equal current password
    if (bcrypt.compareSync(newPassword, user.passwordHash)) {
      return res.send(`
        <h1>Reset Password</h1>
        <p>The new password cannot be the same as the current password.</p>
      `);
    }
  
    // Change password
    user.passwordHash = bcrypt.hashSync(newPassword, 10);
  
    // Single-use token
    resetToken.used = true;
  
    // Invalidate all previous sessions
    user.sessionVersion += 1;
  
    // Keep account status unchanged
    // Locked account remains Locked
  
    res.send(`
      <h1>Password Changed Successfully</h1>
      <p>Your password has been reset successfully.</p>
      <p><a href="/login">Go to Login</a></p>
    `);
  });
  // =========================
// API - CONFIRM PASSWORD RESET
// =========================

app.post('/api/reset-password/confirm', (req, res) => {
    const tokenValue = String(req.body.token || '');
    const newPassword = String(req.body.newPassword || '');
    const confirmPassword = String(req.body.confirmPassword || '');
  
    const resetToken = resetTokens.find(
      (item) => item.token === tokenValue
    );
  
    // Validate reset token
    if (
      !resetToken ||
      resetToken.invalidated ||
      resetToken.used ||
      Date.now() > resetToken.expiresAt
    ) {
      return res.status(400).json({
        error: 'Reset token is invalid or no longer valid.'
      });
    }
  
    const user = users.find(
      (item) => item.id === resetToken.userId
    );
  
    if (!user) {
      return res.status(404).json({
        error: 'User account not found.'
      });
    }
  
    // New Password and Confirm Password must match
    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        error: 'New Password and Confirm Password must match.'
      });
    }
  
    // Password Policy
    const validPassword =
      newPassword.length >= 8 &&
      /[A-Z]/.test(newPassword) &&
      /[a-z]/.test(newPassword) &&
      /[0-9]/.test(newPassword) &&
      /[^A-Za-z0-9]/.test(newPassword);
  
    if (!validPassword) {
      return res.status(400).json({
        error:
          'Password must contain at least 8 characters, including uppercase, lowercase, number, and special character.'
      });
    }
  
    // New password cannot equal current password
    if (bcrypt.compareSync(newPassword, user.passwordHash)) {
      return res.status(400).json({
        error: 'The new password cannot be the same as the current password.'
      });
    }
  
    // Change password
    user.passwordHash = bcrypt.hashSync(newPassword, 10);
  
    // Single-use token
    resetToken.used = true;
  
    // Invalidate all previous sessions
    user.sessionVersion += 1;
  
    // Account status remains unchanged
  
    return res.status(200).json({
      message: 'Password has been reset successfully.'
    });
  });
  // =========================
// LOGIN
// =========================

app.get('/login', (req, res) => {
    res.send(`
      <h1>Login</h1>
  
      <form method="POST" action="/login">
        <label>Email</label>
        <input type="email" name="email" required />
  
        <br><br>
  
        <label>Password</label>
        <input type="password" name="password" required />
  
        <br><br>
  
        <button type="submit">Login</button>
      </form>
  
      <p><a href="/forgot-password">Forgot Password?</a></p>
    `);
  });
  
  app.post('/login', (req, res) => {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
  
    const user = users.find(
      (item) =>
        item.email.toLowerCase() === email &&
        item.authType === 'password'
    );
  
    if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
      return res.send(`
        <h1>Login</h1>
        <p>Invalid email or password.</p>
        <p><a href="/login">Try again</a></p>
      `);
    }
  
    if (user.status === 'Locked') {
      return res.send(`
        <h1>Login</h1>
        <p>This account is locked.</p>
        <p><a href="/login">Back to Login</a></p>
      `);
    }
  
    req.session.userId = user.id;
    req.session.sessionVersion = user.sessionVersion;
  
    res.redirect('/dashboard');
  });
  
  // =========================
  // PROTECTED DASHBOARD
  // =========================
  
  app.get('/dashboard', (req, res) => {
    const user = users.find(
      (item) => item.id === req.session.userId
    );
  
    if (!user) {
      return res.redirect('/login');
    }
  
    // Detect sessions created before a password reset
    if (req.session.sessionVersion !== user.sessionVersion) {
      return req.session.destroy(() => {
        res.redirect('/login');
      });
    }
  
    res.send(`
      <h1>Dashboard</h1>
      <p>Logged in as ${user.email}</p>
      <p><a href="/logout">Logout</a></p>
    `);
  });
  
  // =========================
  // LOGOUT
  // =========================
  
  app.get('/logout', (req, res) => {
    req.session.destroy(() => {
      res.redirect('/login');
    });
  });
  // =========================
// QA TEST UTILITY - EXPIRE LATEST RESET TOKEN
// =========================

app.get('/qa/expire-latest-token', (req, res) => {
    const latestToken = resetTokens[resetTokens.length - 1];
  
    if (!latestToken) {
      return res.status(404).send('No reset token is available to expire.');
    }
  
    latestToken.expiresAt = Date.now() - 1000;
  
    res.send(`
      <h1>QA Test Utility</h1>
      <p>Latest reset token has been expired successfully.</p>
      <p><a href="/mailbox">Open Test Mailbox</a></p>
    `);
  });
app.get('/', (req, res) => {
  res.send('Reset Password QA Test Environment is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});