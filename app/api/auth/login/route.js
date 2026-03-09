import bcrypt from "bcrypt"
import { NextResponse } from "next/server";
import { prisma } from '../../../../lib/prisma'
import { jwtToken } from "../../../../lib/auth";

export async function POST(req) {

    const body = await req.json();
    const { email, password } = body;

    const user = await prisma.user.findUnique({
        where: { email }
    })
    if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const validPassword = await bcrypt.compare(password, user.passwordHash);

    if (!validPassword) {
        return NextResponse.json({ error: "Invalid Password" })
    }

    const token = jwtToken(user);
    const response = NextResponse.json({ message: "login successful" }, { status: 201 })

    response.cookies.set("token", token, {
        httpOnly: true,
        path: '/'
    })
    return response
}