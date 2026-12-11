"use client";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";

const schema=z.object({
 name:z.string().min(2,"Please enter your name."),
 phone:z.string().min(7,"Please enter a valid phone number."),
 email:z.string().email("Enter a valid email.").optional().or(z.literal("")),
 customer_type:z.string().min(1,"Choose the type that best describes you."),
 pest:z.string().min(2,"Tell us which pest you want to manage."),
 product:z.string().optional(),
 location:z.string().min(2,"Tell us your parish or location."),
 message:z.string().min(8,"Please add a little more detail."),
});
type Values=z.infer<typeof schema>;
export function InquiryForm(){
 const [status,setStatus]=useState("");
 const {register,handleSubmit,formState:{errors,isSubmitting},reset}=useForm<Values>({resolver:zodResolver(schema)});
 const submit=async(values:Values)=>{
  setStatus("");
  try{
   const r=await fetch("/api/inquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(values)});
   const data=await r.json();
   if(!r.ok) throw new Error(data.error||"Could not submit inquiry.");
   setStatus("Thanks — your inquiry has been received. We'll follow up shortly.");
   reset();
  }catch(e){setStatus(e instanceof Error?e.message:"Something went wrong. Please WhatsApp us directly.");}
 };
 return <form onSubmit={handleSubmit(submit)} className="card grid gap-5 p-6 md:p-8">
  <div><p className="eyebrow">Product guidance / order enquiry</p><h2 className="mt-2 text-2xl font-extrabold text-[#123d2b]">Tell us what you need</h2><p className="mt-2 text-sm leading-6 text-[#68776d]">Share a few details and our team can help identify a suitable product to discuss.</p></div>
  <div className="grid gap-4 sm:grid-cols-2">
   <Field label="Your name" error={errors.name?.message}><input className="field" {...register("name")} placeholder="Full name"/></Field>
   <Field label="Phone / WhatsApp" error={errors.phone?.message}><input className="field" {...register("phone")} placeholder="876-000-0000"/></Field>
   <Field label="Email (optional)" error={errors.email?.message}><input className="field" {...register("email")} placeholder="you@example.com"/></Field>
   <Field label="I am a..." error={errors.customer_type?.message}><select className="field" {...register("customer_type")} defaultValue=""><option value="" disabled>Select one</option><option>Farmer / grower</option><option>Homeowner / gardener</option><option>Food storage / business</option><option>Garden centre / retailer</option><option>Other</option></select></Field>
   <Field label="Pest you're targeting" error={errors.pest?.message}><input className="field" {...register("pest")} placeholder="e.g. fruit fly, armyworm"/></Field>
   <Field label="Product of interest (optional)"><input className="field" {...register("product")} placeholder="Product name or category"/></Field>
   <Field label="Parish / location" error={errors.location?.message}><input className="field" {...register("location")} placeholder="e.g. St. Elizabeth"/></Field>
   <Field label="Additional details" error={errors.message?.message}><textarea className="field min-h-[48px]" {...register("message")} placeholder="Crop / property, area size, quantity, timing..." /></Field>
  </div>
  <button disabled={isSubmitting} className="btn btn-primary w-full disabled:opacity-60" type="submit"><Send size={16}/>{isSubmitting?"Sending...":"Submit inquiry"}</button>
  {status&&<p role="status" className="rounded-xl bg-[#eef4eb] p-3 text-sm text-[#214c34]">{status}</p>}
  <p className="text-xs leading-5 text-[#7a867d]">Submitting this form allows EcoPest Jamaica to contact you about this enquiry. Please do not include sensitive personal information.</p>
 </form>;
}
function Field({label,error,children}:{label:string;error?:string;children:React.ReactNode}){return <label className="block"><span className="label">{label}</span>{children}{error&&<span className="mt-1 block text-xs text-red-700">{error}</span>}</label>}
