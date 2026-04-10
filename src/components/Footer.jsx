import * as React from "react";
import { cn } from "@/lib/utils";
import { Facebook, Instagram, X, Mail, Phone, MapPin } from "lucide-react";

const Footer = React.forwardRef(({ className, ...props }, ref) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      ref={ref}
      className={cn("bg-background border-t", className)}
      {...props}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">
                  M
                </span>
              </div>
              <span className="text-xl font-bold text-foreground">
                Membership
              </span>
            </div>

            <p className="text-muted-foreground max-w-xs">
              Your trusted platform for premium membership services and
              exclusive benefits.
            </p>

            {/* Social Icons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-primary/10 text-muted-foreground hover:text-primary transition"
              >
                <Facebook className="w-5 h-5" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-primary/10 text-muted-foreground hover:text-primary transition"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-primary/10 text-muted-foreground hover:text-primary transition"
              >
                <X className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {["About Us", "Features",  "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-muted-foreground hover:text-primary transition"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              Support
            </h3>
            <ul className="space-y-2">
              {[
                "Help Center",
                "Terms of Service",
                "Privacy Policy",
                "FAQ",
                "Status",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              Contact Info
            </h3>

            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-1" />
                <span>
                  123 Membership Street <br />
                  Suite 100, Tech City <br />
                  India
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4" />
                <span>+91 (555) 123-4567</span>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4" />
                <span>support@membership.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div>© {currentYear} Membership. All rights reserved.</div>

          <div className="flex gap-6">
            <button className="hover:text-foreground transition">
              Privacy
            </button>
            <button className="hover:text-foreground transition">
              Terms
            </button>
            <button className="hover:text-foreground transition">
              Support
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export { Footer };