const { Router } = require("express");
const Customer = require("./Customer");
const router = Router();

router.get("/",(req,res) => {
    console.log("api hit");
    const c = new Customer();
    c.id = 15;
    c.name = "preet"
    return res.status(200).json(c);
});

module.exports = router;