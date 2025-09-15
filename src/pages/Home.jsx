import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Helmet } from "react-helmet";
import {
  ArrowRight,
  Shield,
  Clock,
  Award,
  Users,
  CheckCircle,
  Star,
} from "lucide-react";

const Home = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const stats = [
    { number: "25+", label: "Years Experience", icon: Award },
    { number: "50+", label: "Crane Fleet", icon: Shield },
    { number: "800T", label: "Max Capacity", icon: CheckCircle },
    { number: "500+", label: "Happy Clients", icon: Users },
  ];

  const carouselImages = [
    {
      id: 1,
      image: "./assets/home/image1.jpg",
      alt: "crane Image",
    },
    {
      id: 2,
      image: "./assets/home/image2.jpg",
      alt: "crane Image",
    },
    {
      id: 3,
      image: "./assets/home/image3.jpg",
      alt: "crane Image",
    },
    {
      id: 4,
      image: "./assets/home/image4.jpg",
      alt: "crane Image",
    },
  ];

  const services = [
    {
      title: "Small Capacity Cranes",
      description:
        "Perfect for tight spaces and quick jobs, these cranes offer flexibility and fast deployment on smaller sites.",
      capacity: "12T - 50T",
      image: "./assets/cranes/15T crane.png",
    },
    {
      title: "Medium Capacity Cranes",
      description:
        "The go-to choice for most industrial and construction projects, blending power with on-site adaptability.",
      capacity: "60T - 250T",
      image: "./assets/cranes/250T crane.png",
    },
    {
      title: "Heavy Capacity Cranes",
      description:
        "Engineered for the heaviest lifts, these giants tackle oversized loads and demanding infrastructure projects.",
      capacity: "300T - 800T",
      image: "./assets/cranes/350T crane.jpg",
    },
    {
      title: "JLG Boom Lift",
      description:
        "Ideal for accessing high and hard-to-reach areas, JLG boom lifts provide safe elevated working platforms for maintenance, construction, and installation tasks.",
      capacity: "Up to 150 ft reach",
      image: "./assets/cranes/JLG.png",
    },
    {
      title: "Truck Mounted Boom Lift",
      description:
        "A versatile and mobile solution, truck-mounted boom lifts allow quick setup and efficient elevated work for outdoor projects such as signage, lighting, and maintenance.",
      capacity: "Up to 35 ft reach",
      image: "./assets/cranes/truck-mounted-boomlift.jpg",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
  };

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, [carouselImages.length]);

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
    );
    resetTimer();
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    resetTimer();
  };

  return (
    <>
      <Helmet>
        <title>Sai Enterprise - Leading Crane Hiring Services</title>
        <meta
          name="description"
          content="Sai Enterprise offers premium crane hiring services with 50+ fleet ranging from 12T to 800T capacity. 25+ years experience, 24/7 emergency service. Contact us today!"
        />
        <meta
          name="keywords"
          content="crane hiring, crane rental, mobile crane, tower crane, construction equipment, Mumbai crane services, industrial crane, emergency crane service"
        />
        <meta
          property="og:title"
          content="Sai Enterprise - Leading Crane Hiring Services Since 2000"
        />
        <meta
          property="og:description"
          content="Premium crane hiring services with 50+ fleet ranging from 12T to 800T capacity. Trusted by 500+ clients."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero Section */}
      <section
        className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden"
        style={{ marginTop: "120px" }}
      >
        <div className="relative flex flex-col lg:flex-row w-full h-[50vh] sm:h-[85vh]">
          <motion.div
            key={carouselImages[currentIndex].id}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full h-full"
          >
            <img
              src={carouselImages[currentIndex].image}
              alt={carouselImages[currentIndex].alt}
              className="w-full h-full object-contain sm:object-cover"
              style={{ maxHeight: "85vh" }}
            />
          </motion.div>

          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute top-0 left-0 z-30 flex items-center justify-center h-full cursor-pointer group"
            style={{ padding: "0 16px" }}
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 hover:bg-white/50">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 6 10"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 1 1 5l4 4"
                />
              </svg>
            </span>
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            className="absolute top-0 right-0 z-30 flex items-center justify-center h-full cursor-pointer group"
            style={{ padding: "0 16px" }}
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 hover:bg-white/50">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 6 10"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 9 4-4-4-4"
                />
              </svg>
            </span>
          </button>

          {/* Carousel Indicators */}
          <div
            className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2"
            style={{ marginLeft: "auto", marginRight: "auto" }}
          >
            {carouselImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? "bg-yellow-500 w-6" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        <div
          className="relative container"
          style={{
            maxWidth: "1200px",
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: "16px",
            paddingRight: "16px",
            paddingTop: "128px",
            paddingBottom: "128px",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div
                className="inline-block bg-yellow-500 text-black font-bold text-sm"
                style={{ padding: "8px 16px", marginBottom: "24px" }}
              >
                SINCE 2000 • TRUSTED BY 500+ CLIENTS
              </div>
              <h1
                className="text-4xl lg:text-6xl font-bold leading-tight"
                style={{ marginBottom: "24px" }}
              >
                Premier <span className="text-yellow-500">Crane Hiring</span>{" "}
                Services
              </h1>
              <p
                className="text-xl text-gray-300"
                style={{ marginBottom: "32px" }}
              >
                Experience excellence with our fleet of 50+ cranes ranging from
                12T to 800T capacity. 25+ years of trusted service with 24/7
                emergency support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-4">
                <Link
                  to="/contact"
                  className="bg-yellow-500 text-black font-bold hover:bg-yellow-600 transition-all duration-200 flex items-center justify-center group"
                  style={{ padding: "16px 32px" }}
                >
                  GET FREE QUOTE
                  <ArrowRight
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    style={{ marginLeft: "8px" }}
                  />
                </Link>
                <Link
                  to="/services"
                  className="border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-200 font-bold flex items-center justify-center"
                  style={{ padding: "16px 32px" }}
                >
                  VIEW SERVICES
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm text-center border border-white/20"
                  style={{ padding: "24px 16px" }}
                >
                  <stat.icon
                    className="w-8 h-8 text-yellow-500"
                    style={{
                      marginLeft: "auto",
                      marginRight: "auto",
                      marginBottom: "12px",
                    }}
                  />
                  <div
                    className="text-3xl font-bold text-yellow-500"
                    style={{ marginBottom: "8px" }}
                  >
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        className="bg-white"
        style={{ paddingTop: "96px", paddingBottom: "96px" }}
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div
                className="bg-yellow-500 text-black font-bold text-sm inline-block"
                style={{ padding: "8px 16px", marginBottom: "24px" }}
              >
                ABOUT SAI ENTERPRISE
              </div>
              <h2
                className="text-3xl lg:text-4xl font-bold text-gray-800"
                style={{ marginBottom: "24px" }}
              >
                25+ Years of Excellence in Crane Services
              </h2>
              <p className="text-gray-600" style={{ marginBottom: "24px" }}>
                Since 2000, Sai Enterprise has been a trusted partner in the
                construction and industrial sectors, providing reliable crane
                hiring services across India. Our commitment to safety,
                efficiency, and customer satisfaction has made us a leader in
                the industry.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle
                    className="w-5 h-5 text-green-500"
                    style={{ marginRight: "12px" }}
                  />
                  <span className="text-gray-700">
                    Decades of Industry Expertise
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle
                    className="w-5 h-5 text-green-500"
                    style={{ marginRight: "12px" }}
                  />
                  <span className="text-gray-700">
                    24/7 Emergency Service Available
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle
                    className="w-5 h-5 text-green-500"
                    style={{ marginRight: "12px" }}
                  />
                  <span className="text-gray-700">
                    Experienced Operators & Technicians
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle
                    className="w-5 h-5 text-green-500"
                    style={{ marginRight: "12px" }}
                  />
                  <span className="text-gray-700">
                    Comprehensive Insurance Coverage
                  </span>
                </div>
              </div>
              <Link
                to="/about"
                className="bg-gray-900 text-white font-bold hover:bg-gray-800 transition-colors duration-200 inline-flex items-center group"
                style={{ padding: "16px 32px", marginTop: "32px" }}
              >
                LEARN MORE
                <ArrowRight
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  style={{ marginLeft: "8px" }}
                />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 0 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="./assets/gallery/image8.jpg"
                alt="Sai Enterprise Crane Operations"
                className="w-full h-full object-cover shadow-lg"
              />
              <div
                className="absolute -bottom-6 -right-6 bg-yellow-500 text-black font-bold text-center"
                style={{ padding: "24px" }}
              >
                <div className="text-3xl font-bold">25+</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        className="bg-gray-50"
        style={{ paddingTop: "96px", paddingBottom: "96px" }}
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
            style={{ marginBottom: "64px" }}
          >
            <div
              className="bg-yellow-500 text-black font-bold text-sm inline-block"
              style={{ padding: "8px 16px", marginBottom: "24px" }}
            >
              OUR SERVICES
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-gray-800"
              style={{ marginBottom: "16px" }}
            >
              Complete Crane Solutions
            </h2>
            <p
              className="text-gray-600 text-lg max-w-2xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              From 12T mobile cranes to 800T tower cranes, we provide
              comprehensive lifting solutions for all your construction and
              industrial needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 group overflow-hidden"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div
                    className="absolute top-4 right-4 bg-yellow-500 text-black font-bold text-xs"
                    style={{ padding: "4px 8px" }}
                  >
                    {service.capacity}
                  </div>
                </div>
                <div style={{ padding: "24px" }}>
                  <h3
                    className="text-xl font-bold text-gray-800"
                    style={{ marginBottom: "12px" }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-gray-600" style={{ marginBottom: "16px" }}>
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="text-yellow-600 font-semibold hover:text-yellow-700 flex items-center group"
                  >
                    Learn More
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      style={{ marginLeft: "8px" }}
                    />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
            style={{ marginTop: "48px" }}
          >
            <Link
              to="/services"
              className="bg-yellow-500 text-black font-bold hover:bg-yellow-600 transition-colors duration-200"
              style={{ padding: "16px 32px" }}
            >
              VIEW ALL SERVICES
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-transparent"></div>
        <div
          className="relative container"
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
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div
              className="flex justify-center items-center"
              style={{ marginBottom: "24px" }}
            >
              <Clock
                className="w-8 h-8 text-yellow-500"
                style={{ marginRight: "12px" }}
              />
              <span className="text-yellow-500 font-bold text-lg">
                24/7 EMERGENCY SERVICE
              </span>
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold"
              style={{ marginBottom: "16px" }}
            >
              Need a Crane? We're Here to Help!
            </h2>
            <p
              className="text-gray-300 text-lg"
              style={{ marginBottom: "32px" }}
            >
              Get instant quotes and emergency crane services. Our team is ready
              24/7 to support your project needs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-4">
              <Link
                to="/contact"
                className="bg-yellow-500 text-black font-bold hover:bg-yellow-600 transition-colors duration-200"
                style={{ padding: "16px 32px" }}
              >
                GET INSTANT QUOTE
              </Link>
              <a
                href="tel:+919376211981"
                className="border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all duration-200 font-bold"
                style={{ padding: "16px 32px" }}
              >
                CALL NOW: +91 93762 11981
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
