"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sheetdbUrl = "https://sheetdb.io/api/v1/sxx6w2lumedcu";

    const fetchMessages = async () => {
      try {
        const response = await fetch(sheetdbUrl);
        const data = await response.json();
        
        setMessages(data.reverse()); 
      } catch (error) {
        console.error("Gagal mengambil ucapan:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  return (
    <main className="min-h-screen bg-[#F8F8F8] p-8 md:p-16 font-['Lato',_sans-serif]">
      {/* Header Web Utama */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="font-['Playfair_Display',_serif] text-4xl md:text-5xl font-light text-gray-900 tracking-wide">
          Happy Birthday
        </h1>
        <div className="border-t border-[#89CFF0] w-20 mx-auto mt-4 mb-6"></div>
        <p className="text-sm text-gray-500 tracking-widest uppercase">
          Messages from your favorite people
        </p>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="text-center text-sm text-gray-400 tracking-wide">
          Memuat pesan hangat...
        </div>
      ) : (
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {messages.map((item: any, index: number) => (
            item.ucapan && (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between transition duration-300 hover:shadow-md"
              >
                {/* Isi Ucapan */}
                <p className="text-gray-700 text-sm leading-relaxed tracking-wide font-light italic">
                  "{item.ucapan}"
                </p>
                
                {/* Pengirim */}
                <div className="mt-6 pt-4 border-t border-gray-50 text-right">
                  <p className="text-xs font-semibold text-gray-900 tracking-wider uppercase">
                    — {item.nama}
                  </p>
                </div>
              </div>
            )
          ))}
        </div>
      )}
    </main>
  );
}