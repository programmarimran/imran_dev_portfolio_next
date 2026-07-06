"use client";

import { useForm } from "react-hook-form";
import emailjs from "emailjs-com";
import Swal from "sweetalert2";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ContactFormData } from "@/types";

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    const replyData = {
      user_name: data.from_name,
      user_email: data.from_email,
    };

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        data as unknown as Record<string, unknown>,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_REPLY_TEMPLATE_ID!,
        replyData,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: `Thanks for reaching out. We've sent a confirmation to ${replyData.user_email}.`,
        confirmButtonText: "Great!",
        confirmButtonColor: "#10b981",
      });

      reset();
    } catch {
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: "Message not sent. Check email and retry.",
        confirmButtonText: "Okay",
        confirmButtonColor: "#ef4444",
      });
    }
  };

  return (
    <section className="py-16 md:py-24 pb-28">
      <SectionHeading subtitle="Let's build something together">
        Contact
      </SectionHeading>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 md:p-8">
          <h3 className="text-lg font-semibold mb-6">Contact Information</h3>
          <div className="space-y-4 text-muted">
            <p className="flex items-center gap-3">
              <span className="text-accent">✉</span>
              imranhasan.code@gmail.com
            </p>
            <p className="flex items-center gap-3">
              <span className="text-accent">📞</span>
              +8801715994657
            </p>
            <p className="flex items-center gap-3">
              <FaWhatsapp className="text-green-500" size={18} />
              <a
                href="https://wa.me/+8801715994657"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                +8801715994657
              </a>
            </p>
            <p className="flex items-center gap-3">
              <span className="text-accent">🌐</span>
              <a
                href="https://imran-dev-portfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                imran-dev-portfolio.vercel.app
              </a>
            </p>
            <p className="flex items-center gap-3">
              <span className="text-accent">📍</span>
              Gazipur, Bangladesh
            </p>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 md:p-8">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            <div>
              <input
                type="text"
                placeholder="Your Name"
                {...register("from_name", { required: "Name is required" })}
                className={`input-field ${errors.from_name ? "error" : ""}`}
              />
              {errors.from_name && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.from_name.message}
                </p>
              )}
            </div>

            <div>
              <input
                type="email"
                placeholder="Your Email"
                {...register("from_email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  },
                })}
                className={`input-field ${errors.from_email ? "error" : ""}`}
              />
              {errors.from_email && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.from_email.message}
                </p>
              )}
            </div>

            <div>
              <textarea
                placeholder="Your Message"
                rows={4}
                {...register("message", { required: "Message is required" })}
                className={`input-field resize-none ${errors.message ? "error" : ""}`}
              />
              {errors.message && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary justify-center mt-2"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
