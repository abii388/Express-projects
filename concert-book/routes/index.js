var express = require("express");
var router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/registerModel");
// const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const Concert = require("../models/concertModel");
const BookedConcert = require("../models/bookedConcert");
const crypto = require("crypto");

//============================================Authentication side ====================================
//need to install .env, npm install dotenv

// require("dotenv").config();

// const verifyToken = (req, res, next) => {
//   const token = req.headers.authorization;
//   console.log(token);
//   if (!token) {
//     return res.status(401).json({ message: "Unauthorized - Missing token" });
//   }

//   jwt.verify(token.split(" ")[1], process.env.SECRET_KEY, (err, decoded) => {
//     if (err) {
//       return res.status(401).json({ message: "Unauthorized - Invalid tokens" });
//     }

//     req.userId = decoded.userId;
//     req.userRole = decoded.userRole;
//     console.log(req.userId);

//     next();
//   });
// };

// for generating  secret key

// for verifying token for protected route
const generateSecretKey = () => {
  return crypto.randomBytes(32).toString("hex");
};

console.log(generateSecretKey());

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;
  console.log(token);
  if (!token) {
    return res.status(401).json({ message: "Unauthorized - Missing token" });
  }

  jwt.verify(token.split(" ")[1], process.env.JWT_SECRET, (err, decoded) => {
    console.log(process.env.JWT_SECRET);
    if (err) {
      return res.status(401).json({ message: "Unauthorized - Invalid token" });
    }

    req.userId = decoded.userId;
    req.userRole = decoded.userRole;
    next();
  });
};

