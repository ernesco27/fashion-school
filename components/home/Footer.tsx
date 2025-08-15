import {
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import Link from "next/link";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-primary-foreground">
      <div className="container-max section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-display text-2xl font-bold mb-4 text-primary-500">
              Papabi Couture Institute
            </h3>
            <p className="text-primary-foreground/80 mb-6">
              Shaping the future of fashion through innovative education and
              creative excellence.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-primary-foreground/60 hover:text-primary-500 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-primary-foreground/60 hover:text-primary-500 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-primary-foreground/60 hover:text-primary-500 transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-500">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/programs"
                  className="text-primary-foreground/80 hover:text-primary-500 transition-colors"
                >
                  Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-primary-foreground/80 hover:text-primary-500 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-primary-foreground/80 hover:text-primary-500 transition-colors"
                >
                  Student Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-primary-foreground/80 hover:text-primary-500 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-500">Programs</h4>
            <ul className="space-y-2">
              <li className="text-primary-foreground/80">Fashion Design</li>
              <li className="text-primary-foreground/80">Fashion Styling</li>
              <li className="text-primary-foreground/80">Pattern Making</li>
              <li className="text-primary-foreground/80">Fashion Business</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-500">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-primary-500" />
                <span className="text-primary-foreground/80 text-sm">
                  123 Fashion Avenue, Tema, TM 10001
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-primary-500" />
                <span className="text-primary-foreground/80 text-sm">
                  +1 (555) 123-4567
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-primary-500" />
                <span className="text-primary-foreground/80 text-sm">
                  info@papabicoutureinstitute.edu
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {year} Papabi Couture Institute. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
