import { ArrowLeft, MapPin, Phone, Mail } from 'lucide-react';

interface ContactUsProps {
  onBack: () => void;
}

export default function ContactUs({ onBack }: ContactUsProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={onBack}
          className="flex items-center text-rose-600 hover:text-rose-700 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="text-center mb-12">
            <img
              src="/O2_LOGO copy copy copy.png"
              alt="OfficetoFlex"
              className="h-24 w-auto mx-auto mb-6"
            />
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Contact Us</h1>
            <p className="text-lg text-slate-600">
              We'd love to hear from you. Get in touch with us for any questions or inquiries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Business Address</h3>
                  <p className="text-slate-600">
                    1235 East Blvd Suite E<br />
                    Charlotte, NC 28203
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Phone Number</h3>
                  <a
                    href="tel:336-480-5473"
                    className="text-slate-600 hover:text-rose-600 transition-colors"
                  >
                    336-480-5473
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 md:col-span-2">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Email</h3>
                  <a
                    href="mailto:info@officetoflex.com"
                    className="text-slate-600 hover:text-rose-600 transition-colors"
                  >
                    info@officetoflex.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t pt-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Business Hours</h2>
            <div className="space-y-2 text-slate-600">
              <p><span className="font-semibold text-slate-900">Monday - Friday:</span> 9:00 AM - 6:00 PM</p>
              <p><span className="font-semibold text-slate-900">Saturday:</span> 10:00 AM - 4:00 PM</p>
              <p><span className="font-semibold text-slate-900">Sunday:</span> Closed</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-rose-50 rounded-xl">
            <p className="text-slate-700">
              <span className="font-semibold text-slate-900">Need immediate assistance?</span> Call us during business hours
              and our team will be happy to help you with your streetwear rental needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
