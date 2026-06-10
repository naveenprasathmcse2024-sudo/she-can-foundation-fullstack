import { Heart, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-350 dark:bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <a 
              href="#home" 
              onClick={(e) => handleLinkClick(e, '#home')}
              className="flex items-center space-x-2 font-display text-2xl font-extrabold tracking-tight"
            >
              <span className="bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral bg-clip-text text-transparent">
                She Can
              </span>
              <span className="text-white font-medium text-xl">
                Foundation
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm font-medium">
              Bridging educational parity and leadership development for students globally. Empowering minds to learn, build, and lead social change.
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              {[
                { 
                  icon: (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  ), 
                  href: 'https://twitter.com', 
                  label: 'Twitter' 
                },
                { 
                  icon: (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ), 
                  href: 'https://instagram.com', 
                  label: 'Instagram' 
                },
                { 
                  icon: (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ), 
                  href: 'https://linkedin.com', 
                  label: 'LinkedIn' 
                },
                { 
                  icon: (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                  ), 
                  href: 'https://github.com', 
                  label: 'GitHub' 
                }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-white border border-slate-800 transition-colors duration-200"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide font-display uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              {[
                { name: 'About Us', href: '#about' },
                { name: 'Our Story', href: '#dignity' },
                { name: 'Our Certificates', href: '#about' }, // scrolls to about where the cert button resides
                { name: 'Donate', href: '#donate' },
                { name: 'Join Us', href: '#join-us' },
                { name: 'Connect', href: '#connect' }
              ].map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-white transition-colors duration-150"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information Col */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide font-display uppercase">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm text-slate-400 font-medium">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-brand-purple flex-shrink-0 mt-0.5" />
                <span>123 Empowerment Blvd, Suite 400, New Delhi, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-brand-pink flex-shrink-0" />
                <a href="mailto:info@shecanfoundation.org" className="hover:text-white transition-colors duration-150">
                  info@shecanfoundation.org
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 font-semibold space-y-4 md:space-y-0">
          <div>
            © She Can Foundation. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-1">
            <span>Made with</span>
            <Heart className="h-3 w-3 text-brand-pink fill-brand-pink animate-pulse" />
            <span>for a better tomorrow.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
