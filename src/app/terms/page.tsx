import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen pb-20">
      <Navbar />
      
      <main className="pt-32 px-6 max-w-4xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 gradient-text">Terms and Conditions</h1>
          <p className="text-gray-400">Last updated: April 7, 2026</p>
        </div>

        <div className="glass-card p-8 rounded-2xl space-y-6 text-gray-300 leading-relaxed">
          <h2 className="text-xl font-bold text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing and using ContentForge AI ("the Service"), you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access the Service.
          </p>

          <h2 className="text-xl font-bold text-white mt-8">2. Intellectual Property</h2>
          <p>
            ContentForge AI allows you to generate content. You retain ownership of the input prompts you provide. The generated content is licensed to you for your personal or commercial use, provided it does not violate any local laws or third-party copyrights.
          </p>

          <h2 className="text-xl font-bold text-white mt-8">3. Fair Usage Policy</h2>
          <p>
            Users are expected to utilize the AI generation tools responsibly. Automated scraping, reverse engineering, or exploiting the API to bypass rate limits will result in an immediate account ban without a refund.
          </p>

          <h2 className="text-xl font-bold text-white mt-8">4. Limitations of Liability</h2>
          <p>
            ContentForge AI and its creators shall not be held liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use the Service. We provide the tools "as is" without any warranties of any kind.
          </p>

          <h2 className="text-xl font-bold text-white mt-8">5. Termination</h2>
          <p>
            We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms and Conditions.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
