import { v } from "convex/values";
import { mutation } from "./_generated/server";
import { Id } from "./_generated/dataModel"; // Ensure this import exists

// Note: The function name is CreateTripPlan
export const CreateTripPlan = mutation({
    args: {
        tripId: v.string(), 
        // 🎯 CHANGE: Accept the external string ID (email) from the frontend
        userExternalId: v.string(), 
        tripDetails: v.any(),      
    },
    handler: async (ctx, args) => {
        
        // 1. Look up the User's Convex ID (_id) using the external ID (email)
        const user = await ctx.db.query("UserTable")
            // Use the filter logic you had in CreateNewUser to find the user by email
            .filter((q) => q.eq(q.field("email"), args.userExternalId)) 
            .unique(); 

        if (!user) {
            // If this error is thrown, it means the user either doesn't exist in UserTable 
            // or the email sent from the frontend is incorrect.
            throw new Error(`User not found for email: ${args.userExternalId}. Cannot save trip plan.`);
        }
        
        const convexUserId: Id<"UserTable"> = user._id; // Get the internal Convex Id

        // 2. Insert the data using the *found* Convex ID
        const result = await ctx.db.insert("TripPlanTable", {
            tripId: args.tripId,
            userId: convexUserId, // Now correctly using Id<"UserTable">
            tripDetails: args.tripDetails,
        });
        
        return result;
    }
});