import { auth } from "@/auth";
import connectDb from "@/lib/db";
import User from "@/models/user.model";

export async function GET(req:Request){


try {
    await connectDb()
    const session = await auth()

    if(!session || !session.user){
        return Response.json(
            {message: "사용자가 인증되지 않았습니다."},
            {status: 400}
        )
    }
    const user = await User.findOne({email: session.user.email})
    if(!user){
         return Response.json(
             { message: "사용자를 찾을 수 없습니다!" },
             { status: 400 },
         );
    }
     return Response.json(
         user,
         { status: 200 },
     );
    
} catch (error) {
     return Response.json(
         { message: `에러를 알려주세요. ${error}` },
         { status: 500 },
     );
}
}