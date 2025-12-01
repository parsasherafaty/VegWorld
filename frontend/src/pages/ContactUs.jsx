import React, { useState } from "react";
import { MailIcon, PhoneIcon, LocationMarkerIcon } from "@heroicons/react/outline";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit logic (e.g., to backend/email API)
    console.log(formData);
    setSubmitted(true);
  };

  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 bg-white shadow-xl rounded-lg overflow-hidden">
        {/* Left: Contact Info */}
        <div className="bg-green-700 text-white p-10 space-y-6">
          <h2 className="text-3xl font-bold">Get in Touch</h2>
          <p className="text-green-100">
            We'd love to hear from you! Fill out the form and we'll get back to you shortly.
          </p>
          <div className="flex items-start space-x-4">
            <MailIcon className="w-6 h-6" />
            <div>
              <p className="text-sm">Email</p>
              <p className="font-medium">support@example.com</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <PhoneIcon className="w-6 h-6" />
            <div>
              <p className="text-sm">Phone</p>
              <p className="font-medium">+1 234 567 890</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <LocationMarkerIcon className="w-6 h-6" />
            <div>
              <p className="text-sm">Location</p>
              <p className="font-medium">123 Main Street, New York, NY</p>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="p-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Form</h2>
          {submitted ? (
            <div className="text-green-600 font-medium">Message sent successfully!</div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  name="name"
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  name="message"
                  rows="4"
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                  required
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-700 text-white py-2 px-4 rounded-md hover:bg-green-800 transition"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactUs;


