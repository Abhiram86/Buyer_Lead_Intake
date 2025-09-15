"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import { useUser } from "@/context/userContext";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";

const schema = z.object({
  email: z.email(),
  password: z.string(),
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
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
      const response = await fetch("/api/auth/login", {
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
        console.error("Login failed");
      }
    } catch (err) {
      console.error(err);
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
        <h2 className="text-lg font-medium">Login</h2>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full px-2 py-1 focus:outline-none ring-black focus:ring rounded-md border border-neutral-200"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>
        <div className="flex flex-col">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            {...register("password")}
            className="w-full px-2 py-1 focus:outline-none ring-black focus:ring rounded-md border border-neutral-200"
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>
        <Button
          disabled={loading}
          className="flex disabled:bg-neutral-600 items-center gap-2"
          type="submit"
          variant="primary"
        >
          <p>Login</p>
          {loading && <LoaderCircle className="animate-spin" size={16} />}
        </Button>
        <p className="text-sm">
          Don&apos;t have an account?{" "}
          <span
            className="underline cursor-pointer"
            onClick={() => router.push("/register")}
          >
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}
