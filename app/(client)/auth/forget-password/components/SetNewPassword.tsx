"use client";

import PasswordIcon from "@/app/svgIconComponent/PasswordIcon";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React, { useState } from "react";
import { IoMdArrowBack } from "react-icons/io";
import { AiOutlineEye } from "react-icons/ai";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import Loader from "@/components/Loader";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

// zod schema
const resetPasswordSchema = z
  .object({
    otp: z.string().min(6, "Otp is required"),
    email: z.string().email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .max(32, "Password cannot be longer than 32 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[@$!%*?&]/,
        "Password must contain at least one special character (@$!%*?&)",
      ),
    confirmPassword: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .max(32, "Password cannot be longer than 32 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[@$!%*?&]/,
        "Password must contain at least one special character (@$!%*?&)",
      ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export default function SetNewPassword() {
  const [passwordVisibility, setPasswordVisibility] = useState({
    password: false,
    confirmPassword: false,
  });
  const navigate = useRouter();
  const searchParams = useSearchParams();

  const { isPending, mutate } = useMutation({
    mutationFn: async (data: {
      otp: string;
      newPassword: string;
      email: string;
    }) => {
      try {
        const response = await axios.post<{
          success: boolean;
          message: string;
        }>(`${process.env.NEXT_PUBLIC_API_BASE_URL}/password/reset`, data);
        return response.data;
      } catch (error) {
        throw error;
      }
    },
  });
  const otp = searchParams.get("token");
  const email = searchParams.get("email");
  // console.log(otp, email);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const handleSubmitResetPassword = (data: ResetPasswordFormData) => {
    console.log(data);
    const payload = {
      otp: otp || data.otp,
      email: email || data.email,
      newPassword: data.password!,
    };
    mutate(payload, {
      onError: (error) => {
        toast(error.message);
        return;
      },
      onSuccess: () => {
        toast("password reset successfully");
        navigate.push("/auth/forget-password?type=password-reset");
        return;
      },
    });
  };

  return (
    <section className="flex flex-col justify-center items-center py-4">
      <PasswordIcon className="sm:w-24 sm:h-24 w-20 h-20" />
      <h1 className="sm:text-2xl text-xl font-bold mt-6">Set new password</h1>
      <p className="sm:text-lg text-base text-center mt-2">
        Your new password must be different from previous passwords.
      </p>

      <form
        onSubmit={handleSubmit(handleSubmitResetPassword)}
        className="mt-6  flex flex-col sm:w-[360px] w-[90%] space-y-5"
      >
        <div className="flex flex-col w-full relative">
          <label htmlFor="otp" className="text-neutral-600 font-medium ">
            Otp
          </label>
          <input
            id="otp"
            placeholder="Enter Otp"
            type="text"
            {...register("otp")}
            className="border  bg-gray-50 border-gray-300 rounded-md p-2 w-full  placeholder:text-gray-800"
          />

          {errors.otp && (
            <span className="text-sm text-red-500">{errors.otp.message}</span>
          )}
        </div>

        <div className="flex flex-col w-full relative">
          <label htmlFor="email" className="text-neutral-600 font-medium ">
            Email
          </label>
          <input
            id="email"
            placeholder="Enter Email"
            type="email"
            {...register("email")}
            className="border  bg-gray-50 border-gray-300 rounded-md p-2 w-full  placeholder:text-gray-800"
          />

          {errors.email && (
            <span className="text-sm text-red-500">{errors.email.message}</span>
          )}
        </div>
        <div className="flex flex-col w-full relative">
          <label htmlFor="password" className="text-neutral-600 font-medium ">
            Password
          </label>
          <input
            id="password"
            placeholder={passwordVisibility.password ? "" : "........"}
            type={passwordVisibility.password ? "text" : "password"}
            {...register("password")}
            className="border bg-gray-50 border-gray-300 rounded-md p-2 w-full placeholder:text-4xl placeholder:text-gray-800"
          />
          <AiOutlineEye
            onClick={() =>
              setPasswordVisibility((prev) => ({
                ...prev,
                password: !prev.password,
              }))
            }
            className="absolute bottom-3 text-lg text-gray-600  right-3"
          />
          {errors.password && (
            <span className="text-sm text-red-500">
              {errors.password.message}
            </span>
          )}
        </div>

        <div className="flex flex-col w-full relative">
          <label
            htmlFor="confirmPassword"
            className="text-neutral-600 font-medium "
          >
            Confirm password
          </label>
          <input
            id="confirmPassword"
            placeholder={passwordVisibility.confirmPassword ? "" : "........"}
            type={passwordVisibility.confirmPassword ? "text" : "password"}
            {...register("confirmPassword")}
            className="border  bg-gray-50 border-gray-300  rounded-md p-2 w-full placeholder:text-4xl placeholder:text-gray-800"
          />
          <AiOutlineEye
            onClick={() =>
              setPasswordVisibility((prev) => ({
                ...prev,
                confirmPassword: !prev.confirmPassword,
              }))
            }
            className="absolute bottom-3 text-lg text-gray-600  right-3"
          />
          {errors.confirmPassword && (
            <span className="text-sm text-red-500">
              {errors.confirmPassword.message}
            </span>
          )}
        </div>

        <Button
          type="submit"
          className="w-full mt-4 text-base bg-brand-primary rounded-xl text-white cursor-pointer"
        >
          {isPending ? <Loader /> : "Reset password"}
        </Button>
      </form>

      <Link
        href={"/auth?auth=login"}
        className="inline-flex gap-2 font-bold items-center border-none  sm:text-base text-sm text-[#A21CAF] justify-center bg-none mt-6 "
      >
        <IoMdArrowBack /> Back to login
      </Link>
    </section>
  );
}
