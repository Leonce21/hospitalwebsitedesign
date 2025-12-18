import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Clock, MapPin, CreditCard, FileText, Users, Shield, Phone, Info } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PatientInfoPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[300px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-800/90 z-10" />
        <img
          src="/diverse-patient-info.svg?height=300&width=1920"
          alt="Patient Information"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container mx-auto px-4 z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Patient Information</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-balance">
            Everything you need to know about your visit
          </p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <a href="#visitor" className="p-4 text-center hover:bg-gray-50 rounded-xl transition-colors">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-sm font-medium text-gray-900">Visitor Info</div>
            </a>
            <a href="#insurance" className="p-4 text-center hover:bg-gray-50 rounded-xl transition-colors">
              <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-sm font-medium text-gray-900">Insurance</div>
            </a>
            <a href="#billing" className="p-4 text-center hover:bg-gray-50 rounded-xl transition-colors">
              <CreditCard className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-sm font-medium text-gray-900">Billing</div>
            </a>
            <a href="#portal" className="p-4 text-center hover:bg-gray-50 rounded-xl transition-colors">
              <FileText className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-sm font-medium text-gray-900">Patient Portal</div>
            </a>
          </div>
        </div>
      </section>

      {/* Visitor Guidelines */}
      <section id="visitor" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Visitor Guidelines</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card className="p-6 border-none shadow-lg">
                <Clock className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold mb-2 text-gray-900">Visiting Hours</h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>General Units:</strong> 8:00 AM - 8:00 PM
                  </p>
                  <p>
                    <strong>ICU:</strong> 24/7 (2 visitors at a time)
                  </p>
                  <p>
                    <strong>Pediatrics:</strong> 24/7 for parents
                  </p>
                </div>
              </Card>

              <Card className="p-6 border-none shadow-lg">
                <MapPin className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold mb-2 text-gray-900">Parking Information</h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Main Garage:</strong> $5 per hour
                  </p>
                  <p>
                    <strong>Valet Service:</strong> Available at main entrance
                  </p>
                  <p>
                    <strong>Validation:</strong> Ask at information desk
                  </p>
                </div>
              </Card>
            </div>

            <Card className="p-8 border-none shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Visitor Policies</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-green-600" />
                  </div>
                  <span className="text-gray-700">All visitors must check in at the main information desk</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-green-600" />
                  </div>
                  <span className="text-gray-700">Valid photo ID required for entry</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-green-600" />
                  </div>
                  <span className="text-gray-700">Children under 12 must be accompanied by an adult</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-green-600" />
                  </div>
                  <span className="text-gray-700">Please respect quiet hours (8 PM - 8 AM)</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-green-600" />
                  </div>
                  <span className="text-gray-700">
                    Flowers and gifts are welcome (check with nurse for restrictions)
                  </span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section id="insurance" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Insurance Information</h2>

            <Card className="p-8 border-none shadow-lg mb-8">
              <Shield className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Accepted Insurance Plans</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                We accept most major insurance plans. Please bring your insurance card to all appointments.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-semibold text-gray-900 mb-2">Medicare & Medicaid</div>
                  <p className="text-sm text-gray-600">All plans accepted</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-semibold text-gray-900 mb-2">Blue Cross Blue Shield</div>
                  <p className="text-sm text-gray-600">All products</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-semibold text-gray-900 mb-2">United Healthcare</div>
                  <p className="text-sm text-gray-600">All products</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-semibold text-gray-900 mb-2">Aetna</div>
                  <p className="text-sm text-gray-600">All products</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-semibold text-gray-900 mb-2">Cigna</div>
                  <p className="text-sm text-gray-600">All products</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-semibold text-gray-900 mb-2">And More</div>
                  <p className="text-sm text-gray-600">Call to verify</p>
                </div>
              </div>
            </Card>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg">
              <div className="flex gap-3">
                <Info className="h-6 w-6 text-blue-600 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Not sure if we accept your insurance?</h4>
                  <p className="text-gray-700 mb-3">
                    Call our billing department to verify coverage before your visit.
                  </p>
                  <Button variant="outline">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Billing: (555) 123-4568
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Billing */}
      <section id="billing" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Billing & Payments</h2>

            <Card className="p-8 border-none shadow-lg mb-8">
              <CreditCard className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Payment Options</h3>
              <div className="space-y-4 text-gray-700">
                <p className="leading-relaxed">We offer several convenient ways to pay your bill:</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-600" />
                    Online through our Patient Portal
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-600" />
                    By phone: (555) 123-4568
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-600" />
                    By mail (address on your bill)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-600" />
                    In person at our billing office
                  </li>
                </ul>
                <p className="leading-relaxed">
                  We accept credit cards, debit cards, checks, and cash. Payment plans are available for qualifying
                  patients.
                </p>
              </div>
              <Button className="mt-6">Access Patient Portal</Button>
            </Card>

            <Card className="p-8 border-none shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Financial Assistance</h3>
              <p className="text-gray-700 leading-relaxed">
                If you are experiencing financial hardship, you may qualify for financial assistance. Contact our
                financial counseling team to discuss your options and apply for assistance programs.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Frequently Asked Questions</h2>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-blue-600">
                  What should I bring to my appointment?
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 leading-relaxed">
                  Please bring your insurance card, photo ID, list of current medications, and any relevant medical
                  records. Arrive 15 minutes early to complete paperwork.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-blue-600">
                  How do I access my medical records?
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 leading-relaxed">
                  You can access your medical records through our Patient Portal. Register online or call (555) 123-4567
                  for assistance. You may also request paper copies from our medical records department.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-blue-600">
                  What is your cancellation policy?
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 leading-relaxed">
                  Please provide at least 24 hours notice if you need to cancel or reschedule your appointment. This
                  allows us to offer the time slot to another patient who needs care.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-blue-600">
                  Do you offer telemedicine appointments?
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 leading-relaxed">
                  Yes, we offer virtual visits for many conditions. Ask your doctor if a telemedicine appointment is
                  appropriate for your needs. Technical support is available if needed.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-blue-600">
                  Where can I get my prescriptions filled?
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 leading-relaxed">
                  We have a full-service pharmacy on-site for your convenience. We also send prescriptions
                  electronically to the pharmacy of your choice.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Patient Portal CTA */}
      <section id="portal" className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <FileText className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Access Your Patient Portal</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            View test results, request prescription refills, message your doctor, and manage appointments online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Login to Portal
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
              Register Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
