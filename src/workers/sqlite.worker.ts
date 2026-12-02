/// <reference lib="webworker" />
import sqlite3InitModule from '@sqlite.org/sqlite-wasm';
import type { DbSnapshot, WorkerRequest, WorkerResponse } from '../types/fintech';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let db: any = null;
let storageEngine = 'Initializing...';
let usesOpfs = false;

async function initDatabase() {
  if (db) return { storageEngine, usesOpfs };

  const sqlite3 = await sqlite3InitModule();

  try {
    if ('opfs' in sqlite3 && sqlite3.oo1?.OpfsDb) {
      db = new sqlite3.oo1.OpfsDb('/finflow_v1.sqlite3');
      storageEngine = 'SQLite WASM + OPFS';
      usesOpfs = true;
    } else {
      db = new sqlite3.oo1.DB('/finflow_v1.sqlite3', 'ct');
      storageEngine = 'SQLite WASM + Local Mirror';
      usesOpfs = false;
    }
  } catch {
    db = new sqlite3.oo1.DB('/finflow_v1.sqlite3', 'ct');
    storageEngine = 'SQLite WASM + Local Mirror';
    usesOpfs = false;
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      kyc_verified INTEGER DEFAULT 0,
      balance REAL DEFAULT 3840.50,
      referral_code TEXT DEFAULT 'ALEX-8821',
      cashback_points REAL DEFAULT 64.20
    );

    CREATE TABLE IF NOT EXISTS funding_sources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      label TEXT NOT NULL,
      last4 TEXT NOT NULL,
      is_primary INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      recipient TEXT NOT NULL,
      category TEXT NOT NULL,
      amount REAL NOT NULL,
      created_at TEXT NOT NULL,
      sync_status TEXT DEFAULT 'synced'
    );

    CREATE TABLE IF NOT EXISTS cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      last4 TEXT NOT NULL,
      expiry TEXT NOT NULL,
      frozen INTEGER DEFAULT 0,
      color TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS budgets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      limit_amount REAL NOT NULL,
      spent_amount REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      target_amount REAL NOT NULL,
      saved_amount REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      read INTEGER DEFAULT 0,
      created_at TEXT NOT NULL
    );
  `);

  seedInitialData();
  return { storageEngine, usesOpfs };
}

function seedInitialData() {
  const existing = db.exec({
    sql: 'SELECT COUNT(*) AS cnt FROM users',
    rowMode: 'object',
    returnValue: 'resultRows',
  });

  if (existing[0].cnt > 0) return;

  db.transaction(() => {
    db.exec({
      sql: `INSERT INTO users (id, name, email, phone, kyc_verified, balance, referral_code, cashback_points)
            VALUES (1, 'Alex Morgan', 'alex@finflow.app', '+1 (415) 890-4412', 0, 3840.50, 'ALEX-8821', 64.20)`,
    });

    db.exec(`
      INSERT INTO funding_sources (type, label, last4, is_primary) VALUES
        ('bank_account', 'Chase Premier Checking', '4821', 1),
        ('debit_card', 'Visa Platinum Debit', '9014', 0);

      INSERT INTO cards (name, last4, expiry, frozen, color) VALUES
        ('FinFlow Virtual', '7742', '09/29', 0, '#0f172a'),
        ('Travel Metal Debit', '3319', '11/28', 0, '#065f46');

      INSERT INTO transactions (type, title, recipient, category, amount, created_at, sync_status) VALUES
        ('deposit', 'Payroll Direct Deposit', 'Acme Systems Inc.', 'Income', 2600.00, '2026-11-24 09:00', 'synced'),
        ('transfer', 'Artisan Coffee & Lunch', 'Maya Lin', 'Food', -28.50, '2026-11-24 13:15', 'synced'),
        ('bill', 'Fiber Gigabit Internet', 'Sonic Fiber', 'Utilities', -65.00, '2026-11-23 18:40', 'synced'),
        ('transfer', 'Airport Ride Split', 'Liam Carter', 'Transport', -32.25, '2026-11-22 21:10', 'synced'),
        ('bill', 'Cloud Workspace Suite', 'Apple One', 'Subscriptions', -19.99, '2026-11-21 08:00', 'synced'),
        ('deposit', 'Cashback Payout', 'FinFlow Rewards', 'Cashback', 14.20, '2026-11-20 12:00', 'synced');

      INSERT INTO budgets (category, limit_amount, spent_amount) VALUES
        ('Food', 450, 198.50),
        ('Transport', 220, 108.25),
        ('Utilities', 250, 145.00),
        ('Subscriptions', 120, 49.99);

      INSERT INTO goals (title, target_amount, saved_amount) VALUES
        ('Emergency Reserve', 5000, 2850),
        ('Kyoto Autumn 2027', 3000, 1120);

      INSERT INTO notifications (title, body, read, created_at) VALUES
        ('Cashback Credited', 'You earned $14.20 cashback from partner offers.', 0, '2h ago'),
        ('Budget Pace Update', 'Food spending is at 44% of your monthly limit.', 0, '1d ago'),
        ('Offline Ledger Ready', 'SQLite Web Worker initialized for offline queueing.', 1, '2d ago');
    `);
  });
}

function queryAll(sql: string, bind: unknown[] = []) {
  return db.exec({
    sql,
    bind,
    rowMode: 'object',
    returnValue: 'resultRows',
  });
}

function buildSnapshot(): DbSnapshot {
  return {
    users: queryAll('SELECT * FROM users ORDER BY id ASC'),
    funding_sources: queryAll('SELECT * FROM funding_sources ORDER BY id ASC'),
    transactions: queryAll('SELECT * FROM transactions ORDER BY id ASC'),
    cards: queryAll('SELECT * FROM cards ORDER BY id ASC'),
    budgets: queryAll('SELECT * FROM budgets ORDER BY id ASC'),
    goals: queryAll('SELECT * FROM goals ORDER BY id ASC'),
    notifications: queryAll('SELECT * FROM notifications ORDER BY id ASC'),
  };
}

function getBootstrapData() {
  const user = queryAll('SELECT * FROM users WHERE id = 1')[0];
  const fundingSources = queryAll('SELECT * FROM funding_sources ORDER BY is_primary DESC, id DESC');
  const transactions = queryAll('SELECT * FROM transactions ORDER BY id DESC');
  const cards = queryAll('SELECT * FROM cards ORDER BY id ASC');
  const budgets = queryAll('SELECT * FROM budgets ORDER BY id ASC');
  const goals = queryAll('SELECT * FROM goals ORDER BY id ASC');
  const notifications = queryAll('SELECT * FROM notifications ORDER BY id DESC');
  const insights = queryAll(`
    SELECT category, ABS(SUM(amount)) AS total
    FROM transactions
    WHERE amount < 0
    GROUP BY category
    ORDER BY total DESC
  `);

  return {
    storageEngine,
    usesOpfs,
    user,
    fundingSources,
    transactions,
    cards,
    budgets,
    goals,
    notifications,
    insights,
    snapshot: buildSnapshot(),
  };
}

function hydrateFromSnapshot(snapshot: DbSnapshot) {
  if (!snapshot?.users?.length) return;
  db.transaction(() => {
    db.exec(`
      DELETE FROM users;
      DELETE FROM funding_sources;
      DELETE FROM transactions;
      DELETE FROM cards;
      DELETE FROM budgets;
      DELETE FROM goals;
      DELETE FROM notifications;
    `);

    for (const u of snapshot.users) {
      db.exec({
        sql: `INSERT INTO users (id, name, email, phone, kyc_verified, balance, referral_code, cashback_points)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        bind: [u.id, u.name, u.email, u.phone, u.kyc_verified, u.balance, u.referral_code, u.cashback_points],
      });
    }
    for (const fs of snapshot.funding_sources || []) {
      db.exec({
        sql: `INSERT INTO funding_sources (id, type, label, last4, is_primary) VALUES (?, ?, ?, ?, ?)`,
        bind: [fs.id, fs.type, fs.label, fs.last4, fs.is_primary],
      });
    }
    for (const tx of snapshot.transactions || []) {
      db.exec({
        sql: `INSERT INTO transactions (id, type, title, recipient, category, amount, created_at, sync_status)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        bind: [tx.id, tx.type, tx.title, tx.recipient, tx.category, tx.amount, tx.created_at, tx.sync_status],
      });
    }
    for (const c of snapshot.cards || []) {
      db.exec({
        sql: `INSERT INTO cards (id, name, last4, expiry, frozen, color) VALUES (?, ?, ?, ?, ?, ?)`,
        bind: [c.id, c.name, c.last4, c.expiry, c.frozen, c.color],
      });
    }
    for (const b of snapshot.budgets || []) {
      db.exec({
        sql: `INSERT INTO budgets (id, category, limit_amount, spent_amount) VALUES (?, ?, ?, ?)`,
        bind: [b.id, b.category, b.limit_amount, b.spent_amount],
      });
    }
    for (const g of snapshot.goals || []) {
      db.exec({
        sql: `INSERT INTO goals (id, title, target_amount, saved_amount) VALUES (?, ?, ?, ?)`,
        bind: [g.id, g.title, g.target_amount, g.saved_amount],
      });
    }
    for (const n of snapshot.notifications || []) {
      db.exec({
        sql: `INSERT INTO notifications (id, title, body, read, created_at) VALUES (?, ?, ?, ?, ?)`,
        bind: [n.id, n.title, n.body, n.read, n.created_at],
      });
    }
  });
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { id, action, payload = {} } = event.data;

  const reply = (ok: boolean, data?: unknown, error?: string) => {
    const res: WorkerResponse = { id, ok, data, error };
    self.postMessage(res);
  };

  try {
    await initDatabase();

    switch (action) {
      case 'init':
        return reply(true, { storageEngine, usesOpfs });

      case 'getBootstrapData':
        return reply(true, getBootstrapData());

      case 'hydrateSnapshot': {
        if (!usesOpfs && payload.snapshot) {
          hydrateFromSnapshot(payload.snapshot as DbSnapshot);
        }
        return reply(true, getBootstrapData());
      }

      case 'registerUser': {
        const { name, email, phone } = payload as { name: string; email: string; phone: string };
        db.exec({
          sql: 'UPDATE users SET name = ?, email = ?, phone = ?, kyc_verified = 1 WHERE id = 1',
          bind: [name.trim(), email.trim(), phone.trim()],
        });
        db.exec({
          sql: `INSERT INTO notifications (title, body, read, created_at)
                VALUES ('Welcome to FinFlow', 'Your account is active and ready for transfers.', 0, 'Just now')`,
        });
        return reply(true, getBootstrapData());
      }

      case 'loginUser': {
        const { email } = payload as { email: string };
        if (email) {
          db.exec({ sql: 'UPDATE users SET email = ? WHERE id = 1', bind: [email.trim()] });
        }
        return reply(true, getBootstrapData());
      }

      case 'verifyKyc': {
        db.exec({ sql: 'UPDATE users SET kyc_verified = 1 WHERE id = 1' });
        db.exec({
          sql: `INSERT INTO notifications (title, body, read, created_at)
                VALUES ('Identity Verified', 'Your KYC verification passed. Transfers are unlocked.', 0, 'Just now')`,
        });
        return reply(true, getBootstrapData());
      }

      case 'addFundingSource': {
        const { type, label, last4 } = payload as { type: string; label: string; last4: string };
        db.exec({
          sql: 'INSERT INTO funding_sources (type, label, last4, is_primary) VALUES (?, ?, ?, 0)',
          bind: [type, label.trim(), last4.trim()],
        });
        return reply(true, getBootstrapData());
      }

      case 'sendMoney': {
        const { recipient, amount, note, category, offline } = payload as {
          recipient: string;
          amount: number;
          note: string;
          category: string;
          offline: boolean;
        };

        if (!Number.isFinite(amount) || amount <= 0) {
          throw new Error('Enter a valid positive amount.');
        }

        db.transaction(() => {
          const user = queryAll('SELECT balance FROM users WHERE id = 1')[0];
          if (user.balance < amount) {
            throw new Error('Insufficient wallet balance.');
          }
          const syncStatus = offline ? 'queued_offline' : 'synced';
          const now = new Date().toISOString().slice(0, 16).replace('T', ' ');

          db.exec({
            sql: 'UPDATE users SET balance = ROUND(balance - ?, 2), cashback_points = ROUND(cashback_points + ?, 2) WHERE id = 1',
            bind: [amount, amount * 0.01],
          });

          db.exec({
            sql: `INSERT INTO transactions (type, title, recipient, category, amount, created_at, sync_status)
                  VALUES ('transfer', ?, ?, ?, ?, ?, ?)`,
            bind: [
              note.trim() || `Transfer to ${recipient}`,
              recipient.trim(),
              category || 'Transfers',
              -Math.abs(amount),
              now,
              syncStatus,
            ],
          });

          db.exec({
            sql: `UPDATE budgets SET spent_amount = ROUND(spent_amount + ?, 2) WHERE category = ?`,
            bind: [amount, category],
          });

          db.exec({
            sql: `INSERT INTO notifications (title, body, read, created_at)
                  VALUES (?, ?, 0, 'Just now')`,
            bind: [
              offline ? 'Transfer Queued Offline' : 'Money Sent',
              `$${amount.toFixed(2)} to ${recipient} (${offline ? 'Waiting for network' : 'Completed'}).`,
            ],
          });
        });

        return reply(true, getBootstrapData());
      }

      case 'syncOfflineQueue': {
        const pending = queryAll(`SELECT COUNT(*) AS cnt FROM transactions WHERE sync_status = 'queued_offline'`);
        const count = pending[0]?.cnt ?? 0;
        if (count > 0) {
          db.exec(`UPDATE transactions SET sync_status = 'synced' WHERE sync_status = 'queued_offline'`);
          db.exec({
            sql: `INSERT INTO notifications (title, body, read, created_at)
                  VALUES ('Offline Queue Synced', ?, 0, 'Just now')`,
            bind: [`${count} queued transaction(s) synced cleanly.`],
          });
        }
        return reply(true, { syncedCount: count, state: getBootstrapData() });
      }

      case 'toggleCardFreeze': {
        const { cardId } = payload as { cardId: number };
        db.exec({
          sql: 'UPDATE cards SET frozen = CASE WHEN frozen = 1 THEN 0 ELSE 1 END WHERE id = ?',
          bind: [cardId],
        });
        return reply(true, getBootstrapData());
      }

      case 'addGoalContribution': {
        const { goalId, amount } = payload as { goalId: number; amount: number };
        db.transaction(() => {
          const user = queryAll('SELECT balance FROM users WHERE id = 1')[0];
          if (user.balance < amount) throw new Error('Insufficient balance.');
          const goalRows = queryAll('SELECT title FROM goals WHERE id = ?', [goalId]);
          const goalTitle = goalRows[0]?.title || 'Savings Vault';
          db.exec({ sql: 'UPDATE users SET balance = ROUND(balance - ?, 2) WHERE id = 1', bind: [amount] });
          db.exec({ sql: 'UPDATE goals SET saved_amount = ROUND(saved_amount + ?, 2) WHERE id = ?', bind: [amount, goalId] });
          const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
          db.exec({
            sql: `INSERT INTO transactions (type, title, recipient, category, amount, created_at, sync_status)
                  VALUES ('transfer', ?, 'Savings Vault', 'Savings', ?, ?, 'synced')`,
            bind: [`Goal Deposit · ${goalTitle}`, -amount, now],
          });
        });
        return reply(true, getBootstrapData());
      }

      case 'updateProfile': {
        const { name, email, phone } = payload as { name: string; email: string; phone: string };
        db.exec({
          sql: 'UPDATE users SET name = ?, email = ?, phone = ? WHERE id = 1',
          bind: [name.trim(), email.trim(), phone.trim()],
        });
        return reply(true, getBootstrapData());
      }

      case 'markNotificationRead': {
        const { notificationId } = payload as { notificationId: number };
        db.exec({ sql: 'UPDATE notifications SET read = 1 WHERE id = ?', bind: [notificationId] });
        return reply(true, getBootstrapData());
      }

      case 'markAllNotificationsRead': {
        db.exec('UPDATE notifications SET read = 1');
        return reply(true, getBootstrapData());
      }

      case 'resetDb': {
        db.exec(`
          DELETE FROM users;
          DELETE FROM funding_sources;
          DELETE FROM transactions;
          DELETE FROM cards;
          DELETE FROM budgets;
          DELETE FROM goals;
          DELETE FROM notifications;
        `);
        seedInitialData();
        return reply(true, getBootstrapData());
      }

      default:
        return reply(false, undefined, `Unknown worker action: ${action}`);
    }
  } catch (err) {
    return reply(false, undefined, err instanceof Error ? err.message : String(err));
  }
};
