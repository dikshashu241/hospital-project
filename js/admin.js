let data = JSON.parse(localStorage.getItem("appointments")) || [];
let tbody = document.getElementById("tableBody");

function load(){
  tbody.innerHTML = "";

  data.forEach((d,i)=>{
    tbody.innerHTML += `
      <tr>
        <td>${d.name}</td>
        <td>${d.mobile}</td>
        <td>${d.department}</td>
        <td><button onclick="update(${i})">${d.status}</button></td>
      </tr>`;
  });
}

function update(i){
  data[i].status = "Confirmed";
  localStorage.setItem("appointments", JSON.stringify(data));
  load();
}

load();

// inquiries
let inquiries = JSON.parse(localStorage.getItem("inquiries")) || [];
let list = document.getElementById("inquiryList");

inquiries.forEach(i=>{
  list.innerHTML += `<li>${i.name} - ${i.message}</li>`;
});
