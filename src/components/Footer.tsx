import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageCircle,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";

const Footer = () => {
  const quickLinks = {
    ministries: ["Discipleship", "Evangelism", "Outreach", "Follow-up"],
    departments: ["Finance", "Law", "Construction", "Media"],
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Church Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-2">
                World Missionary Church International
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Raising Disciples, Planting Churches, Transforming Nations.
              </p>
            </div>

            {/* Service Times */}
            <div>
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Clock size={20} className="text-yellow-400" />
                Service Times
              </h4>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Sunday Service:</span>
                  <span>8:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Mid-week Service:</span>
                  <span>Wed 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Prayer Meeting:</span>
                  <span>Fri 7:30 PM</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Location & Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <MapPin size={20} className="text-yellow-400" />
                Location
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Behind Redco Bungalows
                <br />
                Madina
                <br />
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-lg">Contact Info</h4>
              <div className="space-y-2">
                <a
                  href="tel:+233241103181"
                  className="flex items-center gap-3 text-gray-300 hover:text-yellow-400 transition-colors"
                >
                  <Phone size={18} />
                  +233 241103181
                </a>
                <a
                  href="https://wa.me/233241103181"
                  className="flex items-center gap-3 text-gray-300 hover:text-yellow-400 transition-colors"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </a>
                <a
                  href="mailto:worldmissionarychurchint@gmail.com"
                  className="flex items-center gap-3 text-gray-300 hover:text-yellow-400 transition-colors"
                >
                  <Mail size={18} />
                  worldmissionarychurchint@gmail.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h4 className="font-semibold text-lg mb-3">Ministries</h4>
              <ul className="space-y-2">
                {quickLinks.ministries.map((ministry, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-yellow-400 transition-colors"
                    >
                      {ministry}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-3">Departments</h4>
              <ul className="space-y-2">
                {quickLinks.departments.map((department, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-yellow-400 transition-colors"
                    >
                      {department}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div>
              <h4 className="font-semibold text-lg mb-3">Follow Us</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="bg-blue-600 hover:bg-blue-700 p-3 rounded-full transition-colors"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="#"
                  className="bg-blue-400 hover:bg-blue-500 p-3 rounded-full transition-colors"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href="#"
                  className="bg-pink-600 hover:bg-pink-700 p-3 rounded-full transition-colors"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  className="bg-red-600 hover:bg-red-700 p-3 rounded-full transition-colors"
                >
                  <Youtube size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-3">Newsletter</h4>
              <p className="text-gray-300 mb-4">
                Stay updated with our latest news and events.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:border-yellow-400 focus:outline-none"
                />
                <button className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 px-6 py-2 rounded-lg font-semibold transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-400 text-center md:text-left">
            © 2025 World Missionary Church International. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
