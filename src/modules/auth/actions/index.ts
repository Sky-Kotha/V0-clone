"use server"

import db from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server"
import { email, success } from "zod";
export const onBoardUser = async() => {
    try {
        const user = await currentUser();
        if(!user){
            return {
                success: false,
                error: "No auth user found"
            }
        }
        const {id, firstName, lastName, imageUrl, emailAddresses} = user;
        const newUser = await db.user.upsert({
            where: {
                clerkId: id
            },
            update:{
                name: firstName &&  lastName
                ? `${firstName} ${lastName}`
                : firstName || lastName || null,
                email: emailAddresses[0]?.emailAddress || "",
                image: imageUrl || null
            },
            create: {
                clerkId: id,
                name: firstName &&  lastName
                ? `${firstName} ${lastName}`
                : firstName || lastName || null,
                email: emailAddresses[0]?.emailAddress || "",
                image: imageUrl || null
            }
        });
        return {
            success: true,
            user: newUser,
            message: "User onboarded successfully"
        }
    } catch (error) {
        console.error("Error onboarding user", error);
        return {
            success: false,
            error: "Failed to onboard user"
        }
    }
}

export const getCurrentUser = async() => {
    try {
        const user = await currentUser();
        if(!user){
            return null;
        }
        const dbUser = await db.user.findUnique({
            where: {
                clerkId: user.id
            },
            select: {
                id: true,
                email: true,
                name: true,
                image: true,
                clerkId: true
            }
        });
    } catch (error) {
        console.error("Error fetching user", error);
        return null;
    }
}