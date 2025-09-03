import dbConnect from "@/lib/db.connect";
import bcrypt from "bcryptjs";
import UserModel from "@/models/User.models";
import { sendVerficationEmail } from "@/helper/sendVerificationEmail";
import { success } from "zod";

export async function POST(request: Request){
    await dbConnect();

    try {
        const {username, email, password} = await request.json();

        const existingUserVerifiedByUsername = await UserModel.findOne({username, isVerified: true})

        if(existingUserVerifiedByUsername){
            return Response.json({
                success: false,
                message: 'Username is already taken'
            },
            {status: 400}
        )
        }

        const existingUserByEmail = await UserModel.findOne({email});

        if(existingUserByEmail){

        }else{
            const hashedPassword = await bcrypt.hash(password, 10)

            const expiryDate = new Date();
            expiryDate.setHours(expiryDate.getHours()+1)

            new UserModel({
                //will continue tomrow
            })
        }
        
    } catch (error) {
        console.error('Error registering user:', error);
        return Response.json(
            {
                success: false,
                message: 'Error registering user',
            },
            { status : 500}
        );
    }
}