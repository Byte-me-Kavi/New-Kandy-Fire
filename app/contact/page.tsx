"use client";

import { useState, useRef } from "react";
import Script from "next/script";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Building2,
  CheckCircle2,
  AlertCircle,
  Siren,
} from "lucide-react";
import { PageHeader } from "../components/ui";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[0-9\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
  };

  const validateForm = (formData: FormData) => {
    const newErrors: { [key: string]: string } = {};

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;
    const hCaptchaResponse = formData.get("h-captcha-response") as string;

    if (!name || name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters long";
    }

    if (!email || !validateEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!phone || !validatePhone(phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!subject) {
      newErrors.subject = "Please select a subject";
    }

    if (!message || message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    }

    if (!hCaptchaResponse) {
      newErrors.captcha = "Please complete the captcha verification";
    }

    return newErrors;
  };

  const focusFirstError = (validationErrors: { [key: string]: string }) => {
    if (validationErrors.name) {
      nameRef.current?.focus();
    } else if (validationErrors.email) {
      emailRef.current?.focus();
    } else if (validationErrors.phone) {
      phoneRef.current?.focus();
    } else if (validationErrors.subject) {
      subjectRef.current?.focus();
    } else if (validationErrors.message) {
      messageRef.current?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrors({});

    const form = e.currentTarget;
    const formData = new FormData(form);

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      focusFirstError(validationErrors);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus("success");
        form.reset();
        setTimeout(() => setSubmitStatus("idle"), 5000);
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };


  const inputClass = (hasError?: string) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-zinc-500 outline-none transition-[border-color,box-shadow] focus:ring-4 ${
      hasError
        ? "border-brand focus:border-brand focus:ring-brand/15"
        : "border-zinc-300 hover:border-zinc-400 focus:border-ink focus:ring-ink/10"
    }`;

  const labelClass = "block text-sm font-medium text-ink";

  const fieldError = (id: string, message?: string) =>
    message ? (
      <p id={id} className="mt-1.5 text-sm text-brand-dark">
        {message}
      </p>
    ) : null;

  return (
    <>
      <PageHeader
        crumb="Contact"
        title="Contact Us"
        description="Get in touch for fire safety consultation, emergency service or project inquiries"
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          {/* Details */}
          <aside className="lg:col-span-5">
            <dl className="divide-y divide-line border-y border-line">
              <div className="flex gap-4 py-6">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.75} />
                <div>
                  <dt className="text-sm text-muted">Email Address</dt>
                  <dd className="mt-1">
                    <a
                      href="mailto:info@newkandyfire.lk"
                      className="break-all text-lg font-medium text-ink transition-colors hover:text-brand"
                    >
                      info@newkandyfire.lk
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex gap-4 py-6">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.75} />
                <div>
                  <dt className="text-sm text-muted">Phone Numbers</dt>
                  <dd className="mt-1 space-y-0.5">
                    {[
                      ["tel:+94771202777", "077 120 2777"],
                      ["tel:+94771202778", "077 120 2778"],
                      ["tel:+94717722626", "071 772 2626"],
                    ].map(([href, label]) => (
                      <a
                        key={href}
                        href={href}
                        className="block text-lg font-medium text-ink transition-colors hover:text-brand"
                      >
                        {label}
                      </a>
                    ))}
                  </dd>
                </div>
              </div>

              <div className="flex gap-4 py-6">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.75} />
                <div>
                  <dt className="text-sm text-muted">Office Address</dt>
                  <dd className="mt-1 text-lg font-medium text-ink">
                    335 A, Seelananda Mawatha, Kadangama, Kadugannawa
                  </dd>
                </div>
              </div>

              <div className="flex gap-4 py-6">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.75} />
                <div>
                  <dt className="text-sm text-muted">Registration Number</dt>
                  <dd className="mt-1 text-lg font-medium text-ink">
                    මපස / ප්‍රාලේ / යනු / 6110
                  </dd>
                </div>
              </div>

              <div className="flex gap-4 py-6">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.75} />
                <div className="flex-1">
                  <dt className="text-sm text-muted">Business Hours</dt>
                  <dd className="mt-2 space-y-1.5 text-[15px]">
                    <div className="flex justify-between gap-4">
                      <span className="text-ink">Monday - Friday</span>
                      <span className="text-muted">8:00 AM - 5:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-ink">Saturday</span>
                      <span className="text-muted">9:00 AM - 1:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-ink">Sunday</span>
                      <span className="font-medium text-brand">Closed</span>
                    </div>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 flex gap-4 rounded-xl bg-brand-soft p-5">
              <Siren className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.75} />
              <div>
                <p className="font-semibold text-ink">Emergency Service</p>
                <p className="mt-0.5 text-[15px] text-ink-soft">
                  Available 24/7 for urgent fire safety issues
                </p>
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(23,24,26,0.04)] md:p-10">
              <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                Send Us a Message
              </h2>
              <p className="mt-2 text-muted">
                Fill out the form below and we&apos;ll get back to you as soon
                as possible.
              </p>

              <form noValidate onSubmit={handleSubmit} className="mt-8 space-y-5">
                {/* Web3Forms Access Key */}
                <input
                  type="hidden"
                  name="access_key"
                  value="b97939ea-81c4-4ecf-b719-93bc130efc62"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Full Name <span className="text-brand">*</span>
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        ref={nameRef}
                        required
                        autoComplete="name"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={inputClass(errors.name)}
                        placeholder="Kavindu Bandara"
                      />
                    </div>
                    {fieldError("name-error", errors.name)}
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email Address <span className="text-brand">*</span>
                    </label>
                    <div className="mt-2">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        ref={emailRef}
                        required
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={inputClass(errors.email)}
                        placeholder="email@example.com"
                      />
                    </div>
                    {fieldError("email-error", errors.email)}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone Number <span className="text-brand">*</span>
                    </label>
                    <div className="mt-2">
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        ref={phoneRef}
                        required
                        autoComplete="tel"
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        className={inputClass(errors.phone)}
                        placeholder="077 123 4567"
                      />
                    </div>
                    {fieldError("phone-error", errors.phone)}
                  </div>

                  <div>
                    <label htmlFor="company" className={labelClass}>
                      Company Name
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        id="company"
                        name="company"
                        autoComplete="organization"
                        className={inputClass()}
                        placeholder="Your Company"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className={labelClass}>
                    Subject <span className="text-brand">*</span>
                  </label>
                  <div className="mt-2">
                    <select
                      id="subject"
                      name="subject"
                      ref={subjectRef}
                      required
                      aria-invalid={!!errors.subject}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                      className={inputClass(errors.subject)}
                    >
                      <option value="">Select a subject</option>
                      <option value="quote">Request a Quote</option>
                      <option value="installation">Fire System Installation</option>
                      <option value="maintenance">Maintenance Service</option>
                      <option value="training">Training Programs</option>
                      <option value="inspection">Fire Safety Inspection</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>
                  {fieldError("subject-error", errors.subject)}
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>
                    Message <span className="text-brand">*</span>
                  </label>
                  <div className="mt-2">
                    <textarea
                      id="message"
                      name="message"
                      ref={messageRef}
                      required
                      rows={5}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={`${inputClass(errors.message)} resize-y`}
                      placeholder="Tell us about your fire safety needs..."
                    />
                  </div>
                  {fieldError("message-error", errors.message)}
                </div>

                {/* hCaptcha */}
                <div>
                  <div className="h-captcha" data-captcha="true"></div>
                  {fieldError("captcha-error", errors.captcha)}
                </div>

                {submitStatus === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-[15px] text-emerald-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" strokeWidth={1.75} />
                    Message sent successfully! We&apos;ll get back to you soon.
                  </div>
                )}

                {submitStatus === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-lg border border-brand/30 bg-brand-soft p-4 text-[15px] text-brand-dark"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} />
                    Failed to send message. Please try again or contact us
                    directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-brand-dark active:translate-y-px disabled:cursor-not-allowed disabled:bg-zinc-400 sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" strokeWidth={2} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="border-t border-line bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-ink">
                Find Us
              </h2>
              <p className="mt-2 text-lg text-muted">
                Visit us at our office or call for directions
              </p>
            </div>
            <p className="text-[15px] text-ink-soft">
              335 A, Seelananda Mawatha, Kadangama, Kadugannawa, Sri Lanka
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-line bg-white">
            <iframe
              title="New Kandy Fire office location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.2!2d80.5288!3d7.2571!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTUnMjUuNiJOIDgwwrAzMSc0My43IkU!5e0!3m2!1sen!2slk!4v1234567890"
              width="100%"
              height="440"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[440px] w-full grayscale-[35%]"
            />
          </div>
        </div>
      </section>

      {/* Load Web3Forms and hCaptcha scripts */}
      <Script
        src="https://web3forms.com/client/script.js"
        strategy="lazyOnload"
      />
    </>
  );
}
