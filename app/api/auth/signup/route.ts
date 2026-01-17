
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const signupSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // Validate input
        const validation = signupSchema.safeParse(body);
        if (!validation.success) {
            // Use issues for Zod errors or fallback
            const errorMessage = validation.error.issues?.[0]?.message || "Invalid input";
            return NextResponse.json({ error: errorMessage }, { status: 400 });
        }

        const { name, email, password } = validation.data;

        // Check availability
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create user
        const user = await prisma.user.create({
            data: {
                name,
                email,
                passwordHash,
                role: 'USER',
            },
        });

        // Return safe user object
        return NextResponse.json({
            user: { id: user.id, email: user.email, name: user.name }
        }, { status: 201 });

    } catch (error) {
        console.error("Signup error:", error);
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
}
