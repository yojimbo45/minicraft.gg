'use client';

import Link from 'next/link';
import QrDownloadBox from '@/components/QrDownloadBox';

export default function Footer() {
  return (
      <footer className="w-full bg-black text-white pt-10">
        {/* Top separator */}
        <hr className="border-t border-gray-800 w-full mb-8" />

        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-6">
          {/* Legal */}
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold text-white">Legal</h3>
            <Link href="/privacy" className="text-sm text-gray-400 hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-gray-400 hover:underline">
              Terms of Use
            </Link>
          </div>

          {/* Platform Info */}
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold text-white">MiniCraft</h3>
            <Link href="/about" className="text-sm text-gray-400 hover:underline">
              About the Platform
            </Link>
            <Link href="/create" className="text-sm text-gray-400 hover:underline">
              Submit a Game
            </Link>
          </div>

          {/* Apps */}
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold text-white">Apps</h3>
            <span className="text-sm text-gray-500">Android App (soon)</span>
            <span className="text-sm text-gray-500">iOS App (soon)</span>
          </div>

          {/* QR Download Box */}
          <QrDownloadBox />
        </div>

        {/* Bottom separator */}
        <hr className="border-t border-gray-800 mt-10 mb-6 w-full" />

        <div className="text-center text-xs text-gray-500 pb-6">
          © {new Date().getFullYear()} MiniCraft.gg — Made by creators, for creators.
        </div>
      </footer>
  );
}
