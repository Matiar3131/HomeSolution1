// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // আপনার অন্যান্য কনফিগারেশন এখানে থাকবে
  
  // নিচের লাইন যোগ করুন:
  allowedDevOrigins: ['172.30.3.17', 'localhost']
};

export default nextConfig;