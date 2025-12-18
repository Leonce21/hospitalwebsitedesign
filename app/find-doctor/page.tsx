"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, MapPin, Star, Calendar } from "lucide-react"

export default function FindDoctorPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("")

  const specialties = [
    "All Specialties",
    "Cardiology",
    "Pediatrics",
    "Neurology",
    "Orthopedics",
    "Internal Medicine",
    "Surgery",
    "Oncology",
  ]

  const doctors = [
    {
      id: 1,
      name: "Dr. Michael Chen",
      specialty: "Cardiology",
      image: "/professional-portrait-of-black-american-male-cardi.jpg",
      rating: 4.9,
      reviews: 187,
      location: "Main Campus",
      bio: "Board-certified cardiologist with expertise in interventional cardiology and heart failure management.",
      education: "MD, Johns Hopkins University",
    },
    {
      id: 2,
      name: "Dr. Sarah Williams",
      specialty: "Pediatrics",
      image: "/professional-portrait-of-black-american-female-ped.jpg",
      rating: 5.0,
      reviews: 243,
      location: "Children's Center",
      bio: "Compassionate pediatrician specializing in developmental pediatrics and adolescent medicine.",
      education: "MD, Stanford University",
    },
    {
      id: 3,
      name: "Dr. James Rodriguez",
      specialty: "Neurology",
      image: "/professional-portrait-of-african-male-neurologist-.jpg",
      rating: 4.8,
      reviews: 156,
      location: "Neuroscience Center",
      bio: "Expert in stroke care, epilepsy treatment, and movement disorders with over 15 years experience.",
      education: "MD, Harvard Medical School",
    },
    {
      id: 4,
      name: "Dr. Emily Thompson",
      specialty: "Orthopedics",
      image: "/professional-portrait-of-black-american-female-ort.jpg",
      rating: 4.9,
      reviews: 201,
      location: "Sports Medicine Center",
      bio: "Orthopedic surgeon specializing in sports injuries, joint replacement, and arthroscopic surgery.",
      education: "MD, Mayo Clinic",
    },
    {
      id: 5,
      name: "Dr. David Park",
      specialty: "Internal Medicine",
      image: "/professional-portrait-of-african-male-internal-med.jpg",
      rating: 4.7,
      reviews: 178,
      location: "Primary Care Center",
      bio: "Internal medicine specialist focused on preventive care and chronic disease management.",
      education: "MD, UCLA School of Medicine",
    },
    {
      id: 6,
      name: "Dr. Lisa Anderson",
      specialty: "Oncology",
      image: "/professional-portrait-of-black-american-female-onc.jpg",
      rating: 5.0,
      reviews: 165,
      location: "Cancer Center",
      bio: "Medical oncologist with expertise in breast cancer, lung cancer, and personalized cancer care.",
      education: "MD, MD Anderson Cancer Center",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[350px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-800/90 z-10" />
        <img
          src="/diverse-team-of-black-american-and-african-doctors.jpg"
          alt="Our Doctors"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container mx-auto px-4 z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Find a Doctor</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-balance">
            Connect with our expert physicians across all specialties
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name, specialty, or condition..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900"
                />
              </div>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="px-6 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900 bg-white"
              >
                {specialties.map((specialty) => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
              <Button size="lg" className="md:w-auto">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Showing {doctors.length} doctors</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {doctors.map((doctor) => (
              <Card key={doctor.id} className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex flex-col sm:flex-row gap-6 p-6">
                  {/* Doctor Image */}
                  <div className="flex-shrink-0">
                    <div className="h-32 w-32 rounded-xl overflow-hidden mx-auto sm:mx-0">
                      <img
                        src={doctor.image || "/placeholder.svg"}
                        alt={doctor.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Doctor Info */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-1 text-gray-900">{doctor.name}</h3>
                    <div className="text-blue-600 font-medium mb-2">{doctor.specialty}</div>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        <span className="ml-1 font-bold text-gray-900">{doctor.rating}</span>
                      </div>
                      <span className="text-gray-600">({doctor.reviews} reviews)</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 mb-3 text-gray-700">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span>{doctor.location}</span>
                    </div>

                    {/* Bio */}
                    <p className="text-gray-700 mb-2 leading-relaxed text-sm">{doctor.bio}</p>
                    <p className="text-sm text-gray-600 mb-4">{doctor.education}</p>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button className="flex-1">
                        <Calendar className="mr-2 h-4 w-4" />
                        Book Appointment
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        View Profile
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Need Help Finding a Doctor?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Our patient care coordinators are available to help you find the right physician for your needs.
          </p>
          <Button size="lg">Call (555) 123-4567</Button>
        </div>
      </section>
    </div>
  )
}
