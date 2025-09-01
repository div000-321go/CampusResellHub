import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen dark:bg-slate-900 dark:text-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 opacity-30 bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 blur-3xl"></div>
          <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 pt-28 pb-16">
            <div className="text-center space-y-6">
              <h1 className="text-3xl md:text-6xl font-extrabold leading-tight">
                Built by Students, for Students
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                  The Campus Resell Hub Story
                </span>
              </h1>
              <p className="text-base md:text-xl max-w-3xl mx-auto text-slate-600 dark:text-slate-300">
                We connect students to buy and sell textbooks, electronics, furniture, and more—
                safely and affordably—right on your campus. Save money, reduce waste, and empower your community.
              </p>
              <div className="flex gap-4 justify-center">
                <Link to="/marketplace">
                  <button className="btn bg-pink-500 border-none text-white hover:bg-pink-600">Browse Marketplace</button>
                </Link>
                <Link to="/sell">
                  <button className="btn btn-outline border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white">Sell Your Items</button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="max-w-screen-2xl container mx-auto md:px-20 px-4 pb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-center mb-10">How it works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl p-8 bg-white/60 dark:bg-slate-800 border dark:border-slate-700 shadow space-y-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-pink-100 text-pink-600">1</div>
              <h3 className="text-xl font-semibold">List your item</h3>
              <p className="text-slate-600 dark:text-slate-300">Upload photos, set a price, choose a category, and add a short description.</p>
            </div>
            <div className="rounded-2xl p-8 bg-white/60 dark:bg-slate-800 border dark:border-slate-700 shadow space-y-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-purple-100 text-purple-600">2</div>
              <h3 className="text-xl font-semibold">Connect with buyers</h3>
              <p className="text-slate-600 dark:text-slate-300">Students on your campus discover your listing and contact you directly.</p>
            </div>
            <div className="rounded-2xl p-8 bg-white/60 dark:bg-slate-800 border dark:border-slate-700 shadow space-y-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-indigo-100 text-indigo-600">3</div>
              <h3 className="text-xl font-semibold">Meet up safely</h3>
              <p className="text-slate-600 dark:text-slate-300">Finalize the exchange on campus in a safe, public location.</p>
            </div>
          </div>
        </section>

        {/* Values Grid */}
        <section className="max-w-screen-2xl container mx-auto md:px-20 px-4 pb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-center mb-10">What makes us different</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl p-8 bg-gradient-to-br from-pink-50 to-white dark:from-slate-800 dark:to-slate-800 border dark:border-slate-700">
              <h3 className="text-xl font-semibold mb-2">Student-first</h3>
              <p className="text-slate-600 dark:text-slate-300">Verified student community, campus-centered discovery, and zero listing fees.</p>
            </div>
            <div className="rounded-2xl p-8 bg-gradient-to-br from-purple-50 to-white dark:from-slate-800 dark:to-slate-800 border dark:border-slate-700">
              <h3 className="text-xl font-semibold mb-2">Safe & simple</h3>
              <p className="text-slate-600 dark:text-slate-300">Clear guidelines, anonymity by default, and meet-on-campus recommendations.</p>
            </div>
            <div className="rounded-2xl p-8 bg-gradient-to-br from-indigo-50 to-white dark:from-slate-800 dark:to-slate-800 border dark:border-slate-700">
              <h3 className="text-xl font-semibold mb-2">Sustainable</h3>
              <p className="text-slate-600 dark:text-slate-300">Give items a second life and reduce waste at the end of each semester.</p>
            </div>
            <div className="rounded-2xl p-8 bg-gradient-to-br from-emerald-50 to-white dark:from-slate-800 dark:to-slate-800 border dark:border-slate-700">
              <h3 className="text-xl font-semibold mb-2">Affordable</h3>
              <p className="text-slate-600 dark:text-slate-300">Buy quality gear at student-friendly prices, without marketplace fees.</p>
            </div>
          </div>
        </section>


        {/* Final CTA */}
        <section className="max-w-screen-2xl container mx-auto md:px-20 px-4 pb-24">
          <div className="rounded-3xl p-10 md:p-14 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white text-center">
            <h3 className="text-2xl md:text-4xl font-extrabold">Join the Campus Resell movement</h3>
            <p className="mt-3 md:text-lg opacity-90">Find deals, earn money, and help build a sustainable campus culture.</p>
            <div className="flex gap-4 justify-center mt-6">
              <Link to="/marketplace">
                <button className="btn bg-white text-slate-900 border-none hover:bg-slate-100">Explore Listings</button>
              </Link>
              <Link to="/sell">
                <button className="btn btn-outline border-white text-white hover:bg-white hover:text-slate-900">Start Selling</button>
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}

export default About; 