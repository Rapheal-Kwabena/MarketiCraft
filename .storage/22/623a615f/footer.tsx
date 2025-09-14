import { Logo } from "@/components/logo";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/40 py-12 border-t">
      <div className="container grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12">
        <div className="col-span-2">
          <Link to="/">
            <Logo className="mb-4" />
          </Link>
          <p className="text-muted-foreground mb-4 max-w-xs">
            AI-powered marketing content generator helping businesses create compelling content across all platforms.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <Facebook className="h-5 w-5" />
              <span className="sr-only">Facebook</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-medium mb-4">Product</h3>
          <ul className="space-y-2">
            <li><Link to="/features" className="text-muted-foreground hover:text-foreground">Features</Link></li>
            <li><Link to="/templates" className="text-muted-foreground hover:text-foreground">Templates</Link></li>
            <li><Link to="/pricing" className="text-muted-foreground hover:text-foreground">Pricing</Link></li>
            <li><Link to="/integrations" className="text-muted-foreground hover:text-foreground">Integrations</Link></li>
            <li><Link to="/changelog" className="text-muted-foreground hover:text-foreground">Changelog</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-medium mb-4">Resources</h3>
          <ul className="space-y-2">
            <li><Link to="/blog" className="text-muted-foreground hover:text-foreground">Blog</Link></li>
            <li><Link to="/documentation" className="text-muted-foreground hover:text-foreground">Documentation</Link></li>
            <li><Link to="/guides" className="text-muted-foreground hover:text-foreground">Guides</Link></li>
            <li><Link to="/webinars" className="text-muted-foreground hover:text-foreground">Webinars</Link></li>
            <li><Link to="/support" className="text-muted-foreground hover:text-foreground">Support</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-medium mb-4">Company</h3>
          <ul className="space-y-2">
            <li><Link to="/about" className="text-muted-foreground hover:text-foreground">About</Link></li>
            <li><Link to="/careers" className="text-muted-foreground hover:text-foreground">Careers</Link></li>
            <li><Link to="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
            <li><Link to="/privacy" className="text-muted-foreground hover:text-foreground">Privacy</Link></li>
            <li><Link to="/terms" className="text-muted-foreground hover:text-foreground">Terms</Link></li>
          </ul>
        </div>
      </div>

      <div className="container mt-12 pt-6 border-t border-border">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} MarketiCraft. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
            <Link to="/cookies" className="text-sm text-muted-foreground hover:text-foreground">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}