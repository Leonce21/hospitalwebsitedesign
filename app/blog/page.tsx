import { Card } from "@/components/ui/card"
import { Calendar, User, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  const articles = [
    {
      id: 1,
      title: "New Robotic Surgery System Enhances Patient Outcomes",
      excerpt:
        "Harmony General Hospital invests in cutting-edge robotic surgery technology, offering patients minimally invasive procedures with faster recovery times.",
      category: "Technology",
      categoryColor: "text-blue-600",
      image: "/black-american-surgeon-with-robotic-surgery.svg",
      author: "Dr. Sarah Williams",
      date: "January 15, 2025",
    },
    {
      id: 2,
      title: "Top Hospital Award for Excellence in Patient Care",
      excerpt:
        "We are honored to receive national recognition for our commitment to patient safety, quality care, and medical innovation.",
      category: "Awards",
      categoryColor: "text-green-600",
      image: "/diverse-black-american-and-african-medical-team-receiving-award.svg",
      author: "Hospital Administration",
      date: "January 10, 2025",
    },
    {
      id: 3,
      title: "Heart Health: Simple Steps to Protect Your Cardiovascular System",
      excerpt:
        "Learn evidence-based lifestyle changes that can significantly reduce your risk of heart disease and improve overall cardiovascular health.",
      category: "Health Tips",
      categoryColor: "text-red-600",
      image: "/african-traditional-and-modern-heart-health.svg",
      author: "Dr. Michael Chen",
      date: "January 5, 2025",
    },
    {
      id: 4,
      title: "Understanding Childhood Vaccinations: A Parent's Guide",
      excerpt:
        "Everything parents need to know about recommended childhood vaccines, their safety, and how they protect your child's health.",
      category: "Pediatrics",
      categoryColor: "text-green-500",
      image: "/black-american-pediatrician-vaccinating-african-child.svg",
      author: "Dr. Emily Thompson",
      date: "December 28, 2024",
    },
    {
      id: 5,
      title: "Mental Health Awareness: Breaking the Stigma",
      excerpt:
        "Our new mental health initiative aims to provide accessible care and support for patients dealing with anxiety, depression, and other conditions.",
      category: "Mental Health",
      categoryColor: "text-purple-600",
      image: "/african-therapist-with-patient.svg",
      author: "Dr. James Rodriguez",
      date: "December 20, 2024",
    },
    {
      id: 6,
      title: "Cancer Survivorship: Life After Treatment",
      excerpt:
        "Our comprehensive survivorship program helps cancer patients navigate life after treatment with ongoing support and monitoring.",
      category: "Oncology",
      categoryColor: "text-pink-600",
      image: "/black-american-oncologist-with-cancer-survivor.svg",
      author: "Dr. Lisa Anderson",
      date: "December 15, 2024",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-800/90 z-10" />
        <img
          src="/diverse-black-american-and-african-healthcare-news.svg"
          alt="News & Blog"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container mx-auto px-4 z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">News & Blog</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-balance">
            Stay informed with the latest healthcare news and wellness tips
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Card className="overflow-hidden border-none shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="h-80 lg:h-auto overflow-hidden">
                  <img
                    src={articles[0].image || "/placeholder.svg"}
                    alt={articles[0].title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 w-fit ${articles[0].categoryColor} bg-gray-100`}
                  >
                    Featured · {articles[0].category}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">{articles[0].title}</h2>
                  <p className="text-gray-700 mb-6 leading-relaxed text-lg">{articles[0].excerpt}</p>
                  <div className="flex items-center gap-6 text-sm text-gray-600 mb-6">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{articles[0].author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{articles[0].date}</span>
                    </div>
                  </div>
                  <Link
                    href="#"
                    className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center text-lg"
                  >
                    Read Full Article <ChevronRight className="h-5 w-5 ml-1" />
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Recent Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.slice(1).map((article) => (
                <Card
                  key={article.id}
                  className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow group"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${article.categoryColor} bg-gray-100`}
                    >
                      {article.category}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900 line-clamp-2">{article.title}</h3>
                    <p className="text-gray-700 mb-4 leading-relaxed line-clamp-3">{article.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <Link href="#" className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center">
                      Read More <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Browse by Category</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "All Articles",
                "Technology",
                "Health Tips",
                "Awards",
                "Pediatrics",
                "Cardiology",
                "Oncology",
                "Mental Health",
              ].map((category) => (
                <button
                  key={category}
                  className="px-6 py-3 rounded-full border-2 border-gray-200 hover:border-blue-600 hover:bg-blue-50 transition-colors font-medium text-gray-700 hover:text-blue-600"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for health tips, hospital news, and wellness information
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl text-gray-900 focus:outline-none"
            />
            <button className="px-8 py-4 bg-white text-blue-600 font-medium rounded-xl hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
