
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
  import { getAuth ,onAuthStateChanged ,signInAnonymously } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
  import { getFirestore , doc ,setDoc ,getDoc , addDoc , collection} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyBBAfSaBhdynm4Vp8CQl26ogkbzCnXx0SA",
    authDomain: "firestore-6fe2f.firebaseapp.com",
    projectId: "firestore-6fe2f",
    storageBucket: "firestore-6fe2f.firebasestorage.app",
    messagingSenderId: "590673272326",
    appId: "1:590673272326:web:e82af1fe71baa959a2ad87",
    measurementId: "G-QFXDJL7MYR"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth(app) ;
  const db = getFirestore() ;

  let uId = null ; //will store user ID  must be let
  let cart = {} ;  // all cart items

  //PRODUCTS
   let products = [
    {id:'p1', name :'Chicken Biryani', price : 350 , image :'https://www.pinterest.com/pin/45669383716472876/'} ,
    {id:'p2', name :'Chicken Biryani', price : 550 , image :'https://www.pinterest.com/pin/11470174046522296/'} ,
    {id:'p3', name :'Chicken Biryani', price : 450 , image :'https://www.pinterest.com/pin/587297607705407090/'} ,
    {id:'p4', name :'Chicken Biryani', price : 1250 , image :'https://www.pinterest.com/pin/1037516832888254644/'} ,
    {id:'p5', name :'Chicken Biryani', price : 500 , image :'https://www.pinterest.com/pin/483855553739166489/'} ,
    {id:'p6', name :'Chicken Biryani', price : 600 , image :'https://www.pinterest.com/pin/351912465708492/'} ,
    {id:'p7', name :'Chicken Biryani', price : 300 , image :'https://www.pinterest.com/pin/351912464009635/'} ,
    {id:'p8', name :'Chicken Biryani', price : 600 , image :'https://www.pinterest.com/pin/1618549863605360/'} ,
    {id:'p9', name :'Chicken Biryani', price : 1000 , image :'https://www.pinterest.com/pin/8022105582493514/'} ,
    {id:'p10', name :'Chicken Biryani', price : 500 , image :'https://www.pinterest.com/pin/140806233995109/'}

   ]

   // 
   const item = document.getElementById('products') ;
   const cartPanel = document.getElementById ('cartPanel') ;
   const  cartItems = document.getElementById ('cartItems') ;
   const  cartCount  = document.getElementById ('cartCount') ;
   const subtotal = document.getElementById ('subtotal');
   const openCart = document.getElementById ('openCart');
    const closeCar =document.getElementById ('closeCart');
    const buyNow =document.getElementById ('buyNow');
    const  invoiceModal = document.getElementById ('invoiceModal');
    const  invoiceBody = document.getElementById ('invoiceBody');
    const  closeInvoice = document.getElementById ('closeInvoice');