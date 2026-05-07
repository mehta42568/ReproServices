"use client";

export default function WhatsAppButton() {
  const handleClick = () => {
    const phoneNumber = "919308762244";
    const message = encodeURIComponent("Hello, I'm interested in your printing services.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-green-500 border-none cursor-pointer flex items-center justify-center shadow-lg z-50 hover:scale-110 hover:bg-green-600 transition-transform text-2xl"
      title="Chat on WhatsApp"
    >
      💬
    </button>
  );
}
