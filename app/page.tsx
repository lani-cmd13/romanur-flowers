"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";

const iconStyle = (bg: string) => ({
  width: 48,
  height: 48,
  borderRadius: "50%",
  background: bg,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  fontSize: 14,
  textDecoration: "none",
  boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
});

const flowers = [
  { name: "Rose Elegance", price: "€120" },
  { name: "Lavender Dream", price: "€90" },
  { name: "White Luxury", price: "€150" },
  { name: "Royal Bloom", price: "€200" },
];

export default function Home() {
  const parallaxRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const [form, setForm] = useState({ name: "", message: "" });

  return (
    <>
      <Navbar />

      {/* HERO */}
      <main
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          background: "linear-gradient(135deg, #FAF8F5, #D8BFD8)",
          padding: "20px",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: 70, fontWeight: 200, color: "#1E1E22" }}
        >
          Flowers Designed Like Art
        </motion.h1>

        <p style={{ marginTop: 20, color: "#555" }}>
          Luxury floral studio experience
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() =>
            document
              .getElementById("order")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          style={{
            marginTop: 40,
            padding: "14px 35px",
            borderRadius: 999,
            background: "#C8A2C8",
            border: "none",
            color: "white",
          }}
        >
          Order Now
        </motion.button>
      </main>

      {/* COLLECTIONS */}
      <Reveal>
        <section
          id="collections"
          style={{ padding: "100px 20px", textAlign: "center" }}
        >
          <h2 style={{ fontSize: 40, fontWeight: 200 }}>Collections</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 20,
              marginTop: 50,
            }}
          >
            {flowers.map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                style={{
                  padding: 20,
                  borderRadius: 20,
                  background: "white",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                }}
              >
                <h3>{f.name}</h3>
                <p style={{ color: "#C8A2C8" }}>{f.price}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* PARALLAX */}
      <section
        ref={parallaxRef}
        style={{
          height: "70vh",
          position: "relative",
          overflow: "hidden",
          marginTop: 80,
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url(https://images.unsplash.com/photo-1501004318641-b39e6451bec6)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            y,
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.3)",
          }}
        />

        <div
          style={{
            position: "relative",
            color: "white",
            textAlign: "center",
            top: "40%",
          }}
        >
          <h2 style={{ fontSize: 40, fontWeight: 200 }}>
            Luxury Floral Experience
          </h2>
        </div>
      </section>

      {/* ORDER UI */}
      <Reveal>
        <section
          id="order"
          style={{ padding: "100px 20px", textAlign: "center" }}
        >
          <h2 style={{ fontSize: 40, fontWeight: 200 }}>Order Flowers</h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              maxWidth: 400,
              margin: "40px auto",
            }}
          >
            <input
              placeholder="Your Name"
              style={{ padding: 12, borderRadius: 10 }}
            />

            <select style={{ padding: 12, borderRadius: 10 }}>
              {flowers.map((f, i) => (
                <option key={i}>{f.name}</option>
              ))}
            </select>

            <motion.button
              whileHover={{ scale: 1.05 }}
              style={{
                padding: 12,
                borderRadius: 999,
                background: "#C8A2C8",
                border: "none",
                color: "white",
              }}
            >
              Submit Order
            </motion.button>
          </div>
        </section>
      </Reveal>

      {/* CONTACT */}
      <Reveal>
        <section
          id="contact"
          style={{ padding: "100px 20px", textAlign: "center" }}
        >
          <h2 style={{ fontSize: 40, fontWeight: 200 }}>Contact</h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              maxWidth: 400,
              margin: "40px auto",
            }}
          >
            <input
              placeholder="Name"
              style={{ padding: 12, borderRadius: 10 }}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <textarea
              placeholder="Message"
              style={{ padding: 12, borderRadius: 10 }}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
            />

            <motion.button
              whileHover={{ scale: 1.05 }}
              style={{
                padding: 12,
                borderRadius: 999,
                background: "#C8A2C8",
                border: "none",
                color: "white",
              }}
            >
              Send Message
            </motion.button>
          </div>
        </section>
      </Reveal>

      {/* FLOATING SOCIAL BUTTONS */}
      <div
        style={{
          position: "fixed",
          bottom: 25,
          right: 25,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          zIndex: 9999,
        }}
      >
        <a
          href="https://instagram.com/romanur.flowers"
          target="_blank"
          style={iconStyle("#E1306C")}
        >
          IG
        </a>

        <a
          href="https://t.me/Romanurflowers"
          target="_blank"
          style={iconStyle("#229ED9")}
        >
          TG
        </a>

        <a
          href="https://wa.me/0000000000"
          target="_blank"
          style={iconStyle("#25D366")}
        >
          WA
        </a>
      </div>
    </>
  );
}