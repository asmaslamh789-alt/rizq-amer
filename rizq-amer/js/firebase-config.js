/**
 * RIZQ AMER (رزق عامر) — Firebase Integration Module
 * Firebase SDK v13.4.0 (App + Analytics + Firestore)
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics, isSupported, logEvent } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBprFQQdmaCmmZeB5QKp3EyVFdTaTFPJZ4",
  authDomain: "rizq-amer.firebaseapp.com",
  projectId: "rizq-amer",
  storageBucket: "rizq-amer.firebasestorage.app",
  messagingSenderId: "215508056812",
  appId: "1:215508056812:web:718636b2aeb4bed3bac3c9",
  measurementId: "G-ZB8KFSMP00"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Analytics safely (handles unsupported browsers / offline environments)
let analytics = null;
isSupported()
  .then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  })
  .catch(() => {});

// Initialize Firestore
let db = null;
try {
  db = getFirestore(app);
} catch (err) {
  console.warn("Firestore initialization skipped:", err);
}

/**
 * Log custom analytics event safely
 */
function trackEvent(eventName, params = {}) {
  try {
    if (analytics) {
      logEvent(analytics, eventName, params);
    }
  } catch (err) {
    // Non-blocking
  }
}

/**
 * Save branch reservation / inquiry to Firestore 'bookings' collection
 */
async function saveBooking(bookingData) {
  if (!db) return { ok: false, reason: "no-db" };
  try {
    const docRef = await addDoc(collection(db, "bookings"), {
      name: bookingData.name || "",
      phone: bookingData.phone || "",
      size: bookingData.size || "L",
      color: bookingData.color || "",
      branch: "كفر الشيخ - أبراج الصيانة",
      status: "new",
      createdAt: serverTimestamp()
    });
    return { ok: true, id: docRef.id };
  } catch (err) {
    console.warn("Firebase booking save skipped:", err.message);
    return { ok: false, reason: err.message };
  }
}

/**
 * Save WhatsApp / cart order intent to Firestore 'orders' collection
 */
async function saveOrderIntent(orderData) {
  if (!db) return { ok: false, reason: "no-db" };
  try {
    const docRef = await addDoc(collection(db, "orders"), {
      items: orderData.items || [],
      totalPrice: Number(orderData.totalPrice || 0),
      totalCount: Number(orderData.totalCount || 0),
      source: orderData.source || "whatsapp_cart",
      status: "pending_whatsapp",
      createdAt: serverTimestamp()
    });
    return { ok: true, id: docRef.id };
  } catch (err) {
    console.warn("Firebase order save skipped:", err.message);
    return { ok: false, reason: err.message };
  }
}

// Expose global helper for js/main.js
window.RizqFirebase = {
  app,
  db,
  trackEvent,
  saveBooking,
  saveOrderIntent
};
