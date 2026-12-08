const express = require("express");
const path = require("path");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

let bookings = []; // تخزين الحجوزات على السيرفر (Create / Read / Delete)

// الصفحة الرئيسية
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// CREATE: استقبال حجز جديد وحفظه
app.post("/book", (req, res) => {
  const newBooking = {
    name: req.body.name || "",
    phone: req.body.phone || "",
    doctor: req.body.doctor || "",
    date: req.body.date || "",
    time: req.body.time || ""
  };
  bookings.push(newBooking);
  const query = new URLSearchParams(newBooking).toString();
  res.redirect(`/confirm.html?${query}`);
});

// READ: إرجاع آخر حجز محفوظ لصفحة التأكيد
app.get("/api/booking", (req, res) => {
  res.json(bookings[bookings.length - 1] || {});
});

// DELETE / CONFIRM: تأكيد أو إلغاء الحجز
app.post("/api/action", (req, res) => {
  const actionType = req.body.type;
  if (actionType === "cancel") {
    bookings.pop();
    return res.send("Appointment canceled and removed.");
  }
  if (actionType === "confirm") {
    return res.send("Appointment confirmed! Thank you.");
  }
  res.status(400).send("Invalid action.");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
