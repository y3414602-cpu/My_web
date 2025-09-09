import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden">
                <Image src="/ammar-logo.jpg" alt="AMMAR Logo" fill className="object-cover" />
              </div>
              <span className="font-bold text-xl">AMMAR</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Discover your perfect style with our curated collection of modern clothing designed for the contemporary
              lifestyle.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/shop" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Shop
              </Link>
              <Link
                href="/contact"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="font-semibold">Customer Service</h3>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Returns & Exchanges</p>
              <p className="text-sm text-muted-foreground">Shipping Information</p>
              <p className="text-sm text-muted-foreground">Size Guide</p>
              <p className="text-sm text-muted-foreground">FAQ</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <a
                  href="mailto:y3414602@gmail.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  y3414602@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  123 Fashion Street
                  <br />
                  New York, NY 10001
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">© 2024 AMMAR. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <a
              href="https://www.instagram.com/joseph____ammar?igsh=MXJ0d29zeGJobjFwdA%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="sr-only">Instagram</span>
              <div className="w-5 h-5 bg-current rounded"></div>
            </a>
            <a
              href="http://wa.me/201150840747"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="sr-only">WhatsApp</span>
              <div className="w-5 h-5 bg-current rounded"></div>
            </a>
            <a
              href="https://www.facebook.com/youssef.mohamed.868098"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="sr-only">Facebook</span>
              <div className="w-5 h-5 bg-current rounded"></div>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
