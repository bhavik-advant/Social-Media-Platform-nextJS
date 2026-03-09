import bcrypt from "bcrypt"
import { NextResponse } from "next/server";
import {prisma} from '../../../../lib/prisma'

export async function POST(req){
    const body = await req.json();

    const {email , username , password} = body;

    const hashedPassword = await bcrypt.hash(password ,10)

    const user = await prisma.user.create({
        data : {
            email,
            username,
            passwordHash : hashedPassword
        }
    })
    return NextResponse.json(user);
}