import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const quickLinks = ['Home', 'Why Maharashtra', 'Agenda', 'Contact', 'Privacy Policy'];

  return (
    <footer className="bg-background border-t border-border">
      <div className="container-max mx-auto section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span className="font-heading font-bold text-3xl text-foreground">
                GCC<span className="text-primary">500</span>
              </span>
            </div>
            <p className="font-body text-muted-foreground text-sm leading-relaxed">
              The World's Most Exclusive Global Capability Centers Leadership & Investment Retreat
            </p>
          </div>

          {/* Partner Logos */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-6 uppercase tracking-wider text-sm">
              Our Partners
            </h4>
            <div className="space-y-4">
              <div className="glass rounded-lg p-3 inline-block">
                <span className="font-body text-sm text-muted-foreground">
                  Host: <span className="text-foreground font-medium">Government of Maharashtra</span>
                </span>
              </div>
              <div className="glass rounded-lg p-3 inline-block">
                <span className="font-body text-sm text-muted-foreground">
                  Managed By: <span className="text-foreground font-medium">Trescon</span>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-6 uppercase tracking-wider text-sm">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-body text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-6 uppercase tracking-wider text-sm">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary mt-1" />
                <div>
                  <span className="font-body text-xs text-muted-foreground block">For Partnership Inquiries</span>
                  <a href="mailto:partnerships@gcc500.com" className="font-body text-sm text-foreground hover:text-primary transition-colors">
                    partnerships@gcc500.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary mt-1" />
                <div>
                  <span className="font-body text-xs text-muted-foreground block">For Delegate Nominations</span>
                  <a href="mailto:delegates@gcc500.com" className="font-body text-sm text-foreground hover:text-primary transition-colors">
                    delegates@gcc500.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="font-body text-sm text-muted-foreground">
            © 2026 GCC500. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
