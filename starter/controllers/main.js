const jwt = require("jsonwebtoken")
const CustomAPIError = require("../errors/custom-error")



const login = async (req, res) => {
    const { username, password } = req.body

    if (!username || !password) {
        throw new CustomAPIError(`please provide email and password`, 400)

    }


    // just for demo normally provided by DB
    const id = new Date().getDate()

    // try top keep payload small, better experiance for user
    const token = jwt.sign({ id, username }, process.env.JWT_SECRET, { expiresIn: "30d" })

    res.status(200).json({ msg: 'user Created', token })
}

const dashboard = async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer")) {
        throw new CustomAPIError(`No Token Provided`, 400)
    }

    const token = authHeader.split(' ')[1]

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        const luckyNumber = Math.floor(Math.random() * 100)
        res.status(200).json({ msg: `Hello, ${decode.username}`, secret: `Here is Your Authrized Data, You r lucky Number is ${luckyNumber}` })


    } catch (err) {
        throw new CustomAPIError(`Not Authorized to access this route`, 400)
    }


}

module.exports = {
    login,
    dashboard
}