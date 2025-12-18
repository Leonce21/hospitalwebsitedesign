import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Activity, Baby, Brain, Bone, Eye, Ear, Scissors, Pill, Syringe, Stethoscope, Users } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: Heart,
      name: "Cardiology",
      description:
        "Comprehensive heart care including diagnostics, interventional procedures, and cardiac rehabilitation.",
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      icon: Activity,
      name: "Emergency Medicine",
      description: "24/7 emergency services with rapid response teams and state-of-the-art trauma care.",
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      icon: Baby,
      name: "Pediatrics",
      description: "Specialized care for infants, children, and adolescents from birth through age 18.",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: Brain,
      name: "Neurology",
      description: "Expert diagnosis and treatment of brain, spine, and nervous system disorders.",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      icon: Bone,
      name: "Orthopedics",
      description: "Comprehensive bone, joint, and musculoskeletal care including sports medicine.",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: Stethoscope,
      name: "Internal Medicine",
      description: "Primary care and management of chronic conditions for adult patients.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: Scissors,
      name: "General Surgery",
      description: "Advanced surgical procedures including minimally invasive and robotic surgery.",
      color: "text-gray-600",
      bgColor: "bg-gray-50",
    },
    {
      icon: Users,
      name: "Oncology",
      description: "Comprehensive cancer care with advanced treatment options and support services.",
      color: "text-pink-500",
      bgColor: "bg-pink-50",
    },
    {
      icon: Eye,
      name: "Ophthalmology",
      description: "Complete eye care including cataract surgery, LASIK, and vision therapy.",
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
    },
    {
      icon: Ear,
      name: "ENT",
      description: "Ear, nose, and throat care for all ages with advanced diagnostic capabilities.",
      color: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      icon: Pill,
      name: "Pharmacy",
      description: "Full-service pharmacy with prescription management and medication counseling.",
      color: "text-teal-500",
      bgColor: "bg-teal-50",
    },
    {
      icon: Syringe,
      name: "Laboratory Services",
      description: "Advanced diagnostic testing with rapid results and accurate analysis.",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-800/90 z-10" />
        <img
          src="/diverse-medical-services.jpg" // Updated hero image to show Black American and African medical services
          alt="Medical Services"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container mx-auto px-4 z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Our Services</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-balance">
            Comprehensive medical care across all specialties
          </p>
        </div>
      </section>

      {/* Search/Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search for a service or department..."
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-900"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.name} className="p-6 border-none shadow-lg hover:shadow-xl transition-shadow">
                  <div className={`h-16 w-16 rounded-xl ${service.bgColor} flex items-center justify-center mb-4`}>
                    <Icon className={`h-8 w-8 ${service.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.name}</h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">{service.description}</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Learn More
                  </Button>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Service Detail */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Advanced Cardiac Care Center</h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Our state-of-the-art Cardiac Care Center offers comprehensive heart care with the latest diagnostic
                  and treatment technologies.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-green-600" />
                    </div>
                    <span className="text-gray-700">24/7 interventional cardiology services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-green-600" />
                    </div>
                    <span className="text-gray-700">Advanced cardiac imaging and diagnostics</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-green-600" />
                    </div>
                    <span className="text-gray-700">Cardiac rehabilitation programs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-green-600" />
                    </div>
                    <span className="text-gray-700">Heart failure management clinic</span>
                  </li>
                </ul>
                <Button size="lg" asChild>
                  <Link href="/appointments">Schedule Consultation</Link>
                </Button>
              </div>
              <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/black-american-cardiac-care.jpg" // Updated to show Black American cardiac care
                  alt="Cardiac Care"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Help Finding the Right Service?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Our patient coordinators are here to help you navigate our services and find the care you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Call (555) 123-4567
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
              Request Information
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
