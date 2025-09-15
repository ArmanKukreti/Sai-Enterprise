import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import {
  Star,
  Quote,
  Building,
  Factory,
  Wrench,
  Zap,
  FlaskConical,
  Cog,
  Plug,
} from "lucide-react";

const Clients = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const testimonials = [
    {
      rating: 5,
      testimonial:
        "We've relied on Sai Enterprise for years, and they never disappoint. Their mobile cranes are always in top condition, and their team is highly skilled and dependable.",
    },
    {
      rating: 5,
      testimonial:
        "The professionalism and efficiency of Sai Enterprise set them apart. From scheduling to execution, everything is smooth and hassle-free.",
    },
    {
      rating: 5,
      testimonial:
        "Sai Enterprise has consistently provided us with safe and reliable crane services. Their quick response time and attention to detail make them a trusted partner.",
    },
    {
      rating: 5,
      testimonial:
        "Every lift we've done with Sai Enterprise has been handled with precision. Their operators are experienced, and their focus on safety is impressive.",
    },
    {
      rating: 5,
      testimonial:
        "Sai Enterprise offers an exceptional fleet of cranes and a team that genuinely knows their work. We trust them for even the most demanding lifting requirements.",
    },
    {
      rating: 5,
      testimonial:
        "From smaller lifts to heavy-duty projects, Sai Enterprise has always delivered excellent service. Their reliability gives us confidence every time.",
    },
  ];

  const clients = [
    {
      name: "BANCO ALUMINIUM LTD.",
      logo: "./assets/clients/Banco.png",
      industry: "Aluminium Manufacturing",
      description:
        "Specializes in aluminium extrusions and heat exchangers for automotive and industrial applications.",
    },
    {
      name: "SCHAEFFLER",
      logo: "./assets/clients/Schaeffler.png",
      industry: "Automotive & Industrial",
      description:
        "Global supplier of components and systems for engines, transmissions, and chassis.",
    },
    {
      name: "LARSEN & TOUBRO",
      logo: "./assets/clients/L&T.png",
      industry: "Engineering & Construction",
      description:
        "A major Indian multinational engaged in engineering, construction, manufacturing, and financial services.",
    },
    {
      name: "PARAMOUNT LIMITED",
      logo: "./assets/clients/Paramount.png",
      industry: "Chemicals",
      description:
        "Leading chemical company offering high-quality industrial and specialty chemicals.",
    },
    {
      name: "SILOX INDIA",
      logo: "./assets/clients/Silox.png",
      industry: "Chemical Manufacturing",
      description:
        "Specialist in inorganic chemical products, especially used in surface treatment and pigments.",
    },
    {
      name: "SOPAN",
      logo: "./assets/clients/Sopan.png",
      industry: "Automation & Engineering Services",
      description:
        "Provider of industrial automation solutions and engineering services across multiple domains.",
    },
    {
      name: "THERMAX",
      logo: "./assets/clients/Thermax.png",
      industry: "Energy & Environment",
      description:
        "Offers sustainable solutions in energy and environment through equipment and services.",
    },
    {
      name: "PARIKH CONSTRUCTION CO.",
      logo: "./assets/clients/Parikh.jpg",
      industry: "Construction",
      description:
        "Civil engineering and construction company known for infrastructure and real estate projects.",
    },
    {
      name: "RR CABLES",
      logo: "./assets/clients/RR cables.png",
      industry: "Electrical Equipment",
      description:
        "Manufacturer of electrical cables and wires used in residential, commercial, and industrial setups.",
    },
  ];

  const industries = [
    {
      name: "Construction & Infrastructure",
      projects: "200+",
      icon: Building,
      color: "bg-blue-500",
    },
    {
      name: "Manufacturing & Industrial",
      projects: "150+",
      icon: Factory,
      color: "bg-green-500",
    },
    {
      name: "Power & Energy",
      projects: "100+",
      icon: Zap,
      color: "bg-yellow-500",
    },
    {
      name: "Oil & Gas",
      projects: "80+",
      icon: Wrench,
      color: "bg-red-500",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Our Clients & Testimonials - Trusted by 500+ Companies | Sai
          Enterprise
        </title>
        <meta
          name="description"
          content="Read testimonials from 500+ satisfied clients including L&T, Tata Steel, Reliance Industries. 24+ years of trusted crane rental services across industries."
        />
        <meta
          name="keywords"
          content="crane rental clients, construction companies, testimonials, client reviews, industrial clients, L&T, Tata Steel, BHEL, Reliance Industries"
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
              OUR CLIENTS
            </div>
            <h1
              className="text-4xl lg:text-6xl font-bold"
              style={{ marginBottom: "24px" }}
            >
              Trusted by <span className="text-yellow-500">500+</span> Companies
            </h1>
            <p
              className="text-xl text-gray-300 max-w-3xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              From Fortune 500 companies to local businesses, we've built
              lasting partnerships based on trust, reliability, and exceptional
              service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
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
            <h2
              className="text-3xl lg:text-4xl font-bold text-gray-800"
              style={{ marginBottom: "16px" }}
            >
              Our Success in Numbers
            </h2>
            <p className="text-gray-600 text-lg">
              24+ years of building trust across industries
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                number: "500+",
                label: "Happy Clients",
                description: "Satisfied customers across India",
              },
              {
                number: "1000+",
                label: "Projects Completed",
                description: "Successfully delivered projects",
              },
              {
                number: "100%",
                label: "Client Satisfaction",
                description: "Customer satisfaction rate",
              },
              {
                number: "25+",
                label: "Years Experience",
                description: "Decades of industry expertise",
              },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center bg-gray-50 hover:bg-yellow-50 transition-colors duration-300"
                style={{ padding: "32px 24px" }}
              >
                <div
                  className="text-4xl font-bold text-yellow-600"
                  style={{ marginBottom: "12px" }}
                >
                  {stat.number}
                </div>
                <h3
                  className="text-xl font-bold text-gray-800"
                  style={{ marginBottom: "8px" }}
                >
                  {stat.label}
                </h3>
                <p className="text-gray-600 text-sm">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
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
              INDUSTRIES WE SERVE
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-gray-800"
              style={{ marginBottom: "16px" }}
            >
              Serving Diverse Sectors
            </h2>
            <p
              className="text-gray-600 text-lg max-w-2xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              Our expertise spans across multiple industries, providing
              specialized solutions for each sector's unique requirements.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
                style={{ padding: "32px 24px" }}
              >
                <div
                  className={`w-16 h-16 ${industry.color} flex items-center justify-center`}
                  style={{
                    marginLeft: "auto",
                    marginRight: "auto",
                    marginBottom: "16px",
                  }}
                >
                  <industry.icon className="w-8 h-8 text-white" />
                </div>
                <h3
                  className="text-lg font-bold text-gray-800"
                  style={{ marginBottom: "8px" }}
                >
                  {industry.name}
                </h3>
                <div
                  className="text-2xl font-bold text-yellow-600"
                  style={{ marginBottom: "4px" }}
                >
                  {industry.projects}
                </div>
                <div className="text-sm text-gray-600">Projects</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Major Clients Section */}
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
              MAJOR CLIENTS
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-gray-800"
              style={{ marginBottom: "16px" }}
            >
              Partnering with Industry Leaders
            </h2>
            <p
              className="text-gray-600 text-lg max-w-2xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              We're proud to work with some of India's most prestigious
              companies across various sectors.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clients.map((client, index) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 text-center hover:bg-yellow-50 transition-colors duration-300 group"
                style={{ padding: "24px" }}
              >
                <div className="h-48 bg-white flex items-center justify-center">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="w-full h-full object-contain"
                    style={{ padding: "8px 30px" }}
                  />
                </div>
                <h3
                  className="text-lg font-bold text-gray-800"
                  style={{ marginBottom: "8px" }}
                >
                  {client.name}
                </h3>
                <div
                  className="text-sm text-yellow-600 font-semibold"
                  style={{ marginBottom: "8px" }}
                >
                  {client.industry}
                </div>
                <p className="text-gray-600 text-sm">{client.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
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
              CLIENT TESTIMONIALS
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-gray-800"
              style={{ marginBottom: "16px" }}
            >
              What Our Clients Say
            </h2>
            <p
              className="text-gray-600 text-lg max-w-2xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              Don't just take our word for it - hear directly from our satisfied
              clients about their experience with Sai Enterprise.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={`${testimonial.name}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300"
                style={{ padding: "24px" }}
              >
                <div
                  className="flex items-center"
                  style={{ marginBottom: "16px" }}
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-500 fill-current"
                    />
                  ))}
                </div>

                <Quote
                  className="w-8 h-8 text-yellow-500"
                  style={{ marginBottom: "16px" }}
                />

                <p
                  className="text-gray-600 italic"
                  style={{ marginBottom: "20px" }}
                >
                  "{testimonial.testimonial}"
                </p>

                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                    style={{ marginRight: "12px" }}
                  />
                  <div>
                    <div className="font-bold text-gray-800">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.position}
                    </div>
                    <div className="text-sm text-yellow-600 font-semibold">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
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
              Ready to Join Our Family of Satisfied Clients?
            </h2>
            <p
              className="text-gray-300 text-lg"
              style={{ marginBottom: "32px" }}
            >
              Experience the same level of excellence that has earned us the
              trust of 500+ companies across India.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="/contact"
                className="bg-yellow-500 text-black font-bold hover:bg-yellow-600 transition-colors duration-200"
                style={{ padding: "16px 32px" }}
              >
                START YOUR PROJECT
              </a>
              <a
                href="tel:+919376211981"
                className="border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all duration-200 font-bold"
                style={{ padding: "16px 32px" }}
              >
                CALL US TODAY
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Clients;
