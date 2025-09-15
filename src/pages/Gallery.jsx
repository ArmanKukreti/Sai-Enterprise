import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { X, ZoomIn, ArrowLeft, ArrowRight } from "lucide-react";

const Gallery = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState("all");

  const galleryItems = [
    {
      id: 1,
      image: "./assets/gallery/image1.jpg",
      title: "Facade Lift Support",
      category: "construction",
      description: "Mobile crane lifting materials at a commercial site.",
    },
    {
      id: 2,
      image: "./assets/gallery/image2.jpg",
      title: "Tank Erection Lift",
      category: "industrial",
      description: "Mobile crane erecting heavy process tanks at site.",
    },
    {
      id: 3,
      image: "./assets/gallery/image3.jpg",
      title: "Dual Crane Lift",
      category: "industrial",
      description: "Two cranes erecting heavy vessel on steel structure.",
    },
    {
      id: 4,
      image: "./assets/gallery/image4.jpg",
      title: "Bridge Support Lift",
      category: "infrastructure",
      description: "Mobile crane at bridge girder construction site.",
    },
    {
      id: 5,
      image: "./assets/gallery/image5.jpg",
      title: "Tower Lift Setup",
      category: "construction",
      description: "Mobile crane erecting tower crane mast section.",
    },
    {
      id: 6,
      image: "./assets/gallery/image6.jpg",
      title: "Factory Roof Lift",
      category: "industrial",
      description: "SANY crane lifting equipment onto factory rooftop.",
    },
    {
      id: 7,
      image: "./assets/gallery/image7.jpg",
      title: "Heavy Module Lift",
      category: "industrial",
      description: "Two cranes lifting large heat exchanger module.",
    },
    {
      id: 8,
      image: "./assets/gallery/image8.jpg",
      title: "Vessel Placement",
      category: "industrial",
      description: "Mobile crane positioning vessel on structural frame.",
    },
    {
      id: 9,
      image: "./assets/gallery/image9.jpg",
      title: "Rig Maintenance Lift",
      category: "oil & gas",
      description: "Multiple cranes handling rig components during overhaul.",
    },
  ];

  const categories = [
    { id: "all", name: "All Projects", count: galleryItems.length },
    {
      id: "infrastructure",
      name: "Infrastructure Projects",
      count: galleryItems.filter((item) => item.category === "infrastructure")
        .length,
    },
    {
      id: "construction",
      name: "Construction Projects",
      count: galleryItems.filter((item) => item.category === "construction")
        .length,
    },
    {
      id: "industrial",
      name: "Industrial Projects",
      count: galleryItems.filter((item) => item.category === "industrial")
        .length,
    },
  ];

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const openModal = (item, index) => {
    setSelectedImage(item);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setSelectedImage(filteredItems[nextIndex]);
    setCurrentIndex(nextIndex);
  };

  const prevImage = () => {
    const prevIndex =
      (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedImage(filteredItems[prevIndex]);
    setCurrentIndex(prevIndex);
  };

  return (
    <>
      <Helmet>
        <title>
          Crane Operations Gallery - Project Showcase | Sai Enterprise
        </title>
        <meta
          name="description"
          content="View our extensive gallery of crane operations, construction projects, and heavy lifting solutions. Mobile cranes, tower cranes, crawler cranes in action."
        />
        <meta
          name="keywords"
          content="crane gallery, construction projects, mobile crane photos, tower crane operations, industrial lifting, crane project showcase"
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
              PROJECT GALLERY
            </div>
            <h1
              className="text-4xl lg:text-6xl font-bold"
              style={{ marginBottom: "24px" }}
            >
              Our Work in <span className="text-yellow-500">Action</span>
            </h1>
            <p
              className="text-xl text-gray-300 max-w-3xl"
              style={{ marginLeft: "auto", marginRight: "auto" }}
            >
              Explore our extensive portfolio of successful crane operations,
              from small-scale projects to massive industrial installations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section
        className="bg-white border-b"
        style={{ paddingTop: "32px", paddingBottom: "32px" }}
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
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: categories.indexOf(category) * 0.1,
                }}
                onClick={() => setActiveFilter(category.id)}
                className={`font-semibold transition-all duration-200 ${
                  activeFilter === category.id
                    ? "bg-yellow-500 text-black"
                    : "bg-gray-100 text-gray-700 hover:bg-yellow-100"
                }`}
                style={{ padding: "12px 20px" }}
              >
                {category.name} ({category.count})
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section
        className="bg-gray-50"
        style={{ paddingTop: "64px", paddingBottom: "96px" }}
      >
        <div
          className="container"
          style={{
            maxWidth: "1400px",
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: "16px",
            paddingRight: "16px",
          }}
        >
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="group relative overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => openModal(item, index)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white" />
                  </div>
                  <div
                    className="absolute top-4 left-4 bg-yellow-500 text-black font-bold text-xs"
                    style={{ padding: "4px 8px" }}
                  >
                    {item.category.toUpperCase()}
                  </div>
                </div>
                <div style={{ padding: "16px" }}>
                  <h3
                    className="font-bold text-gray-800"
                    style={{ marginBottom: "8px" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={closeModal}
          style={{ padding: "16px" }} // p-4
        >
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{ margin: 0 }} // No margin
          >
            {/* Image */}
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg shadow-lg"
              onClick={(e) => e.stopPropagation()}
              style={{ margin: 0 }} // No margin
            />

            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white hover:text-yellow-500 transition-colors z-50"
              style={{ margin: 0, padding: 0 }}
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-yellow-500 transition-colors"
              style={{ margin: 0, padding: 0 }}
            >
              <ArrowLeft className="w-8 h-8" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-yellow-500 transition-colors"
              style={{ margin: 0, padding: 0 }}
            >
              <ArrowRight className="w-8 h-8" />
            </button>

            {/* Image Info */}
            <div
              className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent"
              onClick={(e) => e.stopPropagation()}
              style={{ padding: "16px", margin: 0 }}
            >
              <h3
                className="text-lg font-bold text-white"
                style={{ marginBottom: "4px", marginTop: 0 }}
              >
                {selectedImage.title}
              </h3>
              <p className="text-sm text-gray-300" style={{ margin: 0 }}>
                {selectedImage.description}
              </p>
              <div
                className="text-xs text-gray-400"
                style={{ marginTop: "4px" }}
              >
                {currentIndex + 1} of {filteredItems.length}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Statistics Section */}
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
            style={{ marginBottom: "48px" }}
          >
            <h2
              className="text-3xl lg:text-4xl font-bold"
              style={{ marginBottom: "16px" }}
            >
              Projects That Define Excellence
            </h2>
            <p className="text-gray-300 text-lg">
              Every project showcases our commitment to safety, efficiency, and
              customer satisfaction.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "1000+", label: "Projects Completed" },
              { number: "500+", label: "Happy Clients" },
              { number: "24/7", label: "Service Available" },
              { number: "50+", label: "Crane Fleet" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div
                  className="text-4xl font-bold text-yellow-500"
                  style={{ marginBottom: "8px" }}
                >
                  {stat.number}
                </div>
                <div className="text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
