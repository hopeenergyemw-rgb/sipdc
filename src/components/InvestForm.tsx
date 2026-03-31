import { motion } from "framer-motion";
import { useState } from "react";

const InvestForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    alert("Application Submitted Successfully!");
  };

  return (
    <section
      id="invest"
      className="relative py-20 bg-gradient-to-br from-forest to-forest-dark text-primary-foreground"
    >
      <div className="container-wide px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Invest in Yirgalem Integrated Agro-Industrial Park
          </h2>
          <p className="text-primary-foreground/80 text-sm md:text-base">
            Make Yirgalem Integrated Agro-Industrial Park your primary choice
            for agri-business investment.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto bg-white text-foreground rounded-2xl shadow-2xl p-8 md:p-12"
        >
          <h3 className="text-xl font-semibold mb-6 text-forest">
            Begin Registration
          </h3>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            {/* First Name */}
            <div className="flex flex-col">
              <label className="text-sm font-medium mb-2">
                First Name (including middle name if applicable)
              </label>
              <input
                type="text"
                name="firstName"
                placeholder="E.g. Joshua"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>

            {/* Last Name */}
            <div className="flex flex-col">
              <label className="text-sm font-medium mb-2">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                placeholder="E.g. Jacob"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="text-sm font-medium mb-2">
                E-mail Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="E.g. robinsen@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col">
              <label className="text-sm font-medium mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="E.g. +01238..."
                value={formData.phone}
                onChange={handleChange}
                required
                className="border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2 text-center mt-4">
              <button
                type="submit"
                className="bg-gold-gradient text-forest-dark font-heading font-semibold px-8 py-3 rounded-full hover:scale-105 transition-transform shadow-lg"
              >
                Register Now
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default InvestForm;