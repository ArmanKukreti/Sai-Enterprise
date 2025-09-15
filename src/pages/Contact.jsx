import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  User,
  MessageSquare,
  Calendar,
  Wrench,
} from "lucide-react";

const Contact = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    craneType: "",
    projectLocation: "",
    startDate: "",
    duration: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry! We will contact you soon.");
  };

  // Multiple phone numbers and emails for easy scalability
  const phoneNumbers = ["+91 93762 11981", "+91 94275 06124"];
  const emails = [
    "info@saienterprisecrane.com",
    "saienterprisecrane@gmail.com",
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Numbers",
      infoList: phoneNumbers,
      description: "24/7 Emergency Hotline",
      type: "phone",
    },
    {
      icon: Mail,
      title: "Email Addresses",
      infoList: emails,
      description: "Send us your requirements",
      type: "email",
    },
    {
      icon: MapPin,
      title: "Office Address",
      infoList: [
        "1, Star apartment, Nr. Hanumanji Mandir Vadsar GIDC road, Vadodara, Gujarat, 390010",
      ],
      description: "Visit our head office",
      type: "address",
    },
    {
      icon: Clock,
      title: "Working Hours",
      infoList: ["24/7 Available"],
      description: "Emergency services always",
      type: "text",
    },
  ];

  const craneTypes = [
    { value: "", label: "Select Crane Type" },
    { value: "small", label: "Small Capacity Cranes (12-50 tonnes)" },
    { value: "medium", label: "Medium Capacity Cranes (60-250 tonnes)" },
    { value: "heavy", label: "Heavy Capacity (300-800 tonnes)" },
    { value: "boom-lift", label: "Boom Lift" },
    { value: "consultation", label: "Not Sure - Need Consultation" },
  ];

  const officeLocations = [
    {
      city: "Office",
      address:
        "1, Star apartment, Nr. Hanumanji Mandir Vadsar GIDC road, Vadodara, Gujarat, 390010",
      phone: ["+919376211981", "+919427506124"],
      email: "mumbai@saienterprise.com",
    },
    {
      city: "Registered Office Address",
      address:
        "GF/09, NEELKANTH RESIDENCY, OPP UMA VIDHYALAL SCHOOL, TARSALI, Vadodara, Gujarat, 390009",
      phone: ["+919376211981", "+919427506124"],
    },
  ];

  const formatPhoneNumber = (number) => {
    const numStr = number.toString();
    if (numStr.startsWith("+91")) {
      return `+91 ${numStr.slice(3, 8)} ${numStr.slice(8)}`;
    }
    return numStr;
  };

  return (
    <>
      <Helmet>
        <title>
          Contact Sai Enterprise - Get Free Crane Rental Quote | 24/7 Service
        </title>
        <meta
          name="description"
          content="Contact Sai Enterprise for crane rental services. Call +91 93762 11981 for 24/7 emergency service. Get free quotes for mobile, tower, crawler cranes."
        />
        <meta
          name="keywords"
          content="contact crane rental, crane hiring quote, emergency crane service, Mumbai crane rental contact, construction equipment rental"
        />
      </Helmet>

      {/* Hero Section */}
      <section
        className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
        style={{ marginTop: "140px" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url(./assets/hero.jpg)",
          }}
        ></div>

        <div
          className="relative container text-center"
          style={{
            maxWidth: "1200px",
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: "16px",
            paddingRight: "16px",
            paddingTop: "96px",
            paddingBottom: "96px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="bg-yellow-500 text-black font-bold text-sm inline-block"
              style={{ padding: "8px 16px", marginBottom: "24px" }}
            >
              CONTACT US
            </div>
            <h1
              className="text-4xl lg:text-6xl font-bold"
              style={{ marginBottom: "24px" }}
            >
              Get Your <span className="text-yellow-500">Free Quote</span> Today
            </h1>
            <p
              className="text-xl text-gray-300 max-w-3xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              Ready to start your project? Contact us for instant quotes,
              emergency services, or any crane rental requirements. We're here
              24/7 to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section
        className="bg-white"
        style={{ paddingTop: "96px", paddingBottom: "64px" }}
      >
        <div
          className="container"
          style={{
            maxWidth: "1200px",
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: "16px",
            paddingRight: "16px",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-gray-50 hover:bg-yellow-50 transition-all duration-300 group hover:shadow-lg"
                style={{ padding: "32px 24px" }}
              >
                <info.icon
                  className="w-12 h-12 text-yellow-500 group-hover:text-yellow-600 transition-colors"
                  style={{
                    marginLeft: "auto",
                    marginRight: "auto",
                    marginBottom: "16px",
                  }}
                />
                <h3
                  className="text-xl font-bold text-gray-800"
                  style={{ marginBottom: "8px" }}
                >
                  {info.title}
                </h3>
                <div
                  className="text-gray-900 font-semibold"
                  style={{ marginBottom: "4px" }}
                >
                  {info.infoList.map((item, idx) => (
                    <div key={idx}>
                      {info.type === "phone" ? (
                        <a
                          href={`tel:${item}`}
                          className="hover:text-yellow-600"
                        >
                          {item}
                        </a>
                      ) : info.type === "email" ? (
                        <a
                          href={`mailto:${item}`}
                          className="hover:text-yellow-600"
                        >
                          {item}
                        </a>
                      ) : (
                        <span>{item}</span>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-gray-600 text-sm">{info.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map Section */}
      <section
        className="bg-gray-50"
        style={{ paddingTop: "64px", paddingBottom: "96px" }}
      >
        <div
          className="container"
          style={{
            maxWidth: "1200px",
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: "16px",
            paddingRight: "16px",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white shadow-lg" style={{ padding: "48px" }}>
                <div
                  className="bg-yellow-500 text-black font-bold text-sm inline-block"
                  style={{ padding: "8px 16px", marginBottom: "24px" }}
                >
                  REQUEST QUOTE
                </div>
                <h2
                  className="text-3xl font-bold text-gray-800"
                  style={{ marginBottom: "24px" }}
                >
                  Get Free Instant Quote
                </h2>
                <p className="text-gray-600" style={{ marginBottom: "32px" }}>
                  Fill out the form below and we'll get back to you within 30
                  minutes with a detailed quote for your project.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        className="block text-sm font-bold text-gray-700"
                        style={{ marginBottom: "8px" }}
                      >
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-300 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-colors"
                          style={{
                            paddingLeft: "48px",
                            paddingRight: "16px",
                            paddingTop: "12px",
                            paddingBottom: "12px",
                          }}
                          placeholder="Enter your full name"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        className="block text-sm font-bold text-gray-700"
                        style={{ marginBottom: "8px" }}
                      >
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-300 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-colors"
                          style={{
                            paddingLeft: "48px",
                            paddingRight: "16px",
                            paddingTop: "12px",
                            paddingBottom: "12px",
                          }}
                          placeholder="Enter your phone number"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        className="block text-sm font-bold text-gray-700"
                        style={{ marginBottom: "8px" }}
                      >
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-300 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-colors"
                          style={{
                            paddingLeft: "48px",
                            paddingRight: "16px",
                            paddingTop: "12px",
                            paddingBottom: "12px",
                          }}
                          placeholder="Enter your email address"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        className="block text-sm font-bold text-gray-700"
                        style={{ marginBottom: "8px" }}
                      >
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full border border-gray-300 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-colors"
                        style={{ padding: "12px 16px" }}
                        placeholder="Enter company name"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-sm font-bold text-gray-700"
                      style={{ marginBottom: "8px" }}
                    >
                      Crane Type Required *
                    </label>
                    <div className="relative">
                      <Wrench className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select
                        name="craneType"
                        value={formData.craneType}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-colors appearance-none"
                        style={{
                          paddingLeft: "48px",
                          paddingRight: "16px",
                          paddingTop: "12px",
                          paddingBottom: "12px",
                        }}
                      >
                        {craneTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        className="block text-sm font-bold text-gray-700"
                        style={{ marginBottom: "8px" }}
                      >
                        Project Location *
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="projectLocation"
                          value={formData.projectLocation}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-300 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-colors"
                          style={{
                            paddingLeft: "48px",
                            paddingRight: "16px",
                            paddingTop: "12px",
                            paddingBottom: "12px",
                          }}
                          placeholder="Enter project location"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        className="block text-sm font-bold text-gray-700"
                        style={{ marginBottom: "8px" }}
                      >
                        Start Date *
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="date"
                          name="startDate"
                          value={formData.startDate}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-300 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-colors"
                          style={{
                            paddingLeft: "48px",
                            paddingRight: "16px",
                            paddingTop: "12px",
                            paddingBottom: "12px",
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-sm font-bold text-gray-700"
                      style={{ marginBottom: "8px" }}
                    >
                      Project Duration
                    </label>
                    <input
                      type="text"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className="w-full border border-gray-300 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-colors"
                      style={{ padding: "12px 16px" }}
                      placeholder="e.g., 2 weeks, 3 months"
                    />
                  </div>

                  <div>
                    <label
                      className="block text-sm font-bold text-gray-700"
                      style={{ marginBottom: "8px" }}
                    >
                      Additional Requirements
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full border border-gray-300 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-colors resize-vertical"
                        style={{
                          paddingLeft: "48px",
                          paddingRight: "16px",
                          paddingTop: "12px",
                          paddingBottom: "12px",
                        }}
                        placeholder="Describe your specific requirements, lifting capacity needed, site conditions, etc."
                      ></textarea>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-yellow-500 text-black font-bold hover:bg-yellow-600 transition-colors duration-200 flex items-center justify-center"
                    style={{ padding: "16px" }}
                  >
                    <Send className="w-5 h-5" style={{ marginRight: "8px" }} />
                    GET FREE QUOTE
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Office Locations */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white shadow-lg" style={{ padding: "48px" }}>
                <div
                  className="bg-yellow-500 text-black font-bold text-sm inline-block"
                  style={{ padding: "8px 16px", marginBottom: "24px" }}
                >
                  OUR LOCATIONS
                </div>
                <h2
                  className="text-3xl font-bold text-gray-800"
                  style={{ marginBottom: "24px" }}
                >
                  Visit Our Office
                </h2>

                <div className="flex flex-col gap-6">
                  {officeLocations.map((location) => (
                    <div
                      key={location.city}
                      className="border-b border-gray-200 last:border-0"
                      style={{ paddingBottom: "24px" }}
                    >
                      <h3
                        className="text-lg font-bold text-gray-800"
                        style={{ marginBottom: "8px" }}
                      >
                        {location.city}
                      </h3>
                      <div className="flex flex-col gap-2 text-gray-600">
                        {/* Address */}
                        <div className="flex items-start">
                          <MapPin
                            className="w-4 h-4 text-yellow-500 flex-shrink-0"
                            style={{ marginRight: "8px", marginTop: "2px" }}
                          />
                          <span>{location.address}</span>
                        </div>

                        {/* Phones */}
                        <div className="flex items-center gap-3 flex-wrap">
                          {location.phone.map((number, index) => (
                            <div key={index} className="flex items-center">
                              <Phone
                                className="w-4 h-4 text-yellow-500 flex-shrink-0"
                                style={{ marginRight: "8px" }}
                              />
                              <a
                                href={`tel:${number}`}
                                className="hover:text-yellow-600"
                              >
                                {formatPhoneNumber(number)}
                              </a>
                            </div>
                          ))}
                        </div>

                        {/* Emails (optional) */}
                        {location.email && (
                          <div className="flex flex-col items-start">
                            <div className="flex items-center justify-center">
                              <Mail
                                className="w-4 h-4 text-yellow-500 flex-shrink-0"
                                style={{ marginRight: "8px" }}
                              />
                              <a
                                href={`mailto:${location.email}`}
                                className="hover:text-yellow-600"
                              >
                                {location.email}
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Emergency Contact */}
                <div
                  className="bg-red-50 border-l-4 border-red-500"
                  style={{ padding: "16px", marginTop: "32px" }}
                >
                  <div
                    className="flex items-center"
                    style={{ marginBottom: "8px" }}
                  >
                    <Clock
                      className="w-5 h-5 text-red-500"
                      style={{ marginRight: "8px" }}
                    />
                    <h4 className="font-bold text-red-800">
                      24/7 Emergency Service
                    </h4>
                  </div>
                  <p
                    className="text-red-700 text-sm"
                    style={{ marginBottom: "8px" }}
                  >
                    For urgent crane requirements and emergency services, call
                    us anytime:
                  </p>
                  <a
                    href="tel:+919376211981"
                    className="text-red-600 font-bold text-lg hover:text-red-700"
                  >
                    +91 93762 11981
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section
        className="bg-white"
        style={{ paddingTop: "0", paddingBottom: "96px" }}
      >
        <div
          className="container"
          style={{
            maxWidth: "1200px",
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: "16px",
            paddingRight: "16px",
          }}
        >
          <div className="bg-gray-200 h-96 flex items-center justify-center shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1890554.5232348763!2d70.74711555625!3d22.259447500000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc517d2977983%3A0x7177e72d2e215c9d!2sSai%20Enterprise!5e0!3m2!1sen!2sin!4v1757941387302!5m2!1sen!2sin"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Company Location Map"
              className="w-full h-full border-0"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
