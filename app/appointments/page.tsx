"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, User, Phone } from "lucide-react"

export default function AppointmentsPage() {
  const [step, setStep] = useState(1)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-800/90 z-10" />
        <img
          src="/diverse_patients.svg?height=300&width=1920"
          alt="Book Appointment"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container mx-auto px-4 z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Book an Appointment</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-balance">
            Schedule your visit in just a few simple steps
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Progress Steps */}
            <div className="mb-12">
              <div className="flex items-center justify-between">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`h-12 w-12 rounded-full flex items-center justify-center font-bold ${step >= 1 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"}`}
                  >
                    1
                  </div>
                  <div className="text-sm mt-2 font-medium text-gray-700">Department</div>
                </div>
                <div className={`flex-1 h-1 ${step >= 2 ? "bg-blue-600" : "bg-gray-200"}`} />
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`h-12 w-12 rounded-full flex items-center justify-center font-bold ${step >= 2 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"}`}
                  >
                    2
                  </div>
                  <div className="text-sm mt-2 font-medium text-gray-700">Doctor</div>
                </div>
                <div className={`flex-1 h-1 ${step >= 3 ? "bg-blue-600" : "bg-gray-200"}`} />
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`h-12 w-12 rounded-full flex items-center justify-center font-bold ${step >= 3 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"}`}
                  >
                    3
                  </div>
                  <div className="text-sm mt-2 font-medium text-gray-700">Date & Time</div>
                </div>
                <div className={`flex-1 h-1 ${step >= 4 ? "bg-blue-600" : "bg-gray-200"}`} />
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`h-12 w-12 rounded-full flex items-center justify-center font-bold ${step >= 4 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"}`}
                  >
                    4
                  </div>
                  <div className="text-sm mt-2 font-medium text-gray-700">Your Info</div>
                </div>
              </div>
            </div>

            <Card className="p-8 border-none shadow-lg">
              {/* Step 1: Select Department */}
              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-gray-900">Select a Department</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      "Cardiology",
                      "Pediatrics",
                      "Neurology",
                      "Orthopedics",
                      "Internal Medicine",
                      "Surgery",
                      "Oncology",
                      "Emergency",
                    ].map((dept) => (
                      <button
                        key={dept}
                        onClick={() => setStep(2)}
                        className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all text-left"
                      >
                        <div className="font-semibold text-gray-900">{dept}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Select Doctor */}
              {step === 2 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-gray-900">Select a Doctor</h2>
                  <div className="space-y-4">
                    {["Dr. Michael Chen", "Dr. Sarah Williams", "Dr. James Rodriguez"].map((doctor) => (
                      <button
                        key={doctor}
                        onClick={() => setStep(3)}
                        className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all text-left flex items-center gap-4"
                      >
                        <User className="h-10 w-10 text-gray-400" />
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900">{doctor}</div>
                          <div className="text-sm text-gray-600">Available this week</div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <Button variant="outline" className="mt-6 bg-transparent" onClick={() => setStep(1)}>
                    Back
                  </Button>
                </div>
              )}

              {/* Step 3: Select Date & Time */}
              {step === 3 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-gray-900">Select Date & Time</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700">Preferred Date</label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700">Preferred Time</label>
                      <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900">
                        <option>9:00 AM</option>
                        <option>10:00 AM</option>
                        <option>11:00 AM</option>
                        <option>2:00 PM</option>
                        <option>3:00 PM</option>
                        <option>4:00 PM</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-6">
                    <Button variant="outline" onClick={() => setStep(2)}>
                      Back
                    </Button>
                    <Button onClick={() => setStep(4)}>Continue</Button>
                  </div>
                </div>
              )}

              {/* Step 4: Patient Information */}
              {step === 4 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-gray-900">Your Information</h2>
                  <div className="space-y-4">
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
                      <label className="block text-sm font-medium mb-2 text-gray-700">Reason for Visit</label>
                      <textarea
                        rows={4}
                        placeholder="Please describe your symptoms or reason for visit..."
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 mt-6">
                    <Button variant="outline" onClick={() => setStep(3)}>
                      Back
                    </Button>
                    <Button size="lg" className="flex-1">
                      <Calendar className="mr-2 h-5 w-5" />
                      Confirm Appointment
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">Prefer to Book by Phone?</h2>
            <p className="text-lg text-gray-600 mb-8">Call our appointment line and speak with a coordinator</p>
            <Button size="lg">
              <Phone className="mr-2 h-5 w-5" />
              Call (555) 123-4567
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
