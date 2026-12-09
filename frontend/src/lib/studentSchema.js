import { z } from "zod";

const clean = (text) => text.replace(/[<>]/g, "");

export const studentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(4, "Minimum character is 4")
    .max(20, "Maximum character is 20")
    .regex(/^[A-Za-z ]+$/, "Invalid Name")
    .transform(clean),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter valid email"),

  age: z
    .coerce.number({message:"Age must be a number"})
    .int("Age must be an integer")
    .min(18, "Minimum age should be 18!")
    .max(80, "Maximum age should not be more than 80!"),

  course: z.enum(["CSE", "IT", "ECE", "MECH"], {
      message: "Select a valid course",
}),
});

export default studentSchema;
/*import {z} from "zod";
const clean=(text)=> text.replace(/[<>]/g,"");
const studentSchema=z.object({
Name:z
.string(),
.min(4,"Minimum character is 4")
.max(20,"Maximum character is 20")
.trim()
.regex(/^@#$%&*()/,"invalid Name")
.transform(clean),

email:z
.toLowerCase()
.email("Enter valid email");
.trim()
.string()
.transform(),

age:z
.number({message:"Age must be a number"})
.int("Age must be a whole number")
.min(18,"Minimum age should be 18!")
.max(80,"Maximum age should not be more than 80!")

course: z.enum(["CSE","IT","ECE","MECH"],{
    message:"Select a valid course",
}),
})*/
