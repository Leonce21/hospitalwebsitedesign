import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <div>
                <div className="font-bold text-white">Harmony General</div>
                <div className="text-xs">Hospital</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Providing world-class healthcare with compassion and excellence for over 50 years.
            </p>
            <div className="flex gap-3">
              <a href="#" className="hover:text-blue-400 transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-blue-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/find-doctor" className="hover:text-blue-400 transition-colors">
                  Find a Doctor
                </Link>
              </li>
              <li>
                <Link href="/appointments" className="hover:text-blue-400 transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-blue-400 transition-colors">
                  News & Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Patient Resources */}
          <div>
            <h3 className="text-white font-bold mb-4">Patient Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/patient-info" className="hover:text-blue-400 transition-colors">
                  Visitor Guidelines
                </Link>
              </li>
              <li>
                <Link href="/patient-info" className="hover:text-blue-400 transition-colors">
                  Insurance Info
                </Link>
              </li>
              <li>
                <Link href="/patient-info" className="hover:text-blue-400 transition-colors">
                  Patient Portal
                </Link>
              </li>
              <li>
                <Link href="/patient-info" className="hover:text-blue-400 transition-colors">
                  Billing
                </Link>
              </li>
              <li>
                <Link href="/patient-info" className="hover:text-blue-400 transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>
                  123 Medical Center Drive
                  <br />
                  Harmony City, HC 12345
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <span>info@harmonygeneral.com</span>
              </li>
              <li className="mt-4 pt-4 border-t border-gray-700">
                <div className="text-red-400 font-bold">Emergency: 911</div>
                <div className="text-xs mt-1">Available 24/7</div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Harmony General Hospital. All rights reserved.</p>
          <div className="mt-2 flex justify-center gap-4">
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
            <span>|</span>
            <Link href="#" className="hover:text-blue-400 transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
