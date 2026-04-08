// Appointment
document.getElementById("appointmentForm").addEventListener("submit", function(e){
  e.preventDefault();

  let data = JSON.parse(localStorage.getItem("appointments")) || [];

  let obj = {
    name: e.target[0].value,
    age: e.target[1].value,
    mobile: e.target[2].value,
    department: e.target[3].value,
    datetime: e.target[4].value,
    symptoms: e.target[5].value,
    status: "Pending"
  };

  data.push(obj);
  localStorage.setItem("appointments", JSON.stringify(data));

  alert("Appointment Booked");
});

// Contact
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  let data = JSON.parse(localStorage.getItem("inquiries")) || [];

  let obj = {
    name: e.target[0].value,
    email: e.target[1].value,
    message: e.target[2].value
  };

  data.push(obj);
  localStorage.setItem("inquiries", JSON.stringify(data));

  alert("Message Sent");
});