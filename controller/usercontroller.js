const bcrypt = require("bcrypt")
const User = require("../models/usermodel")
// const createToken = require("../middleware/createtoken")
exports.createuser = async (req,res) => {
    try{
        const {fullname, email, password,role } = req.body
        const hashedpassword = await bcrypt.hash(password, 10)
        const user = await User.create({
            fullname,
            email,
            password: hashedpassword,
            role
        })
        res.json(user)
    }
    catch(err){
        res.json(err.message)
    }
}

// exports.login=async (req,res) => {
//     try {  
//             const { email, password } = req.body
//             const user = await User.findOne({
//                 email
//             })
            
//             if (user) {
//                 const ismatch = await bcrypt.compare(password, user.password);
//                 if (ismatch) {
//                     // const token = createToken(user.id,user.role)
//                     // req.session.token = token;
//                     res.redirect("/")
                    
//                 }
//                 else {
//                     return res.status(404).send("either username or password is incorrect")
//                 }
//             }
//             else {
//                 return res.status(404).send("either username or password is incorrect")
//             }
//         }
//         catch (err) {
//             return res.status(500).send(err.message)
//         }
// }

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user) {
      const ismatch = await bcrypt.compare(password, user.password);

      if (ismatch) {

        // ✅ store session
        req.session.user = {
          _id: user._id,
          name: user.fullname,
          email: user.email,
          role: user.role
        };

        // 🔥 REDIRECT TO ORIGINAL PAGE
        const redirectUrl = req.session.redirectUrl;

        // clear it
        delete req.session.redirectUrl;

        if (redirectUrl) {
          return res.redirect(redirectUrl); // ✅ go back to /book/:id
        }

        return res.redirect("/"); // fallback

      } else {
        return res.send("Wrong password ❌");
      }
    } else {
      return res.send("User not found ❌");
    }

  } catch (err) {
    return res.send(err.message);
  }
};