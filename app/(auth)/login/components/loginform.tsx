"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-5">
      {/* Email */}
      <div className="space-y-1">
        <label htmlFor="email" className="text-sm font-medium text-slate-300 block ml-1">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Email"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-inner"
        />
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label htmlFor="password" className="text-sm font-medium text-slate-300 block ml-1">
          Password
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-inner"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors focus:outline-none"
          >
            {showPassword ? "🙈" : "👁"}
          </button>
        </div>
      </div>

      {/* Forgot Password */}
      <div className="flex justify-end pt-1">
        <Link href="#" className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
          Forgot Password?
        </Link>
      </div>

      {/* Sign In */}
      <button
        type="button"
        className="w-full block text-center py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/30 transform hover:-translate-y-0.5 transition-all duration-200 mt-2"
      >
        Sign In
      </button>
    </div>
  );
}
