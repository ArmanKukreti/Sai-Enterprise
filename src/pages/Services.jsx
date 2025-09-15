import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import {
  CheckCircle,
  Clock,
  Shield,
  Wrench,
  ArrowRight,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const services = [
    {
      title: "Small Capacity Cranes",
      capacity: "12T - 50T",
      description:
        "Perfect for tight spaces and quick jobs, these cranes offer flexibility, maneuverability, and rapid deployment for smaller project sites.",
      features: [
        "Rough terrain and truck-mounted options",
        "Compact and versatile design",
        "Quick mobilization and setup",
        "Certified operators",
        "Regularly maintained fleet",
      ],
      applications: [
        "Residential construction",
        "Factory floor material handling",
        "Equipment installation",
        "Small infrastructure projects",
        "Confined site operations",
      ],
      image: "./assets/cranes/15T crane.jpg",
    },
    {
      title: "Medium Capacity Cranes",
      capacity: "60T - 250T",
      description:
        "The go-to choice for most industrial and construction jobs, combining lifting power with adaptability across varied terrains and project sites.",
      features: [
        "All-terrain crane options",
        "Balanced power and mobility",
        "Quick setup for mid-sized projects",
        "Advanced safety systems",
        "Highly adaptable design",
      ],
      applications: [
        "Commercial construction",
        "Bridge and flyover erection",
        "Industrial installations",
        "Utility projects",
        "Wind energy and telecom work",
      ],
      image: "./assets/gallery/image3.jpg",
    },
    {
      title: "Heavy Capacity Cranes",
      capacity: "300T to 800T",
      description:
        "Engineered for the heaviest lifts, these cranes handle oversized loads, mega-projects, and extreme lifting challenges with unmatched precision.",
      features: [
        "Lattice boom crawler and all-terrain cranes",
        "Extreme lifting capacities",
        "Long reach and heavy-duty booms",
        "Engineered for complex lifts",
        "Expert rigging and crew",
      ],
      applications: [
        "Power plant construction",
        "Large infrastructure projects",
        "Mining and petrochemical sites",
        "Industrial machinery installation",
        "Mega-scale construction",
      ],
      image: "./assets/cranes/350T crane.jpg",
    },
    {
      title: "Forklift Services",
      capacity: "Varied Capacities",
      description:
        "Reliable forklifts for precise material movement in warehouses, factories, and logistics operations. Designed for safety and efficiency.",
      features: [
        "Indoor and outdoor operation",
        "Variety of load capacities",
        "Easy maneuverability",
        "Trained operators",
        "Cost-effective solutions",
      ],
      applications: [
        "Warehouse logistics",
        "Material handling",
        "Manufacturing plants",
        "Construction sites",
        "Retail distribution",
      ],
      image: "./assets/cranes/Forklift.jpg",
    },
    {
      title: "JLG Boom Lift",
      capacity: "Up to 150 ft Reach",
      description:
        "Telescopic and articulating boom lifts for elevated access and precision positioning. Built for height, outreach, and operator safety.",
      features: [
        "Excellent horizontal outreach",
        "Telescopic & articulating options",
        "Enhanced safety systems",
        "Rough terrain capability",
        "Easy maneuverability",
      ],
      applications: [
        "Building maintenance",
        "Electrical installation",
        "Signage and advertising work",
        "Construction elevation access",
        "Event setups",
      ],
      image: "./assets/cranes/JLG.png",
    },
    {
      title: "Truck-Mounted Boom Lift",
      capacity: "Up to 35 ft Reach",
      description:
        "Mounted on commercial trucks for easy mobility and rapid deployment—perfect for urban and highway maintenance projects.",
      features: [
        "Road-legal mobility",
        "Quick deployment",
        "Compact for city work",
        "Stable and secure",
        "Cost-efficient access solution",
      ],
      applications: [
        "Streetlight maintenance",
        "Billboard and signage work",
        "Tree trimming",
        "Urban construction",
        "Highway inspections",
      ],
      image: "./assets/cranes/truck-mounted-boomlift.jpg",
    },
    {
      title: "Emergency Crane Service",
      capacity: "All Capacities (12T–800T)",
      description:
        "24/7 emergency crane service for urgent lifts, recovery operations, and disaster response, backed by a skilled crew and full insurance.",
      features: [
        "Round-the-clock availability",
        "Rapid emergency response",
        "Full range of crane capacities",
        "Experienced recovery team",
        "Comprehensive insurance coverage",
      ],
      applications: [
        "Accident recovery",
        "Disaster response",
        "Emergency repairs",
        "Urgent heavy lifting",
        "Equipment breakdown support",
      ],
      image: "./assets/gallery/image10.jpg",
    },
  ];

  const additionalServices = [
    {
      icon: Wrench,
      title: "Rigging & Lifting Services",
      description:
        "Expert rigging and lifting solutions to ensure safe, efficient handling of heavy and sensitive loads at your site.",
    },
    {
      icon: Shield,
      title: "Safety First",
      description:
        "We prioritize safety with well-maintained equipment, trained operators, and strict adherence to industry safety standards.",
    },
    {
      icon: CheckCircle,
      title: "Equipment Maintenance",
      description:
        "Routine maintenance and thorough pre-operation checks on all machinery to ensure reliability and minimize downtime.",
    },
    {
      icon: Clock,
      title: "Project Planning & Support",
      description:
        "End-to-end planning and on-site support for complex lifting operations, ensuring timely and cost-effective execution.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Crane Rental Services - Mobile, Tower, Crawler Cranes | Sai Enterprise
        </title>
        <meta
          name="description"
          content="Comprehensive crane rental services: Mobile cranes (12T-800T), All-terrain cranes. 24/7 emergency service available."
        />
        <meta
          name="keywords"
          content="mobile crane rental, all terrain crane, pick and carry crane, emergency crane service, construction equipment rental"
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
            backgroundImage:
              "url(./assets/hero.jpg)",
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
              OUR SERVICES
            </div>
            <h1
              className="text-4xl lg:text-6xl font-bold"
              style={{ marginBottom: "24px" }}
            >
              Complete <span className="text-yellow-500">Crane Solutions</span>
            </h1>
            <p
              className="text-xl text-gray-300 max-w-3xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              From 12T mobile cranes to 800T Mobile cranes, we provide
              comprehensive lifting solutions for all your construction and
              industrial needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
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
          <div className="flex flex-col gap-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-cols-2" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative overflow-hidden shadow-xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                    <div
                      className="absolute top-4 right-4 bg-yellow-500 text-black font-bold"
                      style={{ padding: "8px 16px" }}
                    >
                      {service.capacity}
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div
                    className="bg-yellow-500 text-black font-bold text-sm inline-block"
                    style={{ padding: "6px 12px", marginBottom: "16px" }}
                  >
                    SERVICE #{(index + 1).toString().padStart(2, "0")}
                  </div>
                  <h2
                    className="text-3xl lg:text-4xl font-bold text-gray-800"
                    style={{ marginBottom: "16px" }}
                  >
                    {service.title}
                  </h2>
                  <p
                    className="text-gray-600 text-lg"
                    style={{ marginBottom: "24px" }}
                  >
                    {service.description}
                  </p>

                  <div
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    style={{ marginBottom: "32px" }}
                  >
                    <div>
                      <h3
                        className="font-bold text-gray-800"
                        style={{ marginBottom: "12px" }}
                      >
                        Key Features:
                      </h3>
                      <ul className="flex flex-col gap-2">
                        {service.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-center text-gray-600"
                          >
                            <CheckCircle
                              className="w-4 h-4 text-green-500 flex-shrink-0"
                              style={{ marginRight: "8px" }}
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3
                        className="font-bold text-gray-800"
                        style={{ marginBottom: "12px" }}
                      >
                        Applications:
                      </h3>
                      <ul className="flex flex-col gap-2">
                        {service.applications.map((application, idx) => (
                          <li
                            key={idx}
                            className="flex items-center text-gray-600"
                          >
                            <ArrowRight
                              className="w-4 h-4 text-yellow-500 flex-shrink-0"
                              style={{ marginRight: "8px" }}
                            />
                            {application}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href="tel:+919376211981"
                      className="bg-yellow-500 text-black font-bold hover:bg-yellow-600 transition-colors duration-200 flex items-center justify-center"
                      style={{ padding: "12px 24px" }}
                    >
                      <Phone
                        className="w-4 h-4"
                        style={{ marginRight: "8px" }}
                      />
                      GET QUOTE
                    </a>
                    <Link
                      to={"/gallery"}
                      className="border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition-all duration-200 font-bold"
                      style={{ padding: "12px 24px" }}
                    >
                      VIEW PROJECTS
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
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
              ADDITIONAL SERVICES
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-gray-800"
              style={{ marginBottom: "16px" }}
            >
              Complete Support Solutions
            </h2>
            <p
              className="text-gray-600 text-lg max-w-2xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              Beyond crane rental, we offer comprehensive support services to
              ensure your project success.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
                style={{ padding: "32px 24px" }}
              >
                <service.icon
                  className="w-12 h-12 text-yellow-500"
                  style={{
                    marginLeft: "auto",
                    marginRight: "auto",
                    marginBottom: "16px",
                  }}
                />
                <h3
                  className="text-xl font-bold text-gray-800"
                  style={{ marginBottom: "12px" }}
                >
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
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
              WHY CHOOSE SAI ENTERPRISE
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-gray-800"
              style={{ marginBottom: "16px" }}
            >
              Your Trusted Crane Partner
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "25+ Years Experience",
                description:
                  "Proven track record since 2000 with 100% successful projects completed.",
              },
              {
                title: "Modern Fleet",
                description:
                  "50+ cranes ranging from 12T to 800T capacity, regularly maintained and updated.",
              },
              {
                title: "Experienced Operators",
                description:
                  "Skilled operators ensuring safe, efficient crane operations.",
              },

              {
                title: "24/7 Support",
                description:
                  "Round-the-clock emergency service and technical support for urgent requirements.",
              },
              {
                title: "Safety First",
                description:
                  "Safety ensured with reliable equipment and expert operators.",
              },
              {
                title: "Competitive Pricing",
                description:
                  "Best-in-class pricing with transparent quotes and no hidden costs.",
              },
            ].map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div
                  className="w-16 h-16 bg-yellow-500 text-black font-bold text-2xl flex items-center justify-center"
                  style={{
                    marginLeft: "auto",
                    marginRight: "auto",
                    marginBottom: "16px",
                  }}
                >
                  {index + 1}
                </div>
                <h3
                  className="text-xl font-bold text-gray-800"
                  style={{ marginBottom: "12px" }}
                >
                  {reason.title}
                </h3>
                <p className="text-gray-600">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="bg-gray-900 text-white"
        style={{ paddingTop: "96px", paddingBottom: "96px" }}
      >
        <div
          className="container text-center"
          style={{
            maxWidth: "1200px",
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: "16px",
            paddingRight: "16px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl lg:text-4xl font-bold"
              style={{ marginBottom: "16px" }}
            >
              Ready to Start Your Project?
            </h2>
            <p
              className="text-gray-300 text-lg"
              style={{ marginBottom: "32px" }}
            >
              Get instant quotes for all your crane rental needs. Our experts
              are ready to help you choose the right equipment.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="tel:+919376211981"
                className="bg-yellow-500 text-black font-bold hover:bg-yellow-600 transition-colors duration-200 flex items-center justify-center"
                style={{ padding: "16px 32px" }}
              >
                <Phone className="w-5 h-5" style={{ marginRight: "8px" }} />
                CALL NOW: +91 93762 11981
              </a>
              <a
                href="/contact"
                className="border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all duration-200 font-bold"
                style={{ padding: "16px 32px" }}
              >
                GET FREE QUOTE
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Services;
