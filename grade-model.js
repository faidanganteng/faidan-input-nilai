// grade-model.js

// Import konfigurasi Firebase
import { db } from "./firebase-config.js";

// Import fungsi Firestore dari SDK versi modular
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// Referensi ke koleksi "mahasiswa" di Firestore
const mahasiswaRef = collection(db, "mahasiswa");

// 🔹 Ambil semua data mahasiswa
export async function getAllData() {
  const snapshot = await getDocs(mahasiswaRef);
  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data()
  }));
}

// 🔹 Tambahkan data baru ke Firestore
export async function addData(mahasiswa) {
  try {
    await addDoc(mahasiswaRef, mahasiswa);
    console.log("✅ Data berhasil ditambahkan");
  } catch (error) {
    console.error("❌ Gagal menambah data:", error);
  }
}

// 🔹 Hapus data berdasarkan ID dokumen
export async function deleteData(id) {
  try {
    const docRef = doc(db, "mahasiswa", id);
    await deleteDoc(docRef);
    console.log("🗑️ Data berhasil dihapus");
  } catch (error) {
    console.error("❌ Gagal menghapus data:", error);
  }
}

// 🔹 Perbarui data mahasiswa
export async function updateData(id, dataBaru) {
  try {
    const docRef = doc(db, "mahasiswa", id);
    await updateDoc(docRef, dataBaru);
    console.log("🔄 Data berhasil diperbarui");
  } catch (error) {
    console.error("❌ Gagal memperbarui data:", error);
  }
}
