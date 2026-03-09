// Back to top
document.getElementById("topBtn").onclick = ()=>{window.scrollTo({top:0,behavior:"smooth"});};

// Chat
const chatInput=document.getElementById("chatInput");
const chatBody=document.getElementById("chatBody");
if(chatInput){
chatInput.addEventListener("keypress",e=>{
if(e.key==="Enter"){
chatBody.innerHTML+="<p><b>You:</b> "+chatInput.value+"</p>";
chatBody.innerHTML+="<p><b>Bot:</b> Thanks! I will contact you soon.</p>";
chatInput.value="";chatBody.scrollTop=chatBody.scrollHeight;
}})}

// Pay + Submit Order
function payAndSubmit(){
const form=document.querySelector(".order-form");
const name=form.querySelector("input[placeholder='Your Name']").value;
const email=form.querySelector("input[placeholder='Email']").value;
const business=form.querySelector("input[placeholder='Business Name']").value;
const type=form.querySelector("select").value;
const desc=form.querySelector("textarea").value;
const fileInput=document.getElementById("projectFile");
const file=fileInput.files[0]?fileInput.files[0].name:"No file";

let handler=PaystackPop.setup({
key:'YOUR_PUBLIC_KEY',
email:email,
amount:5000*100,
currency:"NGN",
callback:function(response){
alert("Payment successful! Reference: "+response.reference);
// Save to localStorage
let orders=JSON.parse(localStorage.getItem("orders"))||[];
orders.push({name,email,business,type,desc,file});
localStorage.setItem("orders",JSON.stringify(orders));
// Send email via EmailJS
emailjs.send("YOUR_SERVICE_ID","YOUR_TEMPLATE_ID",{
from_name:name,from_email:email,business_name:business,website_type:type,message:desc,file_name:file
}).then(()=>{alert("Order details sent to your email!");});
form.reset();
},
onClose:function(){alert("Payment cancelled.");}
}); handler.openIframe();
}

// Dashboard
const ordersContainer=document.getElementById("ordersContainer");
if(ordersContainer){
let orders=JSON.parse(localStorage.getItem("orders"))||[];
ordersContainer.innerHTML="";
orders.forEach(order=>{
ordersContainer.innerHTML+=`
<div class="order-card">
<h3>${order.business}</h3>
<p><b>Name:</b> ${order.name}</p>
<p><b>Email:</b> ${order.email}</p>
<p><b>Website Type:</b> ${order.type}</p>
<p><b>Description:</b> ${order.desc}</p>
<p><b>File Uploaded:</b> ${order.file}</p>
</div>`});}