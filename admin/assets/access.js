import { db } from "../../firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
export async function isAdmin(user) { return !!user && (await getDoc(doc(db,"admins",user.uid))).data()?.enabled === true; }
