import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "@/app/models/User";

export async function loginUser(email, password) {
  const user = await User.getByIdentifier(email);

//   console.log(user)

  if (!user) {
    throw new Error("Invalid email/mobile or password");
  }

  if (Number(user.status) !== 1) {
    throw new Error("Your account is inactive");
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email/mobile or password");
  }

  if (!process.env.JWT_SECRET) {
    throw new Error("Authentication configuration error");
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    }
  );

  await User.updateLastLogin(user.id);

  return {
    token,
    user: {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      mobile: user.mobile,
      role: user.role,
    },
  };
}