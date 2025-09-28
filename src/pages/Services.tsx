import React from 'react';
import { Heart, Users, Shield, Activity, Stethoscope, Baby, UserCheck, Thermometer, Calendar, Clock } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Heart,
      title: 'Preventive Care',
      description: 'Comprehensive wellness exams, health screenings, and immunizations to keep you healthy.',
      details: [
        'Annual physical examinations',
        'Cancer screenings (mammograms, colonoscopies, Pap smears)',
        'Cardiovascular risk assessment',
        'Adult and travel immunizations',
        'Lifestyle counseling and health education',
      ],
    },
    {
      icon: Users,
      title: 'Family Medicine',
      description: 'Complete healthcare for the entire family, from newborns to seniors.',
      details: [
        'Well-child visits and developmental assessments',
        'Sports physicals and school forms',
        'Adolescent health and education',
        'Adult primary care',
        'Geriatric care and management',
      ],
    },
    {
      icon: Shield,
      title: 'Chronic Disease Management',
      description: 'Expert care for ongoing health conditions with personalized treatment plans.',
      details: [
        'Diabetes management and education',
        'Hypertension monitoring and treatment',
        'Asthma and COPD care',
        'Thyroid disorders',
        'Heart disease management',
      ],
    },
    {
      icon: Activity,
      title: 'Acute Care',
      description: 'Same-day appointments for urgent health concerns and minor injuries.',
      details: [
        'Upper respiratory infections',
        'Urinary tract infections',
        'Minor cuts and wounds',
        'Skin conditions and rashes',
        'Fever and flu symptoms',
      ],
    },
    {
      icon: Stethoscope,
      title: 'Diagnostic Services',
      description: 'On-site testing and diagnostic procedures for accurate and timely results.',
      details: [
        'Laboratory testing (blood work, urinalysis)',
        'EKG and cardiac monitoring',
        'Pulmonary function tests',
        'Basic radiology services',
        'Point-of-care testing',
      ],
    },
    {
      icon: Baby,
      title: 'Women\'s Health',
      description: 'Comprehensive care addressing the unique health needs of women.',
      details: [
        'Annual gynecological exams',
        'Contraceptive counseling',
        'Prenatal care coordination',
        'Menopause management',
        'Breast and cervical cancer screening',
      ],
    },
    {
      icon: UserCheck,
      title: 'Men\'s Health',
      description: 'Specialized care focusing on men\'s health issues and preventive screening.',
      details: [
        'Prostate health screening',
        'Testosterone level assessment',
        'Cardiovascular risk evaluation',
        'Men\'s wellness exams',
        'Sexual health counseling',
      ],
    },
    {
      icon: Thermometer,
      title: 'Specialty Referrals',
      description: 'Coordinated care with specialists when advanced treatment is needed.',
      details: [
        'Cardiology referrals',
        'Endocrinology consultations',
        'Dermatology services',
        'Orthopedic care coordination',
        'Mental health referrals',
      ],
    },
  ];

  const emergencyServices = [
    {
      icon: Clock,
      title: 'Same-Day Appointments',
      description: 'Urgent care appointments available for acute medical needs.',
    },
    {
      icon: Calendar,
      title: 'Extended Hours',
      description: 'Evening and weekend appointments for your convenience.',
    },
  ];

  return (
    <div className="py-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Medical Services</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive primary care services designed to meet all your healthcare needs under one roof.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Primary Care Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced medical team provides a full range of primary care services to keep you and your family healthy.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="text-sm text-gray-600 flex items-start">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency & Urgent Care */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Urgent Care & Accessibility</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              When you need care quickly, we're here for you with flexible scheduling and urgent care services.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {emergencyServices.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COVID-19 Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 rounded-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">COVID-19 Services</h2>
              <p className="text-lg text-gray-600">
                We continue to provide safe, comprehensive COVID-19 related care and testing.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">COVID-19 Testing</h3>
                <p className="text-sm text-gray-600">Rapid antigen and PCR testing available</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Vaccination</h3>
                <p className="text-sm text-gray-600">COVID-19 vaccines and boosters</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Stethoscope className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Long COVID Care</h3>
                <p className="text-sm text-gray-600">Management of post-COVID symptoms</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Need Medical Care?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule an appointment today or contact us to learn more about our services.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200">
              Schedule Appointment
            </button>
            <a
              href="tel:+15551234567"
              className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
            >
              Call (555) 123-4567
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;