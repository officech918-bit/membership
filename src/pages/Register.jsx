import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Mail, Lock, Eye, EyeOff, User, Phone, Building, MapPin,
  ArrowRight, ArrowLeft, CheckCircle2, Shield, Send, Film, Award, Check,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import {
  validateEmail, validatePassword, validatePhone, validateRequired,
} from "@/utils/validation";
import LoadingSpinner from "@/components/LoadingSpinner";
import Navbar from "@/components/Navbar";
import ProgressBar from "@/components/ProgressBar";
import OtpInput from "@/components/OtpInput";
import PasswordStrength from "@/components/PasswordStrength";

const STEPS = ["Email", "Personal", "Filmmaker", "Contact", "Review"];

const Register = () => {
  const navigate = useNavigate();
  const {
    isLoading, registrationData, emailVerified,
    updateRegistration, sendVerificationCode, verifyCode, submitRegistration,
  } = useAuth();

  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [errors, setErrors] = useState({});

  const setError = (key, msg) =>
    setErrors((p) => {
      if (msg) return { ...p, [key]: msg };
      const { [key]: _, ...rest } = p;
      return rest;
    });

  // Step 1 — Email
  const handleSendCode = async () => {
    const err = validateEmail(registrationData.email);
    if (err) { setError("email", err); return; }
    setError("email", null);
    const ok = await sendVerificationCode(registrationData.email);
    if (ok) { setCodeSent(true); toast.success("Verification code sent!"); }
  };

  const handleVerify = async () => {
    if (registrationData.verificationCode.length !== 6) {
      setError("code", "Enter all 6 digits"); return;
    }
    setError("code", null);
    const ok = await verifyCode(registrationData.verificationCode);
    if (ok) toast.success("Email verified!");
    else { setError("code", "Invalid code. Try again."); toast.error("Invalid code"); }
  };

  // Validate current step
  const validateStep = () => {
    const errs = {};
    if (step === 1) {
      if (!emailVerified) { toast.error("Please verify your email first"); return false; }
    } else if (step === 2) {
      const fn = validateRequired(registrationData.firstName, "First name");
      const ln = validateRequired(registrationData.lastName, "Last name");
      const pw = validatePassword(registrationData.password);
      if (fn) errs.firstName = fn;
      if (ln) errs.lastName = ln;
      if (pw) errs.password = pw;
      if (registrationData.password !== registrationData.confirmPassword) errs.confirmPassword = "Passwords do not match";
    } else if (step === 3) {
      const ph = validatePhone(registrationData.phone);
      const co = validateRequired(registrationData.company, "Company");
      const ad = validateRequired(registrationData.address, "Address");
      if (ph) errs.phone = ph;
      if (co) errs.company = co;
      if (ad) errs.address = ad;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => { if (validateStep()) setStep((s) => Math.min(s + 1, 4)); };
  const prev = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    if (!registrationData.agreedToTerms) { toast.error("Please accept the terms"); return; }
    const ok = await submitRegistration();
    if (ok) { toast.success("Account created successfully!"); navigate("/login"); }
  };

  const field = (
    key, label, icon,
    value, onChange,
    opts
  ) => (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
      <div className="relative">
        <span className="absolute left-3.5 top-3.5 text-muted-foreground">{icon}</span>
        {opts?.textarea ? (
          <textarea
            value={value}
            onChange={(e) => { onChange(e.target.value); setError(key, null); }}
            placeholder={opts.placeholder}
            rows={3}
            className="member-input pl-10 resize-none"
          />
        ) : (
          <input
            type={opts?.type ?? "text"}
            value={value}
            onChange={(e) => { onChange(e.target.value); setError(key, null); }}
            placeholder={opts?.placeholder}
            className="member-input pl-10"
          />
        )}
      </div>
      {errors[key] && <p className="text-xs text-destructive mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-foreground">Create your account</h1>
            <p className="text-muted-foreground mt-1">Join Member IPR in a few easy steps</p>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <ProgressBar currentStep={step} totalSteps={5} labels={STEPS} />
          </div>

          {/* Card */}
          <div className="bg-card rounded-2xl shadow-xl border border-border p-6 sm:p-8">
            {/* ---- Step 1: Email ---- */}
            {step === 1 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="flex items-center gap-2 text-primary-light mb-1">
                  <Mail className="w-5 h-5" />
                  <h2 className="font-semibold text-lg">Email Verification</h2>
                </div>

                {field("email", "Email address", <Mail className="w-4 h-4" />, registrationData.email,
                  (v) => updateRegistration({ email: v }), { type: "email", placeholder: "you@example.com" })}

                {!codeSent ? (
                  <button onClick={handleSendCode} disabled={isLoading} className="member-btn-primary w-full flex items-center justify-center gap-2">
                    {isLoading ? <LoadingSpinner size="sm" /> : <><Send className="w-4 h-4" /> Send Verification Code</>}
                  </button>
                ) : !emailVerified ? (
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground text-center">Enter the 6-digit code sent to your email</p>
                    <OtpInput
                      value={registrationData.verificationCode}
                      onChange={(v) => { updateRegistration({ verificationCode: v }); setError("code", null); }}
                      disabled={isLoading}
                    />
                    {errors.code && <p className="text-xs text-destructive text-center">{errors.code}</p>}
                    <button onClick={handleVerify} disabled={isLoading} className="member-btn-primary w-full flex items-center justify-center gap-2">
                      {isLoading ? <LoadingSpinner size="sm" /> : "Verify Email"}
                    </button>
                    <button onClick={handleSendCode} className="text-sm text-primary-light hover:underline w-full text-center">
                      Resend code
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 p-4 rounded-lg bg-success/10 text-success">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-medium text-sm">Email verified successfully!</span>
                  </div>
                )}
              </div>
            )}

            {/* ---- Step 2: Personal ---- */}
            {step === 2 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="flex items-center gap-2 text-primary-light mb-1">
                  <User className="w-5 h-5" />
                  <h2 className="font-semibold text-lg">Personal Information</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {field("firstName", "First name", <User className="w-4 h-4" />, registrationData.firstName,
                    (v) => updateRegistration({ firstName: v }), { placeholder: "John" })}
                  {field("lastName", "Last name", <User className="w-4 h-4" />, registrationData.lastName,
                    (v) => updateRegistration({ lastName: v }), { placeholder: "Doe" })}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={registrationData.password}
                      onChange={(e) => { updateRegistration({ password: e.target.value }); setError("password", null); }}
                      placeholder="••••••••"
                      className="member-input pl-10 pr-10"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-xs text-destructive mt-1">{errors.password}</p>}
                  <div className="mt-2">
                    <PasswordStrength password={registrationData.password} />
                  </div>
                </div>

                {field("confirmPassword", "Confirm password", <Lock className="w-4 h-4" />, registrationData.confirmPassword,
                  (v) => updateRegistration({ confirmPassword: v }), { type: "password", placeholder: "••••••••" })}
              </div>
            )}

            {/* ---- Step 3: Filmmaker ---- */}
            {step === 3 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="flex items-center gap-2 text-primary-light mb-1">
                  <Film className="w-5 h-5" />
                  <h2 className="font-semibold text-lg">Filmmaker Information</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={registrationData.isFilmmaker || false}
                        onChange={(e) => updateRegistration({ isFilmmaker: e.target.checked })}
                        className="w-4 h-4 rounded border-input accent-primary-light"
                      />
                      <span className="text-sm text-foreground">I am a filmmaker registering movies</span>
                    </label>
                  </div>

                  {registrationData.isFilmmaker && (
                    <>
                      {field("movieName", "Movie Name", <Film className="w-4 h-4" />, registrationData.movieName,
                        (v) => updateRegistration({ movieName: v }), { placeholder: "Enter movie title" })}
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">License Certificate</label>
                        <select
                          value={registrationData.licenseType || ""}
                          onChange={(e) => updateRegistration({ licenseType: e.target.value })}
                          className="member-input"
                        >
                          <option value="">Select license type</option>
                          <option value="U">U - Universal</option>
                          <option value="U/A">U/A - Parental Guidance</option>
                          <option value="A">A - Adult</option>
                          <option value="S">S - Special</option>
                          <option value="UA">UA - Universal Adult</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Censor Certificate</label>
                        <select
                          value={registrationData.censorCertificate || ""}
                          onChange={(e) => updateRegistration({ censorCertificate: e.target.value })}
                          className="member-input"
                        >
                          <option value="">Select censor certificate</option>
                          <option value="U">U - Unrestricted</option>
                          <option value="UA">UA - Unrestricted with caution</option>
                          <option value="A">A - Adult</option>
                          <option value="S">S - Special</option>
                          <option value="V">V - Violence</option>
                          <option value="AV">AV - Adult Violence</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-3">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={registrationData.onlyCensor || false}
                            onChange={(e) => updateRegistration({ onlyCensor: e.target.checked })}
                            className="w-4 h-4 rounded border-input accent-primary-light"
                          />
                          <span className="text-sm text-foreground">Register with censor certificate only</span>
                        </label>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* ---- Step 4: Contact ---- */}
            {step === 4 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="flex items-center gap-2 text-primary-light mb-1">
                  <Phone className="w-5 h-5" />
                  <h2 className="font-semibold text-lg">Contact Information</h2>
                </div>

                {field("phone", "Phone number", <Phone className="w-4 h-4" />, registrationData.phone,
                  (v) => updateRegistration({ phone: v }), { type: "tel", placeholder: "+1 (555) 000-0000" })}
                {field("company", "Company name", <Building className="w-4 h-4" />, registrationData.company,
                  (v) => updateRegistration({ company: v }), { placeholder: "Acme Inc." })}
                {field("address", "Address", <MapPin className="w-4 h-4" />, registrationData.address,
                  (v) => updateRegistration({ address: v }), { placeholder: "123 Main St, City, Country", textarea: true })}
              </div>
            )}

            {/* ---- Step 5: Review ---- */}
            {step === 5 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="flex items-center gap-2 text-primary-light mb-1">
                  <Shield className="w-5 h-5" />
                  <h2 className="font-semibold text-lg">Review & Submit</h2>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "Email", value: registrationData.email },
                    { label: "Name", value: `${registrationData.firstName} ${registrationData.lastName}` },
                    { label: "Phone", value: registrationData.phone },
                    { label: "Company", value: registrationData.company },
                    { label: "Address", value: registrationData.address },
                    ...(registrationData.isFilmmaker ? [
                      { label: "Movie Name", value: registrationData.movieName },
                      { label: "License Type", value: registrationData.licenseType },
                      { label: "Censor Certificate", value: registrationData.censorCertificate },
                      { label: "Censor Only", value: registrationData.onlyCensor ? "Yes" : "No" },
                    ] : []),
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-start py-2 border-b border-border last:border-0">
                      <span className="text-sm text-muted-foreground">{label}</span>
                      <span className="text-sm font-medium text-foreground text-right max-w-[60%]">{value}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 py-2">
                    <span className="text-sm text-muted-foreground">Email status</span>
                    <span className="ml-auto flex items-center gap-1 text-sm font-medium text-success">
                      <CheckCircle2 className="w-4 h-4" /> Verified
                    </span>
                  </div>
                </div>

                <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                  <input
                    type="checkbox"
                    checked={registrationData.agreedToTerms}
                    onChange={(e) => updateRegistration({ agreedToTerms: e.target.checked })}
                    className="mt-0.5 w-4 h-4 rounded border-input accent-primary-light"
                  />
                  <span className="text-sm text-muted-foreground">
                    I agree to the{" "}
                    <button type="button" className="text-primary-light hover:underline font-medium">Terms of Service</button>
                    {" "}and{" "}
                    <button type="button" className="text-primary-light hover:underline font-medium">Privacy Policy</button>
                  </span>
                </label>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-8 pt-5 border-t border-border">
              {step > 1 ? (
                <button onClick={prev} className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              ) : <span />}

              {step < 4 ? (
                <button onClick={next} className="member-btn-primary flex items-center gap-1.5">
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button onClick={handleSubmit} disabled={isLoading} className="member-btn-primary flex items-center gap-2">
                  {isLoading ? <LoadingSpinner size="sm" /> : <><Shield className="w-4 h-4" /> Create Account</>}
                </button>
              )}
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary-light hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
