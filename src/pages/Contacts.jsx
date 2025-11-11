import React, { useRef } from "react";
import { Input, Button, Typography } from "@material-tailwind/react";

export default function Contacts() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm("service_u5fp4kc", "template_d7levaw", form.current, "qPHONj4L5KTFU4f9V");
    e.target.reset();
  };

  return (
    <div className="max-w-md mx-auto py-10">
      <Typography variant="h5" className="mb-4 text-center">
        Contact Us
      </Typography>
      <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
        <Input label="Name" name="user_name" required />
        <Input label="Email" name="user_email" required />
        <Input label="Message" name="message" required />
        <Button type="submit" color="blue">Send</Button>
      </form>
    </div>
  );
}
