import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phone?: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  if (!db) return null;
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  const d = snap.data();
  return {
    uid,
    email: d.email as string,
    displayName: (d.displayName as string) ?? "",
    phone: d.phone as string | undefined,
    createdAt: d.createdAt?.toDate?.() ?? null,
    updatedAt: d.updatedAt?.toDate?.() ?? null,
  };
}

export async function saveUserProfile(
  uid: string,
  data: { email: string; displayName: string; phone?: string }
): Promise<void> {
  if (!db) throw new Error("Firebase nuk është konfiguruar");
  const ref = doc(db, "users", uid);
  const existing = await getDoc(ref);
  await setDoc(
    ref,
    {
      email: data.email,
      displayName: data.displayName.trim(),
      phone: data.phone?.trim() || null,
      updatedAt: serverTimestamp(),
      ...(existing.exists() ? {} : { createdAt: serverTimestamp() }),
    },
    { merge: true }
  );
}
