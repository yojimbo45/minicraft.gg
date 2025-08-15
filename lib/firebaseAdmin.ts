// lib/firebaseAdmin.ts
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getAuth, Auth } from 'firebase-admin/auth';
import { getStorage, Storage } from 'firebase-admin/storage';
import { getFirestore, Firestore } from 'firebase-admin/firestore'; // Import Firestore
import * as path from 'path';
import * as fs from 'fs';

let auth: Auth;
let storage: Storage;
let db: Firestore; // Declare Firestore

if (!getApps().length) {
  // Resolving the absolute path to firebase-adminsdk.json
  const serviceAccountPath = path.resolve(
    process.cwd(),
    'firebase-adminsdk.json'
  );

  // Check if the file exists to avoid runtime errors
  if (!fs.existsSync(serviceAccountPath)) {
    throw new Error(`Service account file not found at ${serviceAccountPath}`);
  }

  const serviceAccount = JSON.parse(
    fs.readFileSync(serviceAccountPath, 'utf8')
  );

  const app = initializeApp({
    credential: cert(serviceAccount),
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
  });

  auth = getAuth(app);
  storage = getStorage(app);
  db = getFirestore(app); // Initialize Firestore
} else {
  auth = getAuth();
  storage = getStorage();
  db = getFirestore(); // Get Firestore if the app is already initialized
}

const bucket = storage.bucket();

export { auth, bucket, db }; // Export Firestore as well
