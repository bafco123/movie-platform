// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBWcZILh3HZZRZb7arApdL98ksWaOdyoGE",
  authDomain: "registration-943f9.firebaseapp.com",
  projectId: "registration-943f9",
  storageBucket: "registration-943f9.firebasestorage.app",
  messagingSenderId: "186870805975",
  appId: "1:186870805975:web:a701daee632fc011f64792",
  measurementId: "G-91P6HG7EB2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Firestore functions
const reviewsCollection = collection(db, "reviews");

export const addReview = async (review) => {
  const docRef = await addDoc(reviewsCollection, review);
  return docRef.id;
};

export const getAllReviews = async () => {
  const snapshot = await getDocs(reviewsCollection);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const updateReview = async (id, updatedReview) => {
  const docRef = doc(db, "reviews", id);
  await updateDoc(docRef, updatedReview);
};

export const deleteReview = async (id) => {
  const docRef = doc(db, "reviews", id);
  await deleteDoc(docRef);
};
