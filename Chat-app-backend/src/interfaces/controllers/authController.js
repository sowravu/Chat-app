export const login = async (req, res) => {
  try {

    const { email, password } = req.body
console.log("req body is ",email,password)
    // TEMP response
    res.json({
      message: "Login working",
      email,
      password
    })

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}