
import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Twitter, Github, Linkedin } from 'lucide-react';
import EmailSignupForm from './EmailSignupForm';

const Footer = () => {
  const quickLinks = [
    { name: 'Daily Challenge', path: '/daily-challenges' },
    { name: 'Life Simulators', path: '/simulators' },
    { name: 'Skill Categories', path: '/categories' },
    { name: 'Resources', path: '/resources' }
  ];

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-white border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-secondary rounded-xl">
                <Brain className="h-6 w-6 text-secondary-foreground" />
              </div>
              <span className="text-2xl font-bold text-foreground tracking-tight">mindwrap.fun</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Learn to think, not just solve. Master critical thinking through daily challenges and interactive life simulators.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6 text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-secondary font-medium transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary/50"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6 text-foreground">Stay Sharp</h3>
            <p className="mb-4 text-muted-foreground leading-relaxed">
              Get a new thinking challenge delivered to your inbox every day.
            </p>
            <EmailSignupForm />
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-muted-foreground font-medium">
            © 2026 mindwrap.fun. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link to="#" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-300 font-medium">
              Privacy Policy
            </Link>
            <Link to="#" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-300 font-medium">
              Terms of Service
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="p-2.5 rounded-xl bg-muted/30 text-muted-foreground hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 hover:-translate-y-1"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
