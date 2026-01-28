'use client';

import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactSection = () => {
  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    alert("Thank you for your message!");
  };

  return (
    <section id = "contact" className="max-w-5xl mx-auto bg-purple-100 py-12 px-8 mb-8 rounded-xl border border-gray-200 shadow">
      <div className="max-w-5xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Get In Touch</h2>
          <p className="text-gray-600 mt-4">
            Feel free to reach out!
          </p>
        </div>
        {/* Contact Info Cards and Form */}
        <div className="grid grid-rows-1 lg:grid-rows-1 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="flex items-start p-4 bg-gray-100 rounded-lg shadow">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-full">
                <Mail className="w-6 h-6" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold">Email</h3>
                <p className="text-gray-600">rmoudgil@umd.edu</p>
              </div>
            </div>
            <div className="flex items-start p-4 bg-gray-100 rounded-lg shadow">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-full">
                <Phone className="w-6 h-6" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold">Phone</h3>
                <p className="text-gray-600">+1 (240) 389-2157</p>
              </div>
            </div>
            <div className="flex items-start p-4 bg-gray-100 rounded-lg shadow">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-full">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold">Location</h3>
                <p className="text-gray-600">Washington Metropolitan Area</p>
              </div>
            </div>
          </div>
          {/* Contact Form */}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;