import { Link } from "react-router-dom";
import { Shield, ArrowRight, Lock, Globe, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-3xl text-center">
          <div className="w-20 h-20 rounded-2xl member-gradient flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary-light/20">
            <Shield className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight tracking-tight">
            Protect Your <span className="text-primary-light">Intellectual Property</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Secure, manage, and monitor your intellectual property rights with our comprehensive platform built for modern businesses.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/register" className="member-btn-primary flex items-center gap-2 text-base">
              Get Started Free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/login" className="member-btn-secondary text-base">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Lock, title: "Bank-Grade Security", desc: "Enterprise-level encryption and security protocols to keep your IP safe." },
            { icon: Globe, title: "Global Coverage", desc: "Monitor and protect your intellectual property across 190+ jurisdictions worldwide." },
            { icon: Zap, title: "Instant Alerts", desc: "Real-time notifications when potential infringements are detected anywhere." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card rounded-xl border border-border p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-11 h-11 rounded-lg bg-primary-light/10 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-primary-light" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-6 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span>© 2026 Member IPR. All rights reserved.</span>
          </div>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <button className="hover:text-foreground transition-colors">Privacy</button>
            <button className="hover:text-foreground transition-colors">Terms</button>
            <button className="hover:text-foreground transition-colors">Support</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
