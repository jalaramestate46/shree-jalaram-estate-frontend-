import React, { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiClock, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import { toast } from "react-toastify";
import Service from "@/service/service";

const api = new Service();

const defaultContactInfo = {
  email: "shreejalarmestateagency@gmail.com",
  phone: "+91 98980 82218",
  address: "117, Mahalaxmi Square, Near L.P Savani Circle, Adajan, Surat, Gujarat 395009",
};

const ContactUs = () => {
  const [contactInfo, setContactInfo] = useState(defaultContactInfo);
  const [isLoadingContactInfo, setIsLoadingContactInfo] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadContactInfo = async () => {
      try {
        const response = await api.get("/content/contact");
        const data = response?.data || response;

        if (isMounted && data) {
          setContactInfo({
            email: String(data.email || defaultContactInfo.email),
            phone: String(data.phone || defaultContactInfo.phone),
            address: String(data.address || defaultContactInfo.address),
          });
        }
      } catch {
        if (isMounted) {
          setContactInfo(defaultContactInfo);
        }
      } finally {
        if (isMounted) {
          setIsLoadingContactInfo(false);
        }
      }
    };

    loadContactInfo();

    return () => {
      isMounted = false;
    };
  }, []);

  const mailHref = `mailto:${contactInfo.email}`;
  const phoneHref = `tel:${contactInfo.phone.replace(/\s+/g, "")}`;
  const displayedAddress = isLoadingContactInfo
    ? defaultContactInfo.address
    : contactInfo.address;
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    displayedAddress
  )}&output=embed`;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Please enter your name");
      return false;
    }

    if (!/^\d{10}$/.test(formData.mobile.replace(/\D/g, ""))) {
      toast.error("Please enter a valid 10-digit mobile number");
      return false;
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return false;
    }

    if (!formData.message.trim()) {
      toast.error("Please enter your message");
      return false;
    }

    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await api.post("/inquiries", {
        type: "contact",
        name: formData.name,
        mobile: formData.mobile,
        email: formData.email,
        message: formData.message,
        consent: true,
      });
      toast.success("Inquiry submitted successfully");

      setFormData({
        name: "",
        mobile: "",
        email: "",
        message: "",
      });
    } catch {
      toast.error("Unable to submit inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f6f1] pb-20">
      <section className="relative isolate overflow-hidden bg-[#1e2c1d] py-14 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10"
        />
        <div className="page-container relative z-10 max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9e3c2]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b8ce79]" />
            Contact Us · Adajan, Surat
          </span>
          <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Let&apos;s discuss your{" "}
            <span className="italic font-medium text-[#c7d99a]">next property.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
            Whether you want to schedule a site visit, verify plot documentation,
            or explore residential and commercial options in Surat, our advisors
            are ready to help.
          </p>
        </div>
      </section>

      <div className="page-container max-w-6xl pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Contact Information Column */}
          <div className="flex flex-col justify-between gap-6 rounded-[2rem] bg-[#263624] p-7 text-white shadow-[0_24px_65px_rgba(38,54,36,0.14)] sm:p-9">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c7d99a]">
                Direct Channels
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                Reach Shree Jalaram
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/75">
                Speak directly with our Surat property specialists or drop by our
                Adajan office.
              </p>

              <div className="mt-8 space-y-5">
                <a
                  href={phoneHref}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition hover:border-[#a6c85c]/50 hover:bg-white/[0.09]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#a6c85c]/20 text-[#c7d99a]">
                    <FiPhone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                      Call Us
                    </p>
                    <p className="mt-1 text-lg font-semibold text-white">
                      {isLoadingContactInfo ? defaultContactInfo.phone : contactInfo.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={mailHref}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition hover:border-[#a6c85c]/50 hover:bg-white/[0.09]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#a6c85c]/20 text-[#c7d99a]">
                    <FiMail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                      Email Us
                    </p>
                    <p className="mt-1 break-all text-base font-semibold text-white">
                      {isLoadingContactInfo ? defaultContactInfo.email : contactInfo.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#a6c85c]/20 text-[#c7d99a]">
                    <FiMapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                      Visit Our Office
                    </p>
                    <p className="mt-1 text-sm leading-6 text-white/85">
                      {displayedAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#a6c85c]/20 text-[#c7d99a]">
                    <FiClock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                      Office Hours
                    </p>
                    <p className="mt-1 text-sm text-white/85">
                      Mon &ndash; Sat: 10:00 AM &ndash; 7:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919898082218"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#1ebe57]"
            >
              <FaWhatsapp className="h-5 w-5" />
              Chat Instantly on WhatsApp
            </a>
          </div>

          {/* Inquiry Form Column */}
          <div className="rounded-[2rem] border border-[#e6e8df] bg-white p-7 shadow-[0_24px_65px_rgba(38,54,36,0.06)] sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#718352]">
              Send an Inquiry
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#263624]">
              Request a Callback
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#5b6557]">
              Share your requirements below and our advisory team will respond
              promptly with curated options.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-[#263624]">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="mt-2 w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-4 py-3 text-sm text-[#263624] placeholder:text-[#869081] transition focus:border-[#718352] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#718352]/10"
                  disabled={isSubmitting}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-mobile" className="block text-sm font-semibold text-[#263624]">
                    Mobile Number *
                  </label>
                  <input
                    id="contact-mobile"
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className="mt-2 w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-4 py-3 text-sm text-[#263624] placeholder:text-[#869081] transition focus:border-[#718352] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#718352]/10"
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-[#263624]">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-4 py-3 text-sm text-[#263624] placeholder:text-[#869081] transition focus:border-[#718352] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#718352]/10"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-[#263624]">
                  How Can We Help? *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your preferred area, property type, or budget..."
                  rows="5"
                  className="mt-2 w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-4 py-3 text-sm text-[#263624] placeholder:text-[#869081] transition focus:border-[#718352] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#718352]/10"
                  disabled={isSubmitting}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#354632] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#354632]/15 transition hover:-translate-y-0.5 hover:bg-[#263624] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FiSend className="h-4 w-4" />
                {isSubmitting ? "Submitting Inquiry..." : "Submit Inquiry"}
              </button>
            </form>
          </div>
        </div>

        {/* Embedded Office Map */}
        <div className="mt-10 overflow-hidden rounded-[2rem] border border-[#e6e8df] bg-white p-3 shadow-[0_18px_50px_rgba(38,54,36,0.05)] sm:p-4">
          <iframe
            title="Shree Jalaram Estate Agency Office Location"
            src={mapEmbedUrl}
            className="h-[280px] w-full rounded-[1.4rem] sm:h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </main>
  );
};

export default ContactUs;
