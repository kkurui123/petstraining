const BUSINESS_WHATSAPP = "254105097803"; // Replace with your WhatsApp number, country code included, no + or spaces

function openBooking(type){
  document.getElementById("bookingModal").classList.add("open");
  document.body.style.overflow="hidden";
  if(type) document.getElementById("serviceType").value=type;
}
function closeBooking(){
  document.getElementById("bookingModal").classList.remove("open");
  document.body.style.overflow="";
}
function cleanWhatsApp(number){
  return number.replace(/[^0-9]/g, "");
}
document.getElementById("bookingForm").addEventListener("submit",function(e){
  e.preventDefault();
  const data=Object.fromEntries(new FormData(this).entries());
  const message =
`*New Appointment Request — PawsCare*

Service type: ${data.serviceType}
Service: ${data.service}
Pet name: ${data.petName}
Pet type: ${data.petType}
Preferred date: ${data.date}
Preferred time: ${data.time}

Owner name: ${data.ownerName}
WhatsApp number: ${data.whatsapp}
Email: ${data.email || "Not provided"}

Notes:
${data.notes || "None"}

Please confirm availability and discuss payment with me.`;

  const link=`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`;
  document.getElementById("whatsappLink").href=link;
  document.getElementById("bookingForm").classList.add("hidden");
  document.getElementById("successMessage").classList.remove("hidden");
  document.getElementById("successMessage").classList.add("show");
  window.open(link, "_blank");
});
document.getElementById("bookingModal").addEventListener("click",function(e){
  if(e.target===this) closeBooking();
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape") closeBooking();
});