import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-20 bg-[#0a051e] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Contact Us</h1>
          <p className="mt-4 text-xl text-white/70">
            Have a question or need to report a vulnerability? Our team is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="bg-[#110a2f]/50 rounded-3xl p-8 border border-white/10 shadow-sm">
            <h2 className="text-2xl font-bold text-white mb-8">Get in Touch</h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-white/5 p-3 rounded-lg border border-white/10">
                  <Mail className="h-6 w-6 text-purple-500" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-white">Email</h3>
                  <p className="mt-1 text-white/60">support@threatsniffer.com</p>
                  <p className="text-white/60">security@threatsniffer.com</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-white/5 p-3 rounded-lg border border-white/10">
                  <Phone className="h-6 w-6 text-purple-500" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-white">Phone</h3>
                  <p className="mt-1 text-white/60">+1 (555) 123-4567</p>
                  <p className="text-white/60">Mon-Fri 9am to 6pm EST</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-white/5 p-3 rounded-lg border border-white/10">
                  <MapPin className="h-6 w-6 text-purple-500" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-white">Office</h3>
                  <p className="mt-1 text-white/60">
                    1337 Hacker Way<br />
                    San Francisco, CA 94105<br />
                    United States
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#110a2f]/50 rounded-3xl p-8 border border-white/10 shadow-sm">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="first-name" className="block text-sm font-medium text-white/80">First name</label>
                  <input type="text" id="first-name" className="mt-2 block w-full rounded-md bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-purple-500 focus:ring-purple-500 sm:text-sm outline-none transition-colors placeholder:text-white/30" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="last-name" className="block text-sm font-medium text-white/80">Last name</label>
                  <input type="text" id="last-name" className="mt-2 block w-full rounded-md bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-purple-500 focus:ring-purple-500 sm:text-sm outline-none transition-colors placeholder:text-white/30" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white/80">Email</label>
                <input type="email" id="email" className="mt-2 block w-full rounded-md bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-purple-500 focus:ring-purple-500 sm:text-sm outline-none transition-colors placeholder:text-white/30" placeholder="john@example.com" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white/80">Message</label>
                <textarea id="message" rows={4} className="mt-2 block w-full rounded-md bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-purple-500 focus:ring-purple-500 sm:text-sm outline-none transition-colors resize-none placeholder:text-white/30" placeholder="How can we help you?"></textarea>
              </div>

              <button type="button" className="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-md hover:bg-purple-500 transition-all hover:shadow-md hover:-translate-y-0.5">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
