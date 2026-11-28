
import { Link, useLocation } from 'react-router-dom';

const pages = {
  '/about': {
    title: 'About MedMarket',
    description: 'Your trusted platform for discovering medicines and healthcare information.',
    content: 'MedMarket aims to make healthcare information and medicine discovery more accessible and convenient.',
  },
  '/health-articles': {
    title: 'Health Articles',
    description: 'Learn more about health, wellness and preventive care.',
    content: 'Explore health information and educational articles. Always consult a qualified healthcare professional for personal medical advice.',
  },
  '/diseases': {
    title: 'Diseases & Health Conditions',
    description: 'Understand common health conditions and their symptoms.',
    content: 'This section provides general educational information about health conditions. It is not a substitute for medical diagnosis or treatment.',
  },
  '/generic-medicines': {
    title: 'Understanding Generic Medicines',
    description: 'Learn about generic medicines and their role in healthcare.',
    content: 'Generic medicines contain the same active ingredients as their corresponding branded medicines. Ask your pharmacist or doctor before changing medicines.',
  },
  '/brands': {
    title: 'All Brands',
    description: 'Discover medicine and healthcare brands.',
    content: 'Browse available brands through the MedMarket medicine search section.',
  },
  '/faq': {
    title: 'FAQ & Help',
    description: 'Find answers and get assistance with MedMarket.',
    content: 'For assistance, contact us at aiwithharshverma@gmail.com or WhatsApp +91 8923356413.',
  },
  '/terms': {
    title: 'Terms & Conditions',
    description: 'Terms governing the use of MedMarket.',
    content: 'By using MedMarket, you agree to use the platform responsibly and provide accurate information. Orders, payments and services are subject to applicable laws and the terms displayed during checkout.',
  },
  '/privacy': {
    title: 'Privacy Policy',
    description: 'How MedMarket handles user information.',
    content: 'MedMarket should collect and use personal information only for clearly explained purposes, such as account management, orders and customer support. Contact us for privacy-related questions.',
  },
  '/editorial-policy': {
    title: 'Editorial Policy',
    description: 'Our approach to health information.',
    content: 'Health content should be accurate, understandable and based on reliable information. Educational content does not replace advice from qualified healthcare professionals.',
  },
  '/returns': {
    title: 'Returns & Cancellations',
    description: 'Information about order cancellations and returns.',
    content: 'Return and cancellation requests are subject to applicable laws, product eligibility and the policies communicated at the time of purchase. Contact support for assistance.',
  },
  '/price-guarantee': {
    title: 'Lowest Price Guarantee',
    description: 'Information about pricing and promotional offers.',
    content: 'Product prices and offers may change. The applicable price is the one displayed at checkout before payment confirmation.',
  },
};

const InfoPages = () => {
  const { pathname } = useLocation();
  const page = pages[pathname];

  if (!page) return null;

  return (
    <section className="min-h-[65vh] px-5 py-16">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 p-8 sm:p-12">
        <p className="text-sm font-semibold text-green-600 mb-3">
          MEDMARKET
        </p>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
          {page.title}
        </h1>

        <p className="text-lg text-slate-500 mb-8">
          {page.description}
        </p>

        <div className="border-t border-slate-100 pt-7">
          <p className="text-slate-700 leading-8">
            {page.content}
          </p>
        </div>

        <Link
          to="/search"
          className="inline-block mt-10 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl transition"
        >
          Back to MedMarket
        </Link>
      </div>
    </section>
  );
};

export default InfoPages;
