"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

interface EnquiryFormProps {
  variant?: "home" | "enquire";
}

interface FormValues {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  travellingFrom: string;
  travellingTo: string;
  dateTime: string;
  returnJourney: "Yes" | "No" | "";
  privacyConsent: boolean;
  companyWebsite: string;
}

const INITIAL_VALUES: FormValues = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  travellingFrom: "",
  travellingTo: "",
  dateTime: "",
  returnJourney: "",
  privacyConsent: false,
  companyWebsite: "",
};

export function EnquiryForm({ variant = "home" }: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const isHome = variant === "home";
  const labelColor = isHome ? "text-[#606060]" : "text-[#121212]";
  const groupSpacing = isHome ? "mb-[35px]" : "mb-[39px]";
  const borderWidth = isHome ? "border-b-[3px]" : "border-b-[2px]";
  const submitClass = isHome
    ? "bg-[#1a7efb] hover:bg-[#1565d8] text-white"
    : "bg-[#EE7023] hover:bg-[#D16527] text-white";

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (!values.firstName.trim()) nextErrors.firstName = "This field is required";
    if (!values.lastName.trim()) nextErrors.lastName = "This field is required";
    if (!values.phone.trim()) nextErrors.phone = "This field is required";
    if (
      values.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address";
    }
    if (!values.travellingFrom.trim()) {
      nextErrors.travellingFrom = "This field is required";
    }
    if (!values.travellingTo.trim()) {
      nextErrors.travellingTo = "This field is required";
    }
    if (!values.dateTime.trim()) nextErrors.dateTime = "This field is required";
    if (!values.privacyConsent) {
      nextErrors.privacyConsent = "This field is required";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquire/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          submittedFrom: window.location.href,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<keyof FormValues, string>>;
      };

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(
          data.error ||
            "We could not send your enquiry right now. Please call 01924 806 407."
        );
        return;
      }

      setSubmittedName(values.firstName.trim());
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setServerError(
        "A network error occurred while submitting your enquiry. Please try again or call 01924 806 407."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedName !== null) {
    return (
      <div
        role="status"
        className="border border-[#C6C6C6] bg-white p-6 text-black shadow-sm"
      >
        <p className="ee-font-lora mb-4 text-[17px] font-medium text-[#121212]">
          Thank you {submittedName} for your message. We will get in touch with
          you shortly.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setSubmittedName(null)}
            className="ee-font-poppins border border-[#EE7023] bg-[#EE7023] px-5 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-white transition-colors hover:bg-transparent hover:text-[#EE7023]"
          >
            Send Another Enquiry
          </button>
          <Link
            href="/services/"
            className="ee-font-poppins text-[13px] font-semibold uppercase text-[#606060] underline hover:text-[#EE7023]"
          >
            View Our Services
          </Link>
        </div>
      </div>
    );
  }

  const inputBase = `w-full bg-transparent ${borderWidth} border-[#C6C6C6] px-1 py-2 text-[16px] font-normal text-[#121212] placeholder-[#999999] outline-none transition-colors focus:border-[#EE7023]`;

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`company_website_${variant}`}>Company Website</label>
        <input
          id={`company_website_${variant}`}
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.companyWebsite}
          onChange={(e) =>
            setValues((v) => ({ ...v, companyWebsite: e.target.value }))
          }
        />
      </div>

      {/* Name (First & Last) */}
      <div className={groupSpacing}>
        <p className={`ee-font-poppins mb-2 text-[16px] font-medium ${labelColor}`}>
          Name
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor={`first_name_${variant}`}
              className={`ee-font-poppins mb-1 block text-[14px] font-medium ${labelColor}`}
            >
              First Name <span className="text-[#EE7023]">*</span>
            </label>
            <input
              id={`first_name_${variant}`}
              name="firstName"
              type="text"
              required
              placeholder="First Name"
              value={values.firstName}
              onChange={(e) =>
                setValues((v) => ({ ...v, firstName: e.target.value }))
              }
              className={inputBase}
            />
            {errors.firstName && (
              <p className="mt-1 text-[13px] text-red-600">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`last_name_${variant}`}
              className={`ee-font-poppins mb-1 block text-[14px] font-medium ${labelColor}`}
            >
              Last Name <span className="text-[#EE7023]">*</span>
            </label>
            <input
              id={`last_name_${variant}`}
              name="lastName"
              type="text"
              required
              placeholder="Last Name"
              value={values.lastName}
              onChange={(e) =>
                setValues((v) => ({ ...v, lastName: e.target.value }))
              }
              className={inputBase}
            />
            {errors.lastName && (
              <p className="mt-1 text-[13px] text-red-600">{errors.lastName}</p>
            )}
          </div>
        </div>
      </div>

      {/* Phone/Mobile */}
      <div className={groupSpacing}>
        <label
          htmlFor={`phone_${variant}`}
          className={`ee-font-poppins mb-1 block text-[16px] font-medium ${labelColor}`}
        >
          Phone/Mobile <span className="text-[#EE7023]">*</span>
        </label>
        <input
          id={`phone_${variant}`}
          name="phone"
          type="tel"
          required
          placeholder="Phone/Mobile"
          value={values.phone}
          onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
          className={inputBase}
        />
        {errors.phone && (
          <p className="mt-1 text-[13px] text-red-600">{errors.phone}</p>
        )}
      </div>

      {/* Email */}
      <div className={groupSpacing}>
        <label
          htmlFor={`email_${variant}`}
          className={`ee-font-poppins mb-1 block text-[16px] font-medium ${labelColor}`}
        >
          Email
        </label>
        <input
          id={`email_${variant}`}
          name="email"
          type="email"
          placeholder="Email Address"
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          className={inputBase}
        />
        {errors.email && (
          <p className="mt-1 text-[13px] text-red-600">{errors.email}</p>
        )}
      </div>

      {/* Travelling from & Travelling to */}
      <div className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${groupSpacing}`}>
        <div>
          <label
            htmlFor={`from_${variant}`}
            className={`ee-font-poppins mb-1 block text-[16px] font-medium ${labelColor}`}
          >
            Travelling from <span className="text-[#EE7023]">*</span>
          </label>
          <input
            id={`from_${variant}`}
            name="travellingFrom"
            type="text"
            required
            placeholder="Pickup location"
            value={values.travellingFrom}
            onChange={(e) =>
              setValues((v) => ({ ...v, travellingFrom: e.target.value }))
            }
            className={inputBase}
          />
          {errors.travellingFrom && (
            <p className="mt-1 text-[13px] text-red-600">
              {errors.travellingFrom}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`to_${variant}`}
            className={`ee-font-poppins mb-1 block text-[16px] font-medium ${labelColor}`}
          >
            Travelling to <span className="text-[#EE7023]">*</span>
          </label>
          <input
            id={`to_${variant}`}
            name="travellingTo"
            type="text"
            required
            placeholder="Destination"
            value={values.travellingTo}
            onChange={(e) =>
              setValues((v) => ({ ...v, travellingTo: e.target.value }))
            }
            className={inputBase}
          />
          {errors.travellingTo && (
            <p className="mt-1 text-[13px] text-red-600">
              {errors.travellingTo}
            </p>
          )}
        </div>
      </div>

      {/* Date and Time & Return Journey */}
      <div className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${groupSpacing}`}>
        <div>
          <label
            htmlFor={`datetime_${variant}`}
            className={`ee-font-poppins mb-1 block text-[16px] font-medium ${labelColor}`}
          >
            Date and Time <span className="text-[#EE7023]">*</span>
          </label>
          <input
            id={`datetime_${variant}`}
            name="dateTime"
            type="datetime-local"
            required
            value={values.dateTime}
            onChange={(e) =>
              setValues((v) => ({ ...v, dateTime: e.target.value }))
            }
            className={inputBase}
          />
          {errors.dateTime && (
            <p className="mt-1 text-[13px] text-red-600">{errors.dateTime}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`return_${variant}`}
            className={`ee-font-poppins mb-1 block text-[16px] font-medium ${labelColor}`}
          >
            Return Journey
          </label>
          <select
            id={`return_${variant}`}
            name="returnJourney"
            value={values.returnJourney}
            onChange={(e) =>
              setValues((v) => ({
                ...v,
                returnJourney: e.target.value as "Yes" | "No" | "",
              }))
            }
            className={inputBase}
          >
            <option value="">- Select -</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="mb-6">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={values.privacyConsent}
            onChange={(e) =>
              setValues((v) => ({ ...v, privacyConsent: e.target.checked }))
            }
            className="mt-1 h-4 w-4 accent-[#EE7023]"
          />
          <span className="ee-font-lora text-[15px] font-normal text-[#606060]">
            I have read and agree to the{" "}
            <Link
              href="/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#EE7023] underline hover:text-[#121212]"
            >
              Privacy Policy
            </Link>{" "}
            <span className="text-[#EE7023]">*</span>
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="mt-1 text-[13px] text-red-600">
            {errors.privacyConsent}
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-5 border border-red-400 bg-red-50 px-4 py-3 text-[14px] text-red-700"
        >
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className={`ee-font-poppins cursor-pointer px-[30px] py-[14px] text-[16px] font-bold uppercase leading-[1.1em] transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${submitClass}`}
      >
        {submitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