router.post("/signup", async (req, res) => {
  try {
    const { username, email, password, phonenumber, confirmPassword, role } =
      req.body;

    // Check if password and confirm password match
    if (password !== confirmPassword) {
      return res
        .status(400)
        .json({ message: "Password and Confirm Password do not match" });
    }

    // Validate input fields
    const user = new User({ email, password, phonenumber, username });
    const validationError = user.validateSync();
    if (validationError) {
      return res.status(400).json({ error: validationError.errors });
    }

    // Check if the email or username is already taken
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      if (existingUser.username === username) {
        return res.status(400).json({ message: "Username already taken" });
      }
      if (existingUser.email === email) {
        return res.status(400).json({ message: "Email already taken" });
      }
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create and save the new user
    const newUser = new User({
      email,
      password: hashedPassword,
      username,
      phonenumber,
    });
    await newUser.save();

    res.status(201).json({ message: "Account created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    console.log(req.body);

    // Find user by email
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    console.log(user.role);

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, userRole: user.role },
      (process.env.JWT_SECRET = generateSecretKey()),
      { expiresIn: "1h" }
    );

    // Store session data
    // req.session.userid = user.id;
    // req.session.userrole = user.role;

    // Send response
    res.status(200).json({
      token,
      userId: user.id,
      userRole: user.role,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});
//===================================Admin side ===============================================

router.post("/createConcert", verifyToken, async (req, res) => {
  try {
    // Check if the user has admin privileges
    if (req.userRole !== "admin") {
      return res
        .status(403)
        .json({ message: "Access denied. Only admins can create concerts." });
    }

    const { concertName, DateandTime, Venue, Available_Tickets, Ticket_Price } =
      req.body;

    // Check if the concert already exists
    const existConcert = await Concert.findOne({ concertName });

    if (existConcert) {
      return res.status(400).json({ message: "Concert already exists" });
    }

    // Create and save the new concert
    const concert = new Concert({
      concertName,
      DateandTime,
      Venue,
      Available_Tickets,
      Ticket_Price,
    });

    await concert.save();
    res.status(201).json({ message: "Concert created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error occurred while creating concert",
      error: error.message,
    });
  }
});

router.get("/listConcerts", verifyToken, async function (req, res) {
  try {
    const ConcertList = await Concert.find();
    return res.status(200).json({ data: ConcertList });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error listing concerts", error: error.message });
  }
});

router.get("/editConcert/:id", async function (req, res) {
  if (req.userRole !== "admin") {
    return res
      .status(403)
      .json({ message: "Access denied. Only admins can create concerts." });
  }
  try {
    const concertId = req.params.id;
    const concert = await Concert.findById(concertId);

    return res.status(200).json({ message: "the data is", concert });
  } catch (error) {
    return res.status(500).json({
      message: "Error editing concert not found",
      error: error.message,
    });
  }
});
router.put("/updateConcert/:id", verifyToken, async function (req, res) {
  if (req.userRole !== "admin") {
    return res
      .status(403)
      .json({ message: "Access denied. Only admins can create concerts." });
  }
  try {
    const concertId = req.params.id;
    const { concertName, DateandTime, Venue, Ticket_Price, Available_Tickets } =
      req.body;
    const concert = new Concert({
      concertName,
      DateandTime,
      Venue,
      Available_Tickets,
      Ticket_Price,
    });
    const validationError = concert.validateSync();
    // if (concertName ==""||DateandTime == "" ||Venue == "" ||Ticket_Price==""||Available_Tickets==""){
    //   return res.status(400).json({ message: "Please fill all the fields" });
    // }
    if (validationError) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }

    await Concert.findByIdAndUpdate(concertId, {
      concertName,
      DateandTime,
      Venue,
      Available_Tickets,
      Ticket_Price,
    });
    return res.status(200).json({ message: "Concert updated successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error updating concerts", error: error.message });
  }
});

router.delete("/deleteConcert/:id", verifyToken, async function (req, res) {
  if (req.userRole !== "admin") {
    return res
      .status(403)
      .json({ message: "Access denied. Only admins can create concerts." });
  }
  try {
    const concertId = req.params.id;
    const deletedConcert = await Concert.findByIdAndDelete(concertId);
    console.log(deletedConcert);

    if (!deletedConcert) {
      return res.status(404).json({ message: "Concert not found" });
    }

    return res.status(200).json({ message: "Concert deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Error deleting concert" });
  }
});

router.get(
  "/bookedConcert/:concertname",
  verifyToken,
  async function (req, res) {
    console.log(req.userRole);
    if (req.userRole !== "admin") {
      return res
        .status(403)
        .json({ message: "Access denied. Only admins can create concerts." });
    }
    const concertname = req.params.concertname;
    try {
      const bookedConcert = await BookedConcert.find({
        concertName: concertname,
      });
      return res.status(200).json(bookedConcert);
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Error fetching booked concerts" });
    }
  }
);

//=======================================userpage======================================================
router.get("/viewConcert", verifyToken, async function (req, res) {
  try {
    // const userId = req.userId;
    // console.log(`the userId is ${userId}`);
    const ConcertList = await Concert.find();
    return res.status(200).json({ data: ConcertList });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error listing concerts", error: error.message });
  }
});

router.get("/bookConcert/:id", verifyToken, async function (req, res) {
  try {
    const userId = req.userId;
    console.log(`the book userId is ${userId}`);
    const concertId = req.params.id;
    const concert = await Concert.findById(concertId);
    if (concert.Available_Tickets === 0) {
      return res.status(401).json({ message: "No tickets available" });
    }
    const concertName = concert.concertName;
    const concertPrice = concert.Ticket_Price;
    return res.status(200).json({ concertName, concertPrice });
  } catch (error) {
    return res.status(500).json({ message: "error booking tickets" });
  }
});
router.post("/confirmBook/:concertId", verifyToken, async function (req, res) {
  try {
    const userId = req.userId;
    const concertId = req.params.concertId;

    const concert = await Concert.findById(concertId);
    const user = await User.findById(userId);
    if (concert.Available_Tickets == "Soldout") {
      return res.status(401).json({ message: "no tickets available" });
    }
    const { numberPersons } = req.body;
    const userName = user.username;
    const concertPrice = concert.Ticket_Price;
    console.log(concertPrice);
    const concertName = concert.concertName;
    const concertDate = concert.DateandTime;
    const concertLocation = concert.Venue;
    const totalPrice = concertPrice * numberPersons;

    const bookedConcert = new BookedConcert({
      concertId,
      concertName,
      userId,
      userName,
      concertDate,
      concertLocation,
      concertPrice,
      numberPersons,
      totalPrice,
    });
    await bookedConcert.save();

    available_tickets = Number(concert.Available_Tickets) - numberPersons;
    console.log(available_tickets);
    concert.Available_Tickets =
      available_tickets == 0 ? "Soldout" : String(available_tickets);

    await concert.save();
    return res.status(200).json({ message: "tickets booked successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Confirmation failed" });
  }
});

router.get("/userConcerthistory", verifyToken, async function (req, res) {
  try {
    const userId = req.userId;

    const concerts = await BookedConcert.find({ userId: userId });
    console.log(concerts.length);
    if (concerts.length == 0) {
      return res.status(404).json({ message: "No concerts booked" });
    }
    return res.status(200).json(concerts);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to get user concert history" });
  }
});
router.get("/search", async (req, res) => {
  try {
    const search = req.query.search;
    const concerts = await Concert.find({ concertName: search });
    return res.status(200).json(concerts);
  } catch (error) {
    return res.status(500).json({ message: "Failed to search concerts" });
  }
});


// router.post("/logout", verifyToken, (req, res) => {
//   req.session.destroy((err) => {
//     if (err) {
//       return res.status(500).json({ message: "Logout failed" });
//     }
//     res.status(200).json({ message: "Logged out successfully" });
//   });
// });
module.exports = router;
