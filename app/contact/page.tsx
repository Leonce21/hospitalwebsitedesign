"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-800/90 z-10" />
        <img
          src="/contact-hero-image.svg" // Updated hero image to show Black American and African medical receptionist
          alt="Contact Us"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container mx-auto px-4 z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-balance">
            We're here to help you with all your healthcare needs
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="p-6 text-center border-none shadow-lg">
              <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900">Main Line</h3>
              <p className="text-gray-700 mb-1">(555) 123-4567</p>
              <p className="text-sm text-gray-600">Mon-Fri, 8 AM - 6 PM</p>
            </Card>

            <Card className="p-6 text-center border-none shadow-lg">
              <div className="h-16 w-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900">Emergency</h3>
              <p className="text-gray-700 mb-1">911</p>
              <p className="text-sm text-gray-600">24/7 Available</p>
            </Card>

            <Card className="p-6 text-center border-none shadow-lg">
              <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900">Email</h3>
              <p className="text-gray-700 mb-1 break-all">info@harmonygeneral.com</p>
              <p className="text-sm text-gray-600">Response in 24 hours</p>
            </Card>

            <Card className="p-6 text-center border-none shadow-lg">
              <div className="h-16 w-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900">Location</h3>
              <p className="text-gray-700 mb-1">123 Medical Center Dr</p>
              <p className="text-sm text-gray-600">Harmony City, HC 12345</p>
            </Card>
          </div>

          {/* Contact Form & Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="p-8 border-none shadow-lg">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Send Us a Message</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">First Name</label>
                    <input
                      type="text"
                      placeholder="John"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Email</label>
                  <input
                    type="email"
                    placeholder="john.doe@example.com"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Phone</label>
                  <input
                    type="tel"
                    placeholder="(555) 123-4567"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Subject</label>
                  <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900">
                    <option>General Inquiry</option>
                    <option>Appointment Question</option>
                    <option>Billing Question</option>
                    <option>Medical Records</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Message</label>
                  <textarea
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900"
                  />
                </div>

                <Button size="lg" className="w-full">
                  <Send className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </form>
            </Card>

            {/* Map & Hours */}
            <div className="space-y-6">
              <Card className="p-0 border-none shadow-lg overflow-hidden">
                <div className="h-80 bg-gray-200 relative">
                  <img
                    src="/hospital-location-map.svg" // Updated map placeholder to show hospital location
                    alt="Hospital Location Map"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white px-6 py-3 rounded-full shadow-lg">
                      <MapPin className="h-6 w-6 text-blue-600 inline mr-2" />
                      <span className="font-semibold text-gray-900">We're Here</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Harmony General Hospital</h3>
                  <p className="text-gray-700">123 Medical Center Drive</p>
                  <p className="text-gray-700 mb-4">Harmony City, HC 12345</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Get Directions
                  </Button>
                </div>
              </Card>

              <Card className="p-6 border-none shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Hours of Operation</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Emergency Department:</span>
                    <span className="font-semibold text-gray-900">24/7</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Main Hospital:</span>
                    <span className="font-semibold text-gray-900">24/7</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Outpatient Clinics:</span>
                    <span className="font-semibold text-gray-900">8 AM - 6 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Pharmacy:</span>
                    <span className="font-semibold text-gray-900">8 AM - 8 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Cafeteria:</span>
                    <span className="font-semibold text-gray-900">6 AM - 10 PM</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Department Contacts */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Department Contacts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="p-6 border-none shadow-lg">
              <h3 className="text-lg font-bold mb-3 text-gray-900">Appointments</h3>
              <p className="text-gray-700 mb-2">(555) 123-4567</p>
              <p className="text-sm text-gray-600">Schedule or modify appointments</p>
            </Card>

            <Card className="p-6 border-none shadow-lg">
              <h3 className="text-lg font-bold mb-3 text-gray-900">Billing</h3>
              <p className="text-gray-700 mb-2">(555) 123-4568</p>
              <p className="text-sm text-gray-600">Questions about your bill</p>
            </Card>

            <Card className="p-6 border-none shadow-lg">
              <h3 className="text-lg font-bold mb-3 text-gray-900">Medical Records</h3>
              <p className="text-gray-700 mb-2">(555) 123-4569</p>
              <p className="text-sm text-gray-600">Request medical records</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="py-12 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">In Case of Emergency</h2>
          <p className="text-lg mb-4">Call 911 or visit our Emergency Department immediately</p>
          <p className="text-sm opacity-90">Our emergency team is available 24 hours a day, 7 days a week</p>
        </div>
      </section>
    </div>
  )
}
