import React, { useState } from "react";
import { toast } from "react-toastify";
import Service from "@/service/service";

const api = new Service();

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    message: "",
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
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

    if (!formData.consent) {
      toast.error("Please accept consent to continue");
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
        consent: formData.consent,
      });
      toast.success("Inquiry submitted successfully");

      setFormData({
        name: "",
        mobile: "",
        email: "",
        message: "",
        consent: false,
      });
    } catch (error) {
      toast.error("Unable to submit inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="page-container max-w-6xl">
        <div className="rounded-3xl bg-slate-100 p-6 sm:p-7 lg:p-8">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Contact Shree Jalaram Estate Agency</h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Whether you have inquiries about our properties, need assistance,
                or want to schedule a visit, our team is ready to help.
              </p>

              <div className="mt-7 space-y-5 text-slate-800">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">Chat with us</h3>
                  <a
                    href="mailto:shreejalaramestateagency@gmail.com"
                    className="mt-2 inline-block text-xl font-semibold text-blue-600 underline decoration-blue-300 underline-offset-4 transition hover:text-blue-700"
                  >
                    shreejalaramestateagency@gmail.com
                  </a>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">Call us</h3>
                  <a
                    href="tel:+919898082218"
                    className="mt-2 inline-block text-xl font-semibold text-blue-600 underline decoration-blue-300 underline-offset-4 transition hover:text-blue-700"
                  >
                    +91 98980 82218
                  </a>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">Visit us</h3>
                  <p className="mt-2 max-w-2xl text-lg leading-relaxed text-slate-700 sm:text-xl">
                    117, Mahalaxmi Square, Near L.P Savani Circle, Adajan,
                    Surat, Gujarat 395009
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#dfeaf3] p-5 shadow-sm sm:p-6">
              <h3 className="text-3xl font-bold text-slate-900 sm:text-4xl">Send Inquiry</h3>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  disabled={isSubmitting}
                />

                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Mobile Number"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  disabled={isSubmitting}
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  disabled={isSubmitting}
                />

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows="4"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  disabled={isSubmitting}
                />

                <label className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    disabled={isSubmitting}
                  />
                  I agree to be contacted by Shree Jalaram Estate Agency.
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-2xl bg-blue-600 px-6 py-3 text-xl font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
