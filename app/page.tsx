import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Search, Phone, Calendar, Heart, Activity, Baby, Brain, Star, ChevronRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-800/90 z-10" />
        <img
          src="/modern-hospital-building-exterior-with-glass-windo.jpg"
          alt="Harmony General Hospital"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container mx-auto px-4 z-20 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-balance">
            World-Class Care, Close to Home
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-8 text-balance max-w-3xl mx-auto">
            Compassionate Healthcare for Every Stage of Life
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 w-full sm:w-auto">
              <Calendar className="mr-2 h-5 w-5" />
              Book Appointment
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 w-full sm:w-auto bg-transparent"
            >
              <Search className="mr-2 h-5 w-5" />
              Find a Doctor
            </Button>
            <Button size="lg" className="bg-red-600 hover:bg-red-700 w-full sm:w-auto">
              <Phone className="mr-2 h-5 w-5" />
              Emergency
            </Button>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto bg-white rounded-xl p-2 shadow-xl">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Search doctors, services, or departments..."
                className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none"
              />
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive healthcare services delivered with excellence and compassion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-xl transition-all duration-300 border-none overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="/black-american-cardiologist-examining-heart-monito.jpg"
                  alt="Cardiology"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <Heart className="h-10 w-10 text-red-500 mb-3" />
                <h3 className="text-xl font-bold mb-2 text-gray-900">Cardiology</h3>
                <p className="text-gray-600 mb-4">Advanced heart care with state-of-the-art technology</p>
                <Link
                  href="/services"
                  className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
                >
                  Learn More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-none overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="/african-emergency-room-medical-staff-with-bright-l.jpg"
                  alt="Emergency Services"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <Activity className="h-10 w-10 text-red-600 mb-3" />
                <h3 className="text-xl font-bold mb-2 text-gray-900">Emergency Care</h3>
                <p className="text-gray-600 mb-4">24/7 emergency services with rapid response teams</p>
                <Link
                  href="/services"
                  className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
                >
                  Learn More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-none overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="/black-american-female-pediatrician-with-african-ch.jpg"
                  alt="Pediatrics"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <Baby className="h-10 w-10 text-green-500 mb-3" />
                <h3 className="text-xl font-bold mb-2 text-gray-900">Pediatrics</h3>
                <p className="text-gray-600 mb-4">Specialized care for infants, children, and adolescents</p>
                <Link
                  href="/services"
                  className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
                >
                  Learn More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-none overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="/placeholder.svg?height=300&width=400"
                  alt="Neurology"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <Brain className="h-10 w-10 text-purple-500 mb-3" />
                <h3 className="text-xl font-bold mb-2 text-gray-900">Neurology</h3>
                <p className="text-gray-600 mb-4">Expert neurological care and treatment</p>
                <Link
                  href="/services"
                  className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
                >
                  Learn More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </Card>
          </div>

          <div className="text-center mt-10">
            <Button size="lg" variant="outline" asChild>
              <Link href="/services">
                View All Services <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-700 font-medium">Years Serving</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">200+</div>
              <div className="text-gray-700 font-medium">Expert Doctors</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">1M+</div>
              <div className="text-gray-700 font-medium">Patients Treated</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-gray-700 font-medium">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Patient Stories</h2>
            <p className="text-lg text-gray-600">Hear from those we've had the privilege to serve</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 border-none shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "The cardiac team saved my life. Their quick response and expertise during my emergency were remarkable.
                Forever grateful."
              </p>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gray-200 overflow-hidden">
                  <img
                    src="/placeholder.svg?height=100&width=100"
                    alt="John D."
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">John D.</div>
                  <div className="text-sm text-gray-600">Cardiology Patient</div>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-none shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "Dr. Martinez and her pediatric team are wonderful with children. My daughter always feels comfortable
                during visits."
              </p>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gray-200 overflow-hidden">
                  <img
                    src="/placeholder.svg?height=100&width=100"
                    alt="Sarah M."
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Sarah M.</div>
                  <div className="text-sm text-gray-600">Pediatrics Parent</div>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-none shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "From diagnosis to recovery, the oncology team provided compassionate care every step of the way. Thank
                you!"
              </p>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gray-200 overflow-hidden">
                  <img
                    src="/placeholder.svg?height=100&width=100"
                    alt="Linda K."
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Linda K.</div>
                  <div className="text-sm text-gray-600">Oncology Patient</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Latest News</h2>
            <p className="text-lg text-gray-600">Stay informed about our latest updates and health tips</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow">
              <div className="h-48 overflow-hidden">
                <img
                  src="/placeholder.svg?height=300&width=400"
                  alt="New Technology"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-blue-600 font-medium mb-2">Technology</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">New Robotic Surgery System</h3>
                <p className="text-gray-600 mb-4">
                  Harmony General invests in cutting-edge surgical technology for better patient outcomes.
                </p>
                <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center">
                  Read More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </Card>

            <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow">
              <div className="h-48 overflow-hidden">
                <img
                  src="/placeholder.svg?height=300&width=400"
                  alt="Award"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-green-600 font-medium mb-2">Recognition</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Top Hospital Award 2025</h3>
                <p className="text-gray-600 mb-4">
                  Recognized for excellence in patient care and medical innovation nationwide.
                </p>
                <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center">
                  Read More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </Card>

            <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow">
              <div className="h-48 overflow-hidden">
                <img
                  src="/placeholder.svg?height=300&width=400"
                  alt="Health Tips"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-red-600 font-medium mb-2">Health Tips</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Heart Health Awareness</h3>
                <p className="text-gray-600 mb-4">
                  Learn simple lifestyle changes that can significantly improve your heart health.
                </p>
                <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center">
                  Read More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready to Experience World-Class Care?</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-balance">
            Schedule an appointment with one of our expert physicians today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Calendar className="mr-2 h-5 w-5" />
              Book Appointment
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
              <Phone className="mr-2 h-5 w-5" />
              Call Us: (555) 123-4567
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
