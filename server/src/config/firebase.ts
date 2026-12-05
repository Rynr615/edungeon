// server/src/config/firebase.ts
import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";
import path from "path";
import dotenv from "dotenv";

// Muat .env lokal; pada Vercel, rahasia diberikan sebagai environment variable.
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || "serviceAccountKey.json";
const resolvedPath = path.resolve(__dirname, "../../", serviceAccountPath);

if (!getApps().length) {
  try {
    const credential = serviceAccountJson
      ? cert(JSON.parse(serviceAccountJson))
      : cert(resolvedPath);

    initializeApp({ credential });
    console.log("[FIREBASE] Admin SDK berhasil diinisialisasi");
  } catch (error) {
    console.error("[FIREBASE] Gagal menginisialisasi Admin SDK:", error);
  }
}

export const db = getFirestore();
export const auth = getAuth();
