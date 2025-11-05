import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { Link, NavLink } from "react-router";
import HamburgerOpen from "./HamburgerOpen";
import XClose from "./XClose";
import { NAV_ITEMS } from "../constant";
import { ArrowRight } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [subHovered, setSubHovered] = useState(null);

  const toggleDropdown = (title) => {
    setActiveDropdown(activeDropdown === title ? null : title);
  };

  const sidebarVariants = {
    closed: { x: "-100%", transition: { duration: 0.4, ease: "easeInOut" } },
    open: { x: 0, transition: { duration: 0.4, ease: "easeInOut" } },
  };

  const overlayVariants = {
    closed: { opacity: 0, pointerEvents: "none" },
    open: { opacity: 1, pointerEvents: "auto" },
  };

  const dropdownVariant = {
    hidden: { opacity: 0, x: -20, transition: { duration: 0.2 } },
    visible: {
      opacity: 1,
      height: "auto",
      x: 0,
      transition: { duration: 0.3 },
    },
  };

  const menuItemVariants = {
    closed: {
      opacity: 0,
      x: -20,
    },
    open: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.4 + i * 0.1,
        duration: 0.3,
      },
    }),
  };

  return (
    <div className=" flex justify-between items-center md:px-6 md:py-3 px-4 py-2 bg-card-black lg:bg-transparent lg:border-0 border-border/60 border ">
      {/* Logo */}
      <Link
        to="/"
        className="flex justify-center items-center gap-1 tracking-wider"
      >
        <img src="/assets/logo.png" alt="logo" className="h-9" />
        <h2 className="text-lg font-medium text-secondary">itolite</h2>
      </Link>

      {/*desktop nav*/}
      <nav className="hidden lg:flex justify-center items-center gap-6 font-medium text-text px-7 py-3 border border-border/60 rounded-xl tracking-wider backdrop-blur-sm bg-card-black ml-10">
        {NAV_ITEMS.map((item) => {
          const hasDropdown = !!item.dropdown;
          return (
            <div
              key={item.title}
              className="relative"
              onMouseEnter={() => setHovered(item.title)}
              onMouseLeave={() => setHovered(null)}
            >
              {hasDropdown ? (
                <NavLink
                  to={item.href || "#"}
                  className={() =>
                    `flex items-center gap-1 transition-colors outline-0 ${
                      location.pathname.startsWith(item.href)
                        ? "text-secondary"
                        : "text-white hover:text-secondary"
                    }`
                  }
                  onClick={(e) => e.preventDefault()} // prevent navigation
                >
                  {item.title}
                  <span>↗</span>
                </NavLink>
              ) : (
                // If no dropdown → normal NavLink
                <NavLink
                  to={item.href}
                  end
                  className={({ isActive }) =>
                    `flex items-center gap-1 transition-colors outline-0 ${
                      isActive
                        ? "text-secondary"
                        : "text-white hover:text-secondary"
                    }`
                  }
                >
                  {item.title}
                </NavLink>
              )}

              {item.dropdown && (
                <AnimatePresence>
                  {hovered === item.title && (
                    <motion.div
                      className="absolute bg-card-black border border-border/60 rounded-xl p-8 mt-5 gap-8 shadow-xl flex group/sub"
                      variants={dropdownVariant}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      {/* Left Column */}
                      <div className="flex flex-col gap-6 w-[280px]">
                        {item.dropdown.items
                          .filter((_, i) => i % 2 === 0)
                          .map((sub) => (
                            <NavLink to={sub.href}>
                              <motion.div
                                key={sub.title}
                                href={sub.href}
                                whileHover={{ scale: 1.02, x: 3 }}
                                className="flex flex-col gap-3 px-5 py-4 hover:bg-card-black-hover rounded-xl transition-colors"
                              >
                                {/* icon + title */}
                                <div
                                  className="flex items-center gap-2"
                                  onMouseEnter={() => setSubHovered(sub.title)}
                                  onMouseLeave={() => setSubHovered(null)}
                                >
                                  <svg
                                    width="20"
                                    height="22"
                                    viewBox="0 0 20 22"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M18.5005 6.13379L10.0005 10.856M10.0005 10.856L1.50046 6.13379M10.0005 10.856L10.0005 20.356M19.0005 14.9146V6.79749C19.0005 6.45484 19.0005 6.28352 18.95 6.13072C18.9053 5.99555 18.8323 5.87147 18.7359 5.76678C18.6268 5.64844 18.477 5.56524 18.1775 5.39883L10.7775 1.28772C10.4939 1.13017 10.3521 1.05139 10.2019 1.0205C10.069 0.993166 9.93195 0.993166 9.79904 1.0205C9.64887 1.05139 9.50707 1.13017 9.22346 1.28772L1.82346 5.39884C1.52394 5.56524 1.37417 5.64844 1.26512 5.76678C1.16865 5.87147 1.09564 5.99555 1.05097 6.13073C1.00049 6.28352 1.00049 6.45485 1.00049 6.79749V14.9146C1.00049 15.2572 1.00049 15.4286 1.05097 15.5814C1.09564 15.7165 1.16865 15.8406 1.26512 15.9453C1.37417 16.0636 1.52394 16.1468 1.82346 16.3132L9.22346 20.4244C9.50707 20.5819 9.64887 20.6607 9.79904 20.6916C9.93195 20.7189 10.069 20.7189 10.2019 20.6916C10.3521 20.6607 10.4939 20.5819 10.7775 20.4244L18.1775 16.3132C18.477 16.1468 18.6268 16.0636 18.7359 15.9453C18.8323 15.8406 18.9053 15.7165 18.95 15.5814C19.0005 15.4286 19.0005 15.2572 19.0005 14.9146Z"
                                      stroke={
                                        subHovered ? "#FFA500" : "#F78725"
                                      }
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                  <h4 className="text-white font-semibold">
                                    {sub.title}
                                  </h4>
                                </div>

                                {/* description */}
                                <p className="text-gray-400 text-sm leading-relaxed">
                                  {sub.description}
                                </p>

                                {/* Learn More link */}
                                <span className="text-orange-400 text-sm font-medium hover:underline flex items-center gap-1">
                                  Learn More{" "}
                                  <ArrowRight height={18} width={22} />
                                </span>
                              </motion.div>
                            </NavLink>
                          ))}
                      </div>

                      {/* Right Column */}
                      <div className="flex flex-col gap-6 w-[280px]">
                        {item.dropdown.items
                          .filter((_, i) => i % 2 === 1)
                          .map((sub) => (
                            <NavLink to={sub.href}>
                              <motion.div
                                key={sub.title}
                                href={sub.href}
                                whileHover={{ scale: 1.02, x: 3 }}
                                className="flex flex-col gap-3 px-5 py-4 hover:bg-card-black-hover rounded-xl transition-colors"
                              >
                                {/* icon + title */}
                                <div
                                  className="flex items-center gap-2"
                                  onMouseEnter={() => setSubHovered(sub.title)}
                                  onMouseLeave={() => setSubHovered(null)}
                                >
                                  <svg
                                    width="20"
                                    height="22"
                                    viewBox="0 0 20 22"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M18.5005 6.13379L10.0005 10.856M10.0005 10.856L1.50046 6.13379M10.0005 10.856L10.0005 20.356M19.0005 14.9146V6.79749C19.0005 6.45484 19.0005 6.28352 18.95 6.13072C18.9053 5.99555 18.8323 5.87147 18.7359 5.76678C18.6268 5.64844 18.477 5.56524 18.1775 5.39883L10.7775 1.28772C10.4939 1.13017 10.3521 1.05139 10.2019 1.0205C10.069 0.993166 9.93195 0.993166 9.79904 1.0205C9.64887 1.05139 9.50707 1.13017 9.22346 1.28772L1.82346 5.39884C1.52394 5.56524 1.37417 5.64844 1.26512 5.76678C1.16865 5.87147 1.09564 5.99555 1.05097 6.13073C1.00049 6.28352 1.00049 6.45485 1.00049 6.79749V14.9146C1.00049 15.2572 1.00049 15.4286 1.05097 15.5814C1.09564 15.7165 1.16865 15.8406 1.26512 15.9453C1.37417 16.0636 1.52394 16.1468 1.82346 16.3132L9.22346 20.4244C9.50707 20.5819 9.64887 20.6607 9.79904 20.6916C9.93195 20.7189 10.069 20.7189 10.2019 20.6916C10.3521 20.6607 10.4939 20.5819 10.7775 20.4244L18.1775 16.3132C18.477 16.1468 18.6268 16.0636 18.7359 15.9453C18.8323 15.8406 18.9053 15.7165 18.95 15.5814C19.0005 15.4286 19.0005 15.2572 19.0005 14.9146Z"
                                      stroke={
                                        subHovered ? "#FFA500" : "#F78725"
                                      }
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                  <h4 className="text-white font-semibold">
                                    {sub.title}
                                  </h4>
                                </div>

                                {/* description */}
                                <p className="text-gray-400 text-sm leading-relaxed">
                                  {sub.description}
                                </p>

                                {/* Learn More link */}
                                <span className="text-orange-400 text-sm font-medium hover:underline flex items-center gap-1">
                                  Learn More{" "}
                                  <ArrowRight height={18} width={22} />
                                </span>
                              </motion.div>
                            </NavLink>
                          ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          );
        })}
      </nav>

      <button className="hidden lg:flex text-lg font-semibold text-secondary  items-center gap-3 outline-0 cursor-pointer">
        Book a Consultation
        <motion.svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={{ x: [0, 3, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <path
            d="M1 11L11 1M11 1H1M11 1V11"
            stroke="#e17b22"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </button>

      {/* Hamburger */}
      <div className="lg:hidden">
        <HamburgerOpen isOpen={open} handleChange={setOpen} />
      </div>

      <AnimatePresence className="lg:hidden">
        {open && (
          <motion.div
            className="fixed inset-0 z-10 bg-black/50"
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={() => setOpen(false)}
          >
            {/* Sidebar */}
            <motion.div
              className="absolute left-0 top-0 z-20 bg-secondary w-[85%] h-screen px-6 pt-5"
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-16">
                <Link to="/">
                  <svg
                    width="44"
                    height="44"
                    viewBox="0 0 31 70"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M24.7965 25.5484C26.8207 27.6842 28.4206 30.0163 29.5037 32.6887C30.6672 35.5596 30.6074 38.4844 29.9151 41.4446C29.2377 44.3408 27.9462 46.9796 26.5212 49.5596C26.3155 49.9321 26.1133 50.3725 25.6341 50.5942C25.4948 50.1491 25.7307 49.8452 25.8752 49.5398C27.5528 45.995 28.3233 42.2865 27.655 38.3917C27.1015 35.1656 25.4224 32.4918 23.1796 30.1517C20.5219 27.3787 17.3826 25.1577 14.5344 22.6025C11.9317 20.2677 9.77638 17.6525 8.94058 14.1537C8.61382 12.7859 8.62955 11.3824 8.47657 9.97229C7.77544 11.0373 7.61235 12.247 7.53843 13.4506C7.29446 17.4237 8.82611 20.7191 11.5196 23.5434C13.0358 25.1331 14.7634 26.489 16.4137 27.9293C18.8119 30.0224 20.8514 32.3795 21.9312 35.4256C22.4453 36.8761 22.7297 38.4037 22.8394 39.9324C23.1857 44.7574 22.2462 49.3436 20.2739 53.7651C17.6835 59.5726 13.816 64.4226 9.32112 68.8298C9.02532 69.1199 8.75845 69.4739 8.28203 69.4922C7.97158 69.1558 8.26405 68.9475 8.43279 68.7362C11.5535 64.8273 14.1486 60.5998 16.0271 55.9601C17.598 52.0801 18.6379 48.0994 18.1395 43.8354C17.7192 40.2404 16.1128 37.2451 13.7216 34.6218C11.0906 31.7355 7.90791 29.4437 5.12461 26.7222C2.87394 24.5216 1.02754 22.0563 0.359513 18.8748C-0.764484 13.5217 0.750566 9.0512 4.85598 5.47434C8.06 2.68283 11.8609 1.07654 15.9488 0.0808548C16.1663 0.0278812 16.3854 -0.0946617 16.5887 0.132282C16.7014 0.541208 16.346 0.705341 16.1337 0.921749C13.7809 3.32005 13.1917 6.19287 13.7113 9.42742C14.3928 13.6703 16.8227 16.9167 19.5896 19.9762C21.2789 21.8441 23.0272 23.6586 24.7965 25.5484Z"
                      fill="#171717"
                    />
                  </svg>
                </Link>
                <XClose isOpen={open} handleChange={setOpen} />
              </div>

              {/* Nav Links */}
              <nav className="flex flex-col gap-4">
                {NAV_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.title}
                    custom={i}
                    variants={menuItemVariants}
                    initial="closed"
                    animate="open"
                    className="relative"
                  >
                    {item.dropdown ? (
                      <button
                        onClick={() => toggleDropdown(item.title)}
                        className={`flex justify-between w-full items-center text-lg font-medium  cursor-pointer ${
                          activeDropdown === item.title
                            ? "text-text"
                            : "text-primary"
                        }`}
                      >
                        {item.title}
                        <motion.span
                          animate={{
                            rotate: activeDropdown === item.title ? 90 : 0,
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          ➤
                        </motion.span>
                      </button>
                    ) : (
                      <NavLink
                        to={item.href}
                        onClick={() => setOpen(false)} // close sidebar on navigation
                        className="text-lg font-medium text-primary block w-full text-left"
                      >
                        {item.title}
                      </NavLink>
                    )}

                    {/* Dropdown */}
                    <AnimatePresence>
                      {item.dropdown && activeDropdown === item.title && (
                        <motion.div
                          className="pl-4 mt-2 flex flex-col gap-3"
                          variants={dropdownVariant}
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                        >
                          {item.dropdown.items.map((sub) => (
                            <NavLink
                              key={sub.title}
                              to={sub.href}
                              className="text-white text-base"
                            >
                              {sub.title}
                            </NavLink>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </nav>

              {/* CTA */}
              <button className="absolute bottom-10 text-lg font-semibold text-primary flex items-center gap-3 cursor-pointer">
                Book a Consultation
                <motion.svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <path
                    d="M1 11L11 1M11 1H1M11 1V11"
                    stroke="#f2f0ef"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
