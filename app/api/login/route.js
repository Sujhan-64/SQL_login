import jwt from "jsonwebtoken";
import { db } from "@/lib/db";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return new Response(JSON.stringify({ message: "Missing email or password" }), { status: 400 });
    }

    //fetch user
    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (!rows || rows.length === 0) {
      return new Response(JSON.stringify({ message: "Invalid email or password" }), { status: 404 });
    }

    const user = rows[0];


    if (password !== user.password) {
      return new Response(JSON.stringify({ message: "Invalid email or password" }), { status: 404 });
    }

    //JWT Token
    const token = jwt.sign(
      { uid: user.uid, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return new Response(JSON.stringify({ token }), { status: 200 });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return new Response(JSON.stringify({ message: "Server error", error: err.message }), { status: 500 });
  }
}
