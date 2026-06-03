import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';

const storageKey = 'expenses-local-storage';
const db = Platform.OS === 'web' ? null : SQLite.openDatabase('expenses.db');

const readWebExpenses = () => {
  try {
    const raw = globalThis?.localStorage?.getItem(storageKey);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
};

const writeWebExpenses = (expenses) => {
  if (!globalThis?.localStorage) {
    return;
  }

  globalThis.localStorage.setItem(storageKey, JSON.stringify(expenses));
};

export const initDb = () => {
  if (Platform.OS === 'web') {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          'CREATE TABLE IF NOT EXISTS expenses (id INTEGER PRIMARY KEY NOT NULL, descricao TEXT NOT NULL, categoria TEXT NOT NULL, valor REAL NOT NULL, data TEXT NOT NULL);'
        );
      },
      (error) => reject(error),
      () => resolve()
    );
  });
};

export const fetchExpenses = () => {
  if (Platform.OS === 'web') {
    return Promise.resolve(readWebExpenses());
  }

  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'SELECT * FROM expenses ORDER BY id DESC;',
        [],
        (_, result) => resolve(result.rows._array || []),
        (_, error) => {
          reject(error);
          return true;
        }
      );
    });
  });
};

export const insertExpense = (descricao, categoria, valor, data) => {
  if (Platform.OS === 'web') {
    const current = readWebExpenses();
    const nextId = current.length ? Math.max(...current.map((item) => item.id)) + 1 : 1;
    const entry = { id: nextId, descricao, categoria, valor, data };
    writeWebExpenses([entry, ...current]);
    return Promise.resolve(nextId);
  }

  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'INSERT INTO expenses (descricao, categoria, valor, data) VALUES (?, ?, ?, ?);',
        [descricao, categoria, valor, data],
        (_, result) => resolve(result.insertId),
        (_, error) => {
          reject(error);
          return true;
        }
      );
    });
  });
};
