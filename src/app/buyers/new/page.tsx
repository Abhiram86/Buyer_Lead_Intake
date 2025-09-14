"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  citiesEnum,
  propertyTypeEnum,
  bhkEnum,
  purposeEnum,
  timelineEnum,
  sourceEnum,
  statusEnum,
} from "@/db/schema";
import Button from "@/components/Button";
import { Buyer } from "@/components/Buyers/Buyer.type";
import { useUser } from "@/context/userContext";

export const buyerSchema = z.object({
  fullName: z.string().min(4, "Full name is required"),
  email: z.email("Invalid email address").optional().or(z.literal("")),
  phone: z
    .string()
    .min(10, "Phone number is having less than 10 digits")
    .max(15, "Phone number is having more than 15 digits"),
  city: z.enum(citiesEnum.enumValues),
  propertyType: z.enum(propertyTypeEnum.enumValues),
  bhk: z
    .preprocess(
      (val) => String(val),
      z.enum(bhkEnum.enumValues.map((v) => v.toString()))
    )
    .optional(),
  purpose: z.enum(purposeEnum.enumValues),
  budgetMin: z.coerce.number().optional(),
  budgetMax: z.coerce.number().optional(),
  timeline: z.enum(timelineEnum.enumValues),
  source: z.enum(sourceEnum.enumValues),
  status: z.enum(statusEnum.enumValues),
  tags: z
    .preprocess(
      (val) =>
        typeof val === "string" ? val.split(",").map((v) => v.trim()) : val,
      z.array(z.string())
    )
    .optional(),
  notes: z.string().optional(),
});

type BuyerFields = Omit<Buyer, "id" | "updatedAt" | "updatedBy">;

export default function NewBuyerPage() {
  const { user } = useUser();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BuyerFields>({
    resolver: zodResolver(buyerSchema),
    defaultValues: {
      status: "New",
      source: "Website",
      purpose: "Buy",
      timeline: "Exploring",
      city: "Chandigarh",
      propertyType: "Apartment",
      bhk: "3",
      budgetMax: 200000,
      budgetMin: 1000,
      email: "",
      fullName: "",
      tags: [],
      notes: "",
      ownerId: user?.id,
      phone: "",
    },
  });

  const onSubmit = async (data: BuyerFields) => {
    if (!user) {
      alert("You must be logged in to create a new buyer");
      return;
    }
    console.log(data);
    const response = await fetch("/api/buyers/new", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (response.ok) {
      const data = await response.json();
      alert(data.message);
    }
  };

  const inputCLass =
    "w-full px-2 py-1 focus:outline-none ring-black focus:ring rounded-md border border-neutral-200";

  return (
    <div className="p-4">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg border border-neutral-200">
        <h1 className="text-2xl font-bold mb-6">Create New Buyer</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-gray-700"
              >
                Full Name*
              </label>
              <input
                id="fullName"
                {...register("fullName")}
                className={inputCLass}
              />
              {errors.fullName && (
                <p className="mt-2 text-sm text-red-600">
                  {errors.fullName.message}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  className={inputCLass}
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700"
                >
                  Phone*
                </label>
                <input
                  id="phone"
                  {...register("phone")}
                  className={inputCLass}
                />
                {errors.phone && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>
            <div>
              <label
                htmlFor="city"
                className="block text-sm font-medium text-gray-700"
              >
                City*
              </label>
              <select id="city" {...register("city")} className={inputCLass}>
                {citiesEnum.enumValues.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="propertyType"
                className="block text-sm font-medium text-gray-700"
              >
                Property Type*
              </label>
              <select
                id="propertyType"
                {...register("propertyType")}
                className={inputCLass}
              >
                {propertyTypeEnum.enumValues.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="bhk"
                className="block text-sm font-medium text-gray-700"
              >
                BHK
              </label>
              <select id="bhk" {...register("bhk")} className={inputCLass}>
                <option value="">N/A</option>
                {bhkEnum.enumValues.map((bhk) => (
                  <option key={bhk} value={bhk}>
                    {bhk}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="purpose"
                className="block text-sm font-medium text-gray-700"
              >
                Purpose*
              </label>
              <select
                id="purpose"
                {...register("purpose")}
                className={inputCLass}
              >
                {purposeEnum.enumValues.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="timeline"
                className="block text-sm font-medium text-gray-700"
              >
                Timeline
              </label>
              <select
                id="timeline"
                {...register("timeline")}
                className={inputCLass}
              >
                {timelineEnum.enumValues.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="budgetMin"
                  className="block text-sm font-medium text-gray-700"
                >
                  Min Budget
                </label>
                <input
                  id="budgetMin"
                  type="number"
                  {...register("budgetMin")}
                  className={inputCLass}
                />
              </div>
              <div>
                <label
                  htmlFor="budgetMax"
                  className="block text-sm font-medium text-gray-700"
                >
                  Max Budget
                </label>
                <input
                  id="budgetMax"
                  type="number"
                  {...register("budgetMax")}
                  className={inputCLass}
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="source"
                className="block text-sm font-medium text-gray-700"
              >
                Source
              </label>
              <select
                id="source"
                {...register("source")}
                className={inputCLass}
              >
                {sourceEnum.enumValues.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="status"
                className="block text-sm font-medium text-gray-700"
              >
                Status*
              </label>
              <select
                id="status"
                {...register("status")}
                className={inputCLass}
              >
                {statusEnum.enumValues.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="notes"
              className="block text-sm font-medium text-gray-700"
            >
              Notes
            </label>
            <textarea
              id="notes"
              {...register("notes")}
              rows={4}
              className={inputCLass}
            ></textarea>
          </div>

          <div className="flex justify-end">
            <Button type="submit">Create Buyer</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
