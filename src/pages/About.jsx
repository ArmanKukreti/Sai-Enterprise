import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import {
  Shield,
  Users,
  Award,
  Target,
  CheckCircle,
  Calendar,
  Wrench,
  Heart,
} from "lucide-react";

const About = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const milestones = [
    {
      year: "2000",
      title: "Company Founded",
      description:
        "Sai Enterprise established with a vision to provide quality crane services.",
    },
    {
      year: "2005",
      title: "Fleet Expansion",
      description:
        "Expanded fleet to 15 cranes covering 12T to 200T capacity range.",
    },
    {
      year: "2010",
      title: "Technology Upgrade",
      description:
        "Introduced modern hydraulic cranes and GPS tracking systems.",
    },
    {
      year: "2015",
      title: "Landmark Project",
      description: "Successfully executed big major projects.",
    },
    {
      year: "2020",
      title: "Major Milestone",
      description: "Reached 50+ crane fleet and served 500+ satisfied clients.",
    },
    {
      year: "2024",
      title: "Industry Leader",
      description:
        "Recognized as leading crane rental company with 800T capacity cranes.",
    },
  ];

  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description:
        "We prioritize safety above everything else with regular maintenance and certified operators.",
    },
    {
      icon: Target,
      title: "Reliability",
      description:
        "Our commitment to timely delivery and quality service has earned us trust of 500+ clients.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "More than 25 years of experience and continuous improvement in our services and equipment.",
    },
    {
      icon: Heart,
      title: "Customer Focus",
      description:
        "We build lasting relationships by understanding and exceeding client expectations.",
    },
  ];

  const team = [
    {
      name: "Mr. Rakesh Patel",
      position: "Director / Proprietor",
      experience:
        "Backed by 25+ years in crane operations and logistics, he remains hands-on and committed to delivering excellence in every project.",
      image: "./assets/Management/Rakesh Patel.jpg",
    },
    {
      name: "Mr. Harish Mahajan",
      position: "Chief Operations Officer",
      experience:
        "With over 25 years of experience in the crane and heavy equipment industry, he continues to lead with deep technical expertise and strategic vision",
      image: "./assets/Management/Harish Mahajan.jpg",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          About Sai Enterprise - 25+ Years of Excellence in Crane Hiring
        </title>
        <meta
          name="description"
          content="Learn about Sai Enterprise's journey since 2000. 25+ years of experience, 50+ crane fleet, ISO certified, and trusted by 500+ clients across India."
        />
        <meta
          name="keywords"
          content="about sai enterprise, crane rental company history, construction equipment, ISO certified crane services, Mumbai crane hiring"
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
              ABOUT SAI ENTERPRISE
            </div>
            <h1
              className="text-4xl lg:text-6xl font-bold"
              style={{ marginBottom: "24px" }}
            >
              25+ Years of <span className="text-yellow-500">Excellence</span>
            </h1>
            <p
              className="text-xl text-gray-300 max-w-3xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              Since 2000, we have been India's trusted partner for crane hiring
              services, building a legacy of safety, reliability, and customer
              satisfaction.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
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
              <h2
                className="text-3xl lg:text-4xl font-bold text-gray-800"
                style={{ marginBottom: "24px" }}
              >
                Our Journey Started in 2000
              </h2>
              <p className="text-gray-600" style={{ marginBottom: "24px" }}>
                Sai Enterprise was founded with a simple yet powerful vision: to
                provide reliable, safe, and efficient crane hiring services that
                would support India's growing construction and industrial
                sectors. What started as a small operation with just a few
                cranes has grown into one of the region's most trusted names in
                heavy lifting solutions.
              </p>
              <p className="text-gray-600" style={{ marginBottom: "24px" }}>
                Over the years, we have invested heavily in modern equipment,
                technology, and most importantly, our people. Our team of
                certified operators, maintenance technicians, and support staff
                work tirelessly to ensure every project is completed safely and
                efficiently.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div
                    className="text-3xl font-bold text-yellow-600"
                    style={{ marginBottom: "8px" }}
                  >
                    25+
                  </div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div
                    className="text-3xl font-bold text-yellow-600"
                    style={{ marginBottom: "8px" }}
                  >
                    50+
                  </div>
                  <div className="text-gray-600">Crane Fleet</div>
                </div>
                <div className="text-center">
                  <div
                    className="text-3xl font-bold text-yellow-600"
                    style={{ marginBottom: "8px" }}
                  >
                    500+
                  </div>
                  <div className="text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div
                    className="text-3xl font-bold text-yellow-600"
                    style={{ marginBottom: "8px" }}
                  >
                    800T
                  </div>
                  <div className="text-gray-600">Max Capacity</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="./assets/gallery/image7.jpg"
                alt="Sai Enterprise Construction Site"
                className="w-full h-full object-cover shadow-xl"
              />
              <div
                className="absolute -bottom-6 -left-6 bg-yellow-500 text-black font-bold"
                style={{ padding: "24px" }}
              >
                <Calendar className="w-8 h-8" style={{ marginBottom: "8px" }} />
                <div className="text-sm">ESTABLISHED</div>
                <div className="text-2xl font-bold">2000</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              OUR VALUES
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-gray-800"
              style={{ marginBottom: "16px" }}
            >
              What Drives Us Forward
            </h2>
            <p
              className="text-gray-600 text-lg max-w-2xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              Our core values guide every decision we make and every service we
              provide.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
                style={{ padding: "32px 24px" }}
              >
                <value.icon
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
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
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
              OUR JOURNEY
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-gray-800"
              style={{ marginBottom: "16px" }}
            >
              Milestones That Define Us
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-yellow-500 h-full"></div>

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex items-center ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
                style={{ marginBottom: "48px" }}
              >
                <div
                  className={`w-1/2 ${
                    index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                  }`}
                >
                  <div
                    className="bg-white border border-gray-200 shadow-lg"
                    style={{ padding: "24px" }}
                  >
                    <div
                      className="text-2xl font-bold text-yellow-600"
                      style={{ marginBottom: "8px" }}
                    >
                      {milestone.year}
                    </div>
                    <h3
                      className="text-xl font-bold text-gray-800"
                      style={{ marginBottom: "12px" }}
                    >
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>

                <div className="w-6 h-6 bg-yellow-500 rounded-full border-4 border-white shadow-lg relative z-10"></div>

                <div className="w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              OUR LEADERSHIP
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-gray-800"
              style={{ marginBottom: "16px" }}
            >
              Meet Our Expert Team
            </h2>
            <p
              className="text-gray-600 text-lg max-w-2xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              Led by industry veterans with decades of combined experience in
              crane operations and construction.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white text-center shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div style={{ padding: "24px" }}>
                  <h3
                    className="text-xl font-bold text-gray-800"
                    style={{ marginBottom: "8px" }}
                  >
                    {member.name}
                  </h3>
                  <div
                    className="text-yellow-600 font-semibold"
                    style={{ marginBottom: "8px" }}
                  >
                    {member.position}
                  </div>
                  <div className="text-gray-600">
                    {member.experience} Experience
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section
        className="bg-gray-900 text-white"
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
              CERTIFICATIONS & STANDARDS
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold"
              style={{ marginBottom: "16px" }}
            >
              Committed to Quality & Safety
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Modern & Well-Maintained Fleet",
              "Customized Lifting Solutions",
              "Insurance Covered",
              "Licensed Operators",
            ].map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-center"
                style={{ padding: "24px" }}
              >
                <CheckCircle
                  className="w-8 h-8 text-yellow-500"
                  style={{
                    marginLeft: "auto",
                    marginRight: "auto",
                    marginBottom: "16px",
                  }}
                />
                <div className="font-semibold">{cert}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
