import { Award, Target, Heart, TrendingUp, Shield } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function AboutPage() {
  const leadership = [
    {
      name: "Dr. Michael Chen",
      role: "Chief Medical Officer",
      image: "/professional-headshot-of-black-american-male-chief.jpg",
      bio: "Over 25 years of experience in healthcare leadership",
    },
    {
      name: "Dr. Sarah Williams",
      role: "Chief of Surgery",
      image: "/professional-headshot-of-black-american-female-chi.jpg",
      bio: "Board-certified surgeon with expertise in minimally invasive procedures",
    },
    {
      name: "Robert Martinez",
      role: "Hospital Administrator",
      image: "/professional-headshot-of-african-male-hospital-adm.jpg",
      bio: "MBA in Healthcare Administration, 15 years in hospital management",
    },
    {
      name: "Dr. Emily Thompson",
      role: "Director of Patient Care",
      image: "/professional-headshot-of-black-american-female-doc.jpg",
      bio: "Dedicated to improving patient experience and care quality",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-800/90 z-10" />
        <img src="/diverse-team-of-black-american-and-african-doctors.jpg" alt="Our Team" className="absolute inset-0 w-full h-full object-cover" />
        <div className="container mx-auto px-4 z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About Harmony General</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-balance">Excellence in Patient Care Since 1975</p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center border-none shadow-lg">
              <Target className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To provide exceptional, compassionate healthcare that improves the lives of every person we serve.
              </p>
            </Card>

            <Card className="p-8 text-center border-none shadow-lg">
              <TrendingUp className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be the most trusted healthcare provider, leading innovation in medical excellence and patient
                experience.
              </p>
            </Card>

            <Card className="p-8 text-center border-none shadow-lg">
              <Heart className="h-16 w-16 text-red-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Values</h3>
              <p className="text-gray-700 leading-relaxed">
                Compassion, Excellence, Integrity, Collaboration, and Innovation guide everything we do.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">Our Journey</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <div className="text-2xl font-bold text-blue-600">1975</div>
              </div>
              <div className="flex-1 pb-8 border-l-2 border-blue-200 pl-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900">Foundation</h3>
                <p className="text-gray-700">
                  Harmony General Hospital opened its doors with 100 beds and a commitment to community care.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <div className="text-2xl font-bold text-blue-600">1990</div>
              </div>
              <div className="flex-1 pb-8 border-l-2 border-blue-200 pl-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900">Major Expansion</h3>
                <p className="text-gray-700">
                  Added cardiac center and expanded to 250 beds, becoming a regional healthcare leader.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <div className="text-2xl font-bold text-blue-600">2005</div>
              </div>
              <div className="flex-1 pb-8 border-l-2 border-blue-200 pl-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900">Technology Integration</h3>
                <p className="text-gray-700">
                  Implemented advanced electronic health records and cutting-edge medical technology.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <div className="text-2xl font-bold text-blue-600">2020</div>
              </div>
              <div className="flex-1 pb-8 border-l-2 border-blue-200 pl-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900">Innovation Hub</h3>
                <p className="text-gray-700">Opened state-of-the-art research center and robotic surgery suite.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <div className="text-2xl font-bold text-blue-600">2025</div>
              </div>
              <div className="flex-1 pl-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900">Today</h3>
                <p className="text-gray-700">
                  Serving over 1 million patients with 400+ beds and 200+ physicians across all specialties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Accreditations & Recognition
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <div className="h-20 w-20 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <Award className="h-10 w-10 text-blue-600" />
              </div>
              <div className="font-semibold text-gray-900">Joint Commission</div>
              <div className="text-sm text-gray-600">Accredited</div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <Shield className="h-10 w-10 text-green-600" />
              </div>
              <div className="font-semibold text-gray-900">Magnet Recognition</div>
              <div className="text-sm text-gray-600">Nursing Excellence</div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-20 w-20 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                <Award className="h-10 w-10 text-purple-600" />
              </div>
              <div className="font-semibold text-gray-900">5-Star Rating</div>
              <div className="text-sm text-gray-600">CMS Quality</div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-20 w-20 rounded-full bg-red-100 flex items-center justify-center mb-4">
                <Heart className="h-10 w-10 text-red-600" />
              </div>
              <div className="font-semibold text-gray-900">Top Hospital</div>
              <div className="text-sm text-gray-600">Healthgrades</div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Leadership Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the experienced professionals guiding our mission
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader) => (
              <Card key={leader.name} className="overflow-hidden border-none shadow-lg">
                <div className="h-64 overflow-hidden">
                  <img
                    src={leader.image || "/placeholder.svg"}
                    alt={leader.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1 text-gray-900">{leader.name}</h3>
                  <div className="text-blue-600 font-medium mb-3">{leader.role}</div>
                  <p className="text-sm text-gray-600">{leader.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">By the Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">400+</div>
              <div className="text-lg">Hospital Beds</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">200+</div>
              <div className="text-lg">Physicians</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">30+</div>
              <div className="text-lg">Specialties</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">24/7</div>
              <div className="text-lg">Emergency Care</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
