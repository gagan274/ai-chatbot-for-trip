import { v } from "convex/values";
import { mutation } from "./_generated/server";
import { em } from "motion/react-client";

export const CreateNewUser = mutation({
    args: {
        name:v.string(),
        imageUrl:v.string(),
        email:v.string(),
},
handler:async(convexToJson,agrs)=>{
    const user=await convexToJson.db.query("UserTable").filter((q)=>q.eq(q.field('email'),agrs.email))
    .collect();
    if(user.length==0){
        const userData={
            name:agrs.name,
            imageUrl:agrs.imageUrl,
            email:agrs.email,
        
        }
       const result= await convexToJson.db.insert("UserTable",userData);
       return userData; 
    }
    return user[0];
}
})