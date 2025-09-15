"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import { useUser } from "@/context/userContext";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(3),
  email: z.email(),
  password: z.string().min(6),
});

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const { setUser } = useUser();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        router.push("/buyers");
      } else {
        // Handle error
        console.error("Registration failed");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 flex items-center justify-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md p-8 space-y-2 bg-white rounded-lg shadow-md shadow-neutral-100"
      >
        <h2 className="text-lg font-medium">Register</h2>
        <div>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            {...register("name")}
            className="w-full px-2 py-1 focus:outline-none ring-black focus:ring rounded-md border border-neutral-200 "
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full px-2 py-1 focus:outline-none ring-black focus:ring rounded-md border border-neutral-200 "
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            {...register("password")}
            className="w-full px-2 py-1 focus:outline-none ring-black focus:ring rounded-md border border-neutral-200 "
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>
        <Button
          className="flex disabled:bg-neutral-600 items-center gap-2"
          disabled={loading}
          type="submit"
          variant="primary"
        >
          <p>Register</p>
          {loading && <LoaderCircle className="animate-spin" size={16} />}
        </Button>
        <p className="text-sm">
          Already have an account?{" "}
          <span
            className="underline cursor-pointer"
            onClick={() => router.push("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
