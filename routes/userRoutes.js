const express = require("express")
const router = express.Router()
const usercontroller = require("../controller/usercontroller")
const servicesmodel = require("../models/product-model")
const upload = require("../config/multer")
// const Event = require();
const Booking = require("../models/Booking");

function isLoggedIn(req, res, next) {
  if (!req.session.user) {

    console.log("Saving URL:", req.originalUrl); // debug

    req.session.redirectUrl = req.originalUrl; // ✅ THIS IS MISSING
    return res.redirect("/admin/login");
  }
  next();
}

router.get("/",async(req,res)=>{
    const services = await servicesmodel.find()   // .limit(3)  // for shown three events on index page 
    res.render("index",{services})
})
router.get("/browse",(req,res)=>{
    res.render("index")
})
router.get("/pricing",(req,res)=>{
    res.render("index")
})
router.get("/about",(req,res)=>{
    res.render("about")
})
router.get("/contact",(req,res)=>{
    res.render("index")
})
router.get("/admin",(req,res)=>{
    res.render("admin/login")
})
// Login page
// router.get("/", (req, res) => {
//     res.render("admin/login");
// });



// Handle login
// router.post("/admin/login", (req, res) => {
//     // simple dummy login (no DB)
//     const { email, password } = req.body;

//     if (email === "shrey@gmail.com" && password === "1234") {
//         res.redirect("/admin/dashboard");
//     } else {
//         res.send("Invalid credentials ❌");
//     }
// });

router.post("/admin/login", (req, res) => {
    const { email, password } = req.body;

    if (email === "shrey@gmail.com" && password === "1234") {

        // ✅ store user info
        req.session.user = {
            name: "Shrey",
            email: email
        };

        res.redirect("/admin/dashboard");
    } else {
        res.send("Invalid credentials ❌");
    }
});

// Dashboard
// router.get("/admin/dashboard", (req, res) => {
//     res.render("admin/dashboard");
// });


router.get("/admin/dashboard", (req, res) => {

    if (!req.session.user) {
        return res.redirect("/admin");
    }

    const services = [
        { title: "Car Service", image: "/images/car.jpg" }
    ];

    res.render("admin/dashboard", {
        services,
        user: req.session.user   // ✅ send user
    });
});

// show form
router.get("/admin/add-service", (req, res) => {
    res.render("admin/add-service");
});

// handle form submit
// router.post("/admin/add-service", (req, res) => {
//     const { title, price } = req.body;

//     console.log("Service:", title, price);

//     // later: save to DB
//     res.redirect("/admin/dashboard");
// });


router.post("/admin/add-services",upload.single("image"),async(req,res)=>{
     try{
            const { title,price,location,description }=req.body
            const services = await servicesmodel.create({
                image:req.file.buffer,
                title,
                location,
                description,
                price
            })
            // res.status(200).json("OK")
            res.redirect("/services");
        }
        catch(err){
            res.json({message:err.message})
        }
    
})

router.get("/services", async(req, res) => {
    const services = await servicesmodel.find()
    res.render("admin/adminservices", {services})
})

router.get("/admin/edit/:id", async (req, res) => {
    const service = await servicesmodel.findById(req.params.id);
    res.render("admin/edit", { service });
});

router.post("/admin/update/:id", async (req, res) => {
    try {
        const { title, price, description } = req.body;

        await servicesmodel.findByIdAndUpdate(req.params.id, {
            title,
            price,
            description
        });

        res.redirect("/services");

    } catch (err) {
        res.send(err.message);
    }
});

router.post("/admin/delete/:id", async (req, res) => {
    try {
        await servicesmodel.findByIdAndDelete(req.params.id);

        res.redirect("/services");

    } catch (err) {
        res.send(err.message);
    }
});

router.get("/register", (req, res) => {
  res.render("register");
});

router.get("/admin/login", (req, res) => {
  res.render("userlogin");
});

router.post("/login", usercontroller.login);

router.post("/admin", usercontroller.createuser);



// router.get("/book/:id", isLoggedIn, async (req, res) => {
//   const event = await Event.findById(req.params.id);

//   res.render("book-event", {
//     event,
//     user: req.session.user
//   });
// });

router.post("/confirm-booking/:id", async (req, res) => {
  const userId = req.session.user._id;
  const eventId = req.params.id;

  await Booking.create({
    user: userId,
    event: eventId
  });

  res.redirect("/my-bookings");
});

// router.get("/book/:id", isLoggedIn, async (req, res) => {
//   const service = await servicesmodel.findById(req.params.id);

//   res.render("book-event", {
//   service,
//   user: req.session.user
// });
// });

router.get("/book/:id", isLoggedIn, async (req, res) => {
  const service = await servicesmodel.findById(req.params.id);

  res.render("book-event", {
    service,
    user: req.session.user
  });
});

router.get("/my-bookings", async (req, res) => {

  const bookings = await Booking.find({
    user: req.session.user._id
  }).populate("event");

  res.render("my-bookings", { bookings });

});

router.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.send("Error logging out");
    }
    res.redirect("/admin/login"); // go to again Userlogin page after logout
  });
});

router.get("/dashboard", isLoggedIn, async (req, res) => {

  const bookings = await Booking.find({
    user: req.session.user._id
  }).populate("event");

  res.render("userdashboard", {
    user: req.session.user,
    bookings
  });

});
module.exports= router