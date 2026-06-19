import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCMSData } from '@/hooks/use-cms-data';
import { toast } from 'sonner';

export function Footer() {
  const { addSubscriber } = useCMSData();
  const [email, setEmail] = React.useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    addSubscriber(email);
    setEmail('');
    toast.success('Thank you for subscribing to our newsletter!');
  };

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2 text-white">
              <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg font-bold text-xl">F</div>
              <div>
                <span className="text-lg font-bold">FAWE Uganda</span>
                <span className="block text-[8px] uppercase tracking-widest text-primary font-bold">New Logo</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed">
              FAWE Uganda was established in 1997 with the goal of accelerating female participation in education and closing the gender gap within the education system at all levels in Uganda.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/opportunities" className="hover:text-primary transition-colors">Opportunities</Link></li>
              <li><Link to="/membership" className="hover:text-primary transition-colors">FAWE Uganda Membership</Link></li>
              <li><a href="https://fawe.org" target="_blank" className="hover:text-primary transition-colors">FAWE Africa</a></li>
              <li><a href="https://education.go.ug" target="_blank" className="hover:text-primary transition-colors">Ministry Of Education & Sports</a></li>
              <li><a href="https://mglsd.go.ug" target="_blank" className="hover:text-primary transition-colors">Ministry of Gender, Labour & Social Development</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Our Address</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Plot 328, Magulu Close, Bukoto, Kampala</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>(+256) 747-036142</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col">
                  <span>fawe@faweuganda.org</span>
                  <span className="text-xs text-gray-500">complaints@faweuganda.org</span>
                </div>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
              <p className="text-xs font-semibold text-primary uppercase mb-1">Report SEA</p>
              <p className="text-sm">(+256) 778 807 885</p>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe for our newsletter to get latest updates.</p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-gray-800 border-gray-700 focus:ring-primary focus:border-primary text-white h-11"
                  required
                />
              </div>
              <Button type="submit" className="w-full h-11 bg-primary hover:bg-primary/90">
                Subscribe Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} FAWE Uganda Chapter. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
