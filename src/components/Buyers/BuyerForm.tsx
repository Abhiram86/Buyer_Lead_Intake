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
import { LoaderCircle } from "lucide-react";

export const buyerSchema = z
  .object({
    fullName: z.string().min(2, "Atleast 2 characters required"),
    email: z.email("Invalid email address").optional().or(z.literal("")),
    phone: z
      .string()
      .min(10, "Phone number is having less than 10 digits")
      .max(15, "Phone number is having more than 15 digits"),
    city: z.enum(citiesEnum.enumValues),
    propertyType: z.enum(propertyTypeEnum.enumValues),
    bhk: z.preprocess((val) => {
      if (val === "" || val === undefined || val === null) return undefined; // 👈 allow empty
      return String(val);
    }, z.enum(bhkEnum.enumValues.map((v) => v.toString())).optional()),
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
    ownerId: z.string("Owner ID is required."),
  })
  .superRefine((data, ctx) => {
    if (data.budgetMin && data.budgetMax) {
      if (data.budgetMin > data.budgetMax) {
        ctx.addIssue({
          code: "custom",
          message: "Budget min should be less than budget max",
          path: ["budgetMin"],
        });
      }
    }
    if (
      (data.propertyType === "Apartment" || data.propertyType === "Villa") &&
      !data.bhk
    ) {
      ctx.addIssue({
        code: "custom",
        message: "BHK is required for Apartment or Villa",
        path: ["bhk"],
      });
    }
  });

export type BuyerFields = z.infer<typeof buyerSchema>;

interface BuyerFormProps {
  loading: boolean;
  defaultValues?: Partial<BuyerFields>;
  onSubmit: (data: BuyerFields) => void;
  isViewMode?: boolean;
  buttonText?: string;
}

export default function BuyerForm({
  loading,
  defaultValues,
  onSubmit,
  isViewMode = false,
  buttonText = "Submit",
}: BuyerFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BuyerFields>({
    resolver: zodResolver(buyerSchema),
    defaultValues,
  });

  const inputCLass =
    "w-full px-2 py-1 focus:outline-none ring-black focus:ring rounded-md border border-neutral-200 disabled:bg-neutral-100";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <input type="hidden" {...register("ownerId")} />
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
            disabled={isViewMode}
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
              disabled={isViewMode}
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
              disabled={isViewMode}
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
          <select
            id="city"
            {...register("city")}
            className={inputCLass}
            disabled={isViewMode}
          >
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
            disabled={isViewMode}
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
          <select
            id="bhk"
            {...register("bhk")}
            className={inputCLass}
            disabled={isViewMode}
          >
            <option value="">N/A</option>
            {bhkEnum.enumValues.map((bhk) => (
              <option key={bhk} value={bhk}>
                {bhk}
              </option>
            ))}
          </select>
          {errors.bhk && (
            <p className="mt-2 text-sm text-red-600">{errors.bhk.message}</p>
          )}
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
            disabled={isViewMode}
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
            disabled={isViewMode}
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
              disabled={isViewMode}
            />
            {errors.budgetMin && (
              <p className="mt-2 text-sm text-red-600">
                {errors.budgetMin.message}
              </p>
            )}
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
              disabled={isViewMode}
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
            disabled={isViewMode}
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
            disabled={isViewMode}
          >
            {statusEnum.enumValues.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="tags"
            className="block text-sm font-medium text-gray-700"
          >
            Tags
          </label>
          <input
            id="tags"
            type="text"
            {...register("tags")}
            className={inputCLass}
            disabled={isViewMode}
          />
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
          disabled={isViewMode}
        ></textarea>
      </div>

      {!isViewMode && (
        <div className="flex justify-end">
          <Button
            className="flex disabled:bg-neutral-600 items-center gap-2"
            disabled={loading}
            type="submit"
          >
            <p>{buttonText}</p>
            {loading && <LoaderCircle className="animate-spin" size={16} />}
          </Button>
        </div>
      )}
    </form>
  );
}
