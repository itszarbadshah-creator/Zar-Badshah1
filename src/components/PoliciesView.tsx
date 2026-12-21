import React from 'react';
import { DELIVERY_TEXT } from '../data/products';
import { motion } from 'motion/react';
import { ShieldCheck, Truck, RotateCcw, MessageSquare } from 'lucide-react';
import { PageId } from '../types';

interface PoliciesViewProps {
  onNavigate: (page: PageId) => void;
}

const sections = [
  {
    id: 'shipping',
    icon: Truck,
    title: 'Shipping Policy',
    paragraphs: [
      'Delivery is FREE across Pakistan on every order — no minimum purchase.',
      'Orders are dispatched within 24 hours in secure, premium bubble-wrapped boxes to prevent damage.',
      'Delivery takes 3–5 working days across Pakistan via TCS/Leopards. Major cities (Lahore, Karachi, Islamabad, Rawalpindi) usually receive parcels at the faster end of this range.',
      'Track your order anytime on this website: open the Track Order page and enter your order number (for example ZB-001) with your mobile number to see live status — Order Received, Confirmed, Dispatched or Delivered.',
      'Payment options: Cash on Delivery (pay the courier in cash when your parcel arrives) and EasyPaisa (0344-1211053, title: Zarbadshah Perfumes).'
    ]
  },
  {
    id: 'returns',
    icon: RotateCcw,
    title: 'Returns & Exchange Policy',
    paragraphs: [
      'We offer a hassle-free 7-day exchange policy. If you receive a damaged bottle, or if the scent does not match your expectations, you can return it to our warehouse for exchange.',
      'To be eligible for exchange, the bottle must be at least 95% full and in its original premium box.',
      'To start an exchange, message us on WhatsApp at +92 300 1211872 with your order ID and our team will guide you through the process.',
      '5ml Testers (Rs. 499) can be ordered on this website, and testers are also available at our Balakot outlet (Ahsaniya Cash & Carry Balakot).'
    ]
  },
  {
    id: 'privacy',
    icon: ShieldCheck,
    title: 'Privacy Policy',
    paragraphs: [
      'When you place an order, we collect only the details needed to deliver it: your name, phone/WhatsApp number, city and shipping address.',
      'Your details are used solely to process, dispatch and track your order, and to respond to your queries. We do not sell your personal information to third parties.',
      'Order details may be shared with our courier partners (TCS and Leopards) only to the extent required for delivery and tracking updates.',
      'For any privacy question, contact us at itszarbadshah@gmail.com or on WhatsApp at +92 300 1211872. Support hours are Monday to Saturday, 9 AM to 9 PM (PKT).'
    ]
  }
];

export default function PoliciesView({ onNavigate }: PoliciesViewProps) {
  return (
    <div className="bg-black py-20" id="policies-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-2 mb-14"
        >
          <span className="text-[10px] text-gold-400 font-bold uppercase tracking-[0.35em] block">Royal Assurance</span>
          <h1 className="text-3xl sm:text-4xl font-display text-white font-bold tracking-wider">Our Policies</h1>
          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md mx-auto mt-2">
            Clear promises, kept with honour. Everything you need to know about shipping, exchanges and your privacy.
          </p>
        </motion.div>

        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.section
              key={section.id}
              id={`policy-${section.id}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="bg-plum-900 border border-gold-400/15 hover:border-gold-400/35 transition-colors duration-300 p-7 sm:p-9"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="flex items-center justify-center w-11 h-11 rounded-full border border-gold-400/40 bg-gold-400/10 text-gold-400">
                  <section.icon className="w-5 h-5" />
                </span>
                <h2 className="text-lg sm:text-xl font-display text-white font-semibold tracking-wider">{section.title}</h2>
              </div>
              <div className="space-y-3">
                {section.paragraphs.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-gray-400 text-sm leading-relaxed font-sans">{paragraph}</p>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="text-center mt-14 space-y-4"
        >
          <p className="text-gray-400 text-sm">Still have a question about your order?</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/923001211872?text=Assalamualaikum%20Zarbadshah%2C%20I%20have%20a%20question%20about%20my%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gold-400 hover:bg-gold-300 text-black text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" /> Ask on WhatsApp
            </a>
            <button
              onClick={() => onNavigate('faqs')}
              className="px-6 py-3 bg-transparent hover:bg-white/5 text-gold-400 border border-gold-400/40 rounded-none text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer"
            >
              Read FAQs
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
