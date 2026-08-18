"use client";

import React, { useState } from "react";
import { Input } from "../ui/Input";
import { Textarea } from "../ui/Textarea";
import { Select } from "../ui/Select";
import { Button } from "../ui/Button";

export type FormState = "idle" | "submitting" | "success" | "error";

export const FranchiseForm: React.FC = () => {
  const [status, setStatus] = useState<FormState>("idle");
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    city: "",
    investmentRange: "SELECT APPROXIMATE RANGE",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    // Simulate clean form submission abstraction submitFranchiseEnquiry(data)
    setTimeout(() => {
      setStatus("success");
    }, 1200);
  };

  if (status === "success") {
    return (
      <div className="bg-[#FCC500] border border-black/10 rounded-3xl p-8 sm:p-12 text-black space-y-4 shadow-sm">
        <span className="inline-block bg-black text-white text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-md">
          ENQUIRY RECEIVED
        </span>
        <h3 className="text-3xl sm:text-4xl font-extrabold uppercase leading-none">
          THANK YOU FOR YOUR INTEREST.
        </h3>
        <p className="text-base font-medium">
          Our team will review your franchise request and get in touch with you shortly.
        </p>
        <div className="pt-4">
          <Button
            variant="black"
            onClick={() => {
              setStatus("idle");
              setFormData({
                fullName: "",
                phoneNumber: "",
                email: "",
                city: "",
                investmentRange: "SELECT APPROXIMATE RANGE",
                message: "",
              });
            }}
          >
            SUBMIT ANOTHER ENQUIRY
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-black/10 p-6 sm:p-10 space-y-6 rounded-3xl shadow-sm"
    >
      <Input
        label="FULL NAME"
        placeholder="Enter your full name"
        required
        value={formData.fullName}
        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
      />

      <Input
        label="PHONE NUMBER"
        type="tel"
        placeholder="Enter your phone number"
        required
        value={formData.phoneNumber}
        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
      />

      <Input
        label="EMAIL ADDRESS"
        type="email"
        placeholder="Enter your email address"
        required
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />

      <Input
        label="CITY / LOCATION"
        placeholder="Where would you like to open?"
        required
        value={formData.city}
        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
      />

      <Select
        label="INVESTMENT RANGE"
        options={[
          { value: "SELECT APPROXIMATE RANGE", label: "Select an approximate range" },
          { value: "₹10L - ₹20L", label: "₹10 Lakhs – ₹20 Lakhs" },
          { value: "₹20L - ₹35L", label: "₹20 Lakhs – ₹35 Lakhs" },
          { value: "₹35L+", label: "₹35 Lakhs+" },
        ]}
        value={formData.investmentRange}
        onChange={(e) =>
          setFormData({ ...formData, investmentRange: e.target.value })
        }
      />

      <Textarea
        label="MESSAGE / ABOUT YOUR PLAN"
        placeholder="Tell us about your location, experience or anything else you would like us to know."
        rows={4}
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
      />

      <div className="pt-2">
        <Button
          type="submit"
          variant="black"
          showArrow
          loading={status === "submitting"}
          className="w-full py-4 text-center justify-center"
        >
          SUBMIT FRANCHISE ENQUIRY
        </Button>
      </div>
    </form>
  );
};
