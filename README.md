# hospital-project
Multi-speciality hospital

Appointment Management System 

The Appointment Management System is designed to handle patient appointment bookings and allow the admin or receptionist to manage them efficiently. This system is built using HTML, CSS, and JavaScript, with Local Storage used as a mock database to store and retrieve data.

When a patient fills out the appointment form on the website, the entered details such as Name, Age, Mobile Number, Department, Date/Time, and Symptoms are captured using JavaScript. These details are then structured into an object and stored in the browser’s Local Storage in the form of an array.

Each appointment is saved with a default status of "Pending", which indicates that the appointment has been requested but not yet confirmed.

On the admin side, the system retrieves all stored appointment data from Local Storage and displays it in a tabular format. This allows the admin or receptionist to view all booked appointments in one place. The admin also has the ability to update the status of each appointment from "Pending" to "Confirmed" by clicking a button. This update is immediately reflected in Local Storage and displayed on the dashboard.

Additionally, the system includes an Inquiry Management feature, where messages submitted through the Contact Form are stored and displayed in the admin panel. This helps the hospital staff keep track of patient queries.

Overall, this system simulates basic backend functionality using Local Storage, demonstrating how data can be stored, retrieved, and updated dynamically without using a real database.

Tech Stack: HTML, CSS, JavaScript

GitHub Link: https://github.com/dikshashu241/hospital-project
