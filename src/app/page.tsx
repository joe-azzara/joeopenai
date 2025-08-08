"use client";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import SEO from "../components/SEO";


export default function Home() {
  return (
    <>
      <SEO title="Home - My Portfolio" description="Welcome to my personal website." />
      <main className="min-h-screen">
        <Navbar />
        <motion.section
          className="text-center py-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white">
            Hi, I'm Joe 👋
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            I’m a web developer who loves building clean and functional apps.
          </p>
          <a
            href="/projects"
            className="mt-8 inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:scale-105 transform transition"
          >
            View My Work
          </a>
        </motion.section>
      </main>
    </>
  );
}