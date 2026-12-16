
import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "../firebase";

// Define the information stored for each transaction
export type TransactionData = {
  type: "Expense" | "Income";
  description: string;
  merchant: string;
  amount: number;
  category: string;
  date: string;
};

// Save a new transaction for a particular user
export const addTransaction = async (
  uid: string,
  transaction: TransactionData
) => {
  await addDoc(
    collection(db, "users", uid, "transactions"),
    {
      ...transaction,
      createdAt: serverTimestamp(),
    }
  );
};

// Get all transactions belonging to a particular user
export const getTransactions = async (uid: string) => {
  const transactionsQuery = query(
    collection(db, "users", uid, "transactions"),
    orderBy("date", "desc")
  );

  const snapshot = await getDocs(transactionsQuery);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as (TransactionData & { id: string })[];
};

// Delete a transaction from Firestore
export const deleteTransaction = async (
  uid: string,
  transactionId: string
) => {
  await deleteDoc(
    doc(db, "users", uid, "transactions", transactionId)
  );
};


// Listen for changes in a user's transactions in real time
export const listenToTransactions = (
  uid: string,
  callback: (transactions: (TransactionData & { id: string })[]) => void
) => {
  const transactionsQuery = query(
    collection(db, "users", uid, "transactions"),
    orderBy("date", "desc")
  );

  return onSnapshot(transactionsQuery, (snapshot) => {
    const transactions = snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    })) as (TransactionData & { id: string })[];

    callback(transactions);
  });
};
