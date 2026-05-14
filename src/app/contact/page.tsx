import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen pb-20">
      <Navbar />
      
      <main className="pt-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Contact Us</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have questions about ContentForge AI? We're here to help. Reach out to our team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold mb-6">Get in touch</h2>
            
            <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-primary/20 text-primary rounded-xl">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Email us</p>
                <p className="font-medium text-white">support@contentforge.ai</p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-secondary/20 text-secondary rounded-xl">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Call us</p>
                <p className="font-medium text-white">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-accent/20 text-accent rounded-xl">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Visit us</p>
                <p className="font-medium text-white">123 AI Boulevard, Tech City, 94016</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card p-8 rounded-2xl border-primary/20">
            <h3 className="text-2xl font-bold mb-6">Send a message</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                <input 
                  type="text" 
                  className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  rows={5}
                  className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <button 
                type="button" 
                className="w-full gradient-button text-gray-900 font-bold py-4 rounded-xl flex items-center justify-center gap-2 mt-2"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
