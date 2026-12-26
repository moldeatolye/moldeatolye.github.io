import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'
import {getFirestore,collection,query,orderBy,doc,setDoc,serverTimestamp,onSnapshot} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'
const firebaseConfig = {
      apiKey: "AIzaSyBCyZpSsTM0pj8xTQD7yw8q-4kDoYZtQUU",
      authDomain: "molde-atolye.firebaseapp.com",
      projectId: "molde-atolye",
      storageBucket: "molde-atolye.firebasestorage.app",
      messagingSenderId: "582618038302",
      appId: "1:582618038302:web:9b4f7a0343437d7c422e0f"
    };
const db=getFirestore(initializeApp(firebaseConfig))
window.loadSchoolPhotos=()=>onSnapshot(query(collection(db,'molde_gallery'),orderBy('timestamp','desc')),snapshot=>{
 const detail=snapshot.docs.map(doc=>doc.data()).filter(d=>typeof d.img==='string'&&/^(https:|data:image\/(jpeg|png|webp);base64,)/i.test(d.img)).map(d=>({img:d.img,schoolName:String(d.schoolName||'Molde Atölye'),caption:String(d.caption||'')}))
 window.dispatchEvent(new CustomEvent('molde-gallery',{detail}))
},()=>{})

window.saveSchoolRequest=async data=>{
 const record={...data,status:'pending',created:serverTimestamp()}
 await setDoc(doc(db,'molde_requests',data.id),record)
 return data.id.slice(0,8).toUpperCase()
}
