import React from 'react';
import { Download, CreditCard, Shield, FileText, User, Clock, Phone, Globe } from 'lucide-react';

const PatientResources: React.FC = () => {
  const forms = [
    {
      title: 'New Patient Registration',
      description: 'Complete this form before your first visit to expedite check-in.',
      type: 'PDF',
    },
    {
      title: 'Medical History Form',
      description: 'Detailed medical history questionnaire for comprehensive care.',
      type: 'PDF',
    },
    {
      title: 'Insurance Information Form',
      description: 'Provide your insurance details and emergency contacts.',
      type: 'PDF',
    },
    {
      title: 'Medication List Template',
      description: 'Keep track of your current medications and dosages.',
      type: 'PDF',
    },
    {
      title: 'Consent for Treatment',
      description: 'Authorization for medical treatment and procedures.',
      type: 'PDF',
    },
    {
      title: 'Records Release Form',
      description: 'Request medical records transfer from previous providers.',
      type: 'PDF',
    },
  ];

  const insurancePlans = [
    'Aetna',
    'Blue Cross Blue Shield',
    'Cigna',
    'UnitedHealthcare',
    'Humana',
    'Medicare',
    'Medicaid',
    'Kaiser Permanente',
    'Anthem',
    'Tricare',
  ];

  const portalFeatures = [
    {
      icon: FileText,
      title: 'View Test Results',
      description: 'Access your lab results and diagnostic reports securely online.',
    },
    {
      icon: User,
      title: 'Schedule Appointments',
      description: 'Book, reschedule, or cancel appointments 24/7.',
    },
    {
      icon: Phone,
      title: 'Message Your Provider',
      description: 'Communicate directly with your healthcare team.',
    },
    {
      icon: CreditCard,
      title: 'Pay Bills Online',
      description: 'View statements and make secure payments online.',
    },
    {
      icon: Download,
      title: 'Download Records',
      description: 'Access and download your medical records when needed.',
    },
    {
      icon: Clock,
      title: 'Prescription Refills',
      description: 'Request prescription refills and track their status.',
    },
  ];

  return (
    <div className="py-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Patient Resources</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Everything you need to manage your healthcare conveniently and securely online.
          </p>
        </div>
      </section>

      {/* Patient Portal */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Patient Portal</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access your health information, communicate with your provider, and manage your care 24/7.
            </p>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-8 mb-12">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Secure Patient Portal</h3>
              <p className="text-gray-600 mb-6">
                Our HIPAA-compliant patient portal puts your health information at your fingertips.
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200">
                  Login to Portal
                </button>
                <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors duration-200">
                  Register for Portal
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portalFeatures.map((feature, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloadable Forms */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Patient Forms</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Download and complete these forms before your appointment to save time during check-in.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forms.map((form, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                    {form.type}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{form.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{form.description}</p>
                <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium">
                  <Download className="w-4 h-4" />
                  <span>Download Form</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Insurance & Billing</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Accepted Insurance Plans</h3>
                  <p className="text-gray-600 mb-4">
                    We accept most major insurance plans. Please verify your coverage with our billing department.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {insurancePlans.map((plan, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">{plan}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">Don't see your insurance?</h4>
                  <p className="text-yellow-700 text-sm">
                    Please call our billing department at (555) 123-4567 to verify coverage for your specific plan.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Payment Options</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CreditCard className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Online Payments</h4>
                    <p className="text-gray-600 text-sm">Pay securely through our patient portal with credit/debit cards.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Phone Payments</h4>
                    <p className="text-gray-600 text-sm">Call our billing department to make payments over the phone.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Payment Plans</h4>
                    <p className="text-gray-600 text-sm">Flexible payment plans available for qualifying patients.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 bg-blue-50 rounded-lg p-6">
                <h4 className="font-semibold text-blue-900 mb-2">Billing Questions?</h4>
                <p className="text-blue-700 text-sm mb-3">
                  Our billing specialists are here to help with insurance questions and payment arrangements.
                </p>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
                  Contact Billing Department
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Security */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Privacy & Security</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your privacy and the security of your health information are our top priorities.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">HIPAA Compliant</h3>
              <p className="text-gray-600 text-sm">
                All systems and processes meet strict HIPAA security and privacy requirements.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure Portal</h3>
              <p className="text-gray-600 text-sm">
                256-bit SSL encryption protects your data during transmission and storage.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Privacy Notice</h3>
              <p className="text-gray-600 text-sm">
                Read our complete privacy notice to understand how we protect your information.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PatientResources;