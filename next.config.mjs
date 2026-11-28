/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: []
  },
  experimental: {
    serverActions: {
      // Booking form receipts (max 4 MB file, checked in lib/booking-request.ts).
      // Vercel caps request bodies at 4.5 MB.
      bodySizeLimit: '4.5mb'
    }
  }
};

export default nextConfig;
