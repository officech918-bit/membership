import { Link } from "react-router-dom";
import { Shield, ArrowRight, Users, FileCheck, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-3xl text-center">
          <div className="w-20 h-20 rounded-2xl member-gradient flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary-light/20">
            <Users className="w-10 h-10 text-primary-foreground" />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight tracking-tight">
            Simple & Smart <span className="text-primary-light">Membership Management</span>
          </h1>

          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Create, manage, and organize membership registrations effortlessly.
            Built for communities, organizations, and growing platforms.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/register"
              className="member-btn-primary flex items-center gap-2 text-base"
            >
              Create Membership <ArrowRight className="w-4 h-4" />
            </Link>

            <Link to="/login" className="member-btn-secondary text-base">
              Member Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: FileCheck,
              title: "Easy Registration",
              desc: "Quick and simple membership form submission with structured data collection.",
            },
            {
              icon: Users,
              title: "Member Management",
              desc: "Organize and manage all your members from a single dashboard.",
            },
            {
              icon: Zap,
              title: "Fast & Reliable",
              desc: "Designed for speed, simplicity, and smooth member onboarding.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-card rounded-xl border border-border p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-lg bg-primary-light/10 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-primary-light" />
              </div>

              <h3 className="font-bold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;