import React from 'react';
import { Award, GraduationCap, Heart, Users } from 'lucide-react';

const About: React.FC = () => {
  const providers = [
    {
      name: 'Dr. Nikita Gore, MD',
      title: 'Founder & Lead Physician',
      education: 'MD - Johns Hopkins University',
      specialties: ['Family Medicine', 'Preventive Care', 'Chronic Disease Management'],
      image: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Dr. Gore founded Gore Medical Group in 2004 with a vision of providing personalized, comprehensive healthcare. With over 20 years of experience in family medicine, she is passionate about preventive care and building long-term relationships with her patients.',
    },
    {
      name: 'Dr. Sarah Martinez, MD',
      title: 'Family Medicine Physician',
      education: 'MD - University of California, San Francisco',
      specialties: ['Women\'s Health', 'Pediatric Care', 'Geriatric Medicine'],
      image: 'https://images.pexels.com/photos/5407764/pexels-photo-5407764.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Dr. Martinez joined our practice in 2018, bringing expertise in women\'s health and pediatric care. She is fluent in Spanish and is dedicated to providing culturally sensitive care to our diverse patient population.',
    },
    {
      name: 'Dr. Robert Kim, MD',
      title: 'Internal Medicine Physician',
      education: 'MD - Harvard Medical School',
      specialties: ['Internal Medicine', 'Diabetes Management', 'Cardiology'],
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Dr. Kim specializes in internal medicine with a focus on diabetes management and cardiovascular health. He believes in empowering patients through education and collaborative care planning.',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'We treat every patient with empathy, respect, and understanding.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for the highest standards in medical care and service.',
    },
    {
      icon: Users,
      title: 'Family-Centered',
      description: 'We care for patients of all ages and understand family dynamics.',
    },
    {
      icon: GraduationCap,
      title: 'Continuous Learning',
      description: 'We stay current with the latest medical advances and best practices.',
    },
  ];

  return (
    <div className="py-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">About Gore Medical Group</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Dedicated to providing exceptional primary care with a personal touch. 
            Our experienced team has been serving the community for over two decades.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 2004 by Dr. Nikita Gore, Gore Medical Group began with a simple mission: 
                  to provide comprehensive, compassionate healthcare that treats the whole person, not just symptoms.
                </p>
                <p>
                  Over the past 20 years, we've grown from a single-physician practice to a multi-provider 
                  medical group serving thousands of families in our community. Despite our growth, we've 
                  maintained our commitment to personalized care and building lasting relationships with our patients.
                </p>
                <p>
                  Today, our team of board-certified physicians, nurse practitioners, and support staff 
                  continues to uphold the values of excellence, compassion, and integrity that define our practice.
                </p>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/4173220/pexels-photo-4173220.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Medical team"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do and shape the care we provide to our patients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Providers */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Our Providers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced team of physicians is dedicated to providing you with the highest quality care.
            </p>
          </div>
          <div className="space-y-12">
            {providers.map((provider, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <img
                    src={provider.image}
                    alt={provider.name}
                    className="rounded-lg shadow-lg w-full max-w-md mx-auto"
                  />
                </div>
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{provider.name}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{provider.title}</p>
                  <p className="text-gray-600 mb-4">{provider.education}</p>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Specialties:</h4>
                    <div className="flex flex-wrap gap-2">
                      {provider.specialties.map((specialty, specIndex) => (
                        <span key={specIndex} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600">{provider.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Our Mission</h2>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            "To provide comprehensive, compassionate, and personalized healthcare that empowers our patients 
            to achieve their best possible health. We are committed to building lasting relationships based on 
            trust, respect, and excellence in medical care."
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;