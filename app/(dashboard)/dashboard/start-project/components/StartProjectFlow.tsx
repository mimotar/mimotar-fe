"use client";

import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, Sparkles } from "lucide-react";
import { useState } from "react";
import { Milestone } from "../types/milestones";
import { useAuth } from "@/app/(client)/(page)/hooks/useAuth";
import { useSearchParams } from "next/navigation";
import { useNavigateProjectStep } from "../hooks/usenavigateProjectStep";
import ProjectStepOne from "./ProjectStepOne";
import { useAppSelector } from "@/lib/hooks";
import ProjectStepTwo from "./ProjectStepTwo";
import ProjectStepThree from "./ProjectStepThree";
import ProjectStepFour from "./ProjectStepFour";
import ProjectStepFive from "./ProjectStepFive";

export default function StartProjectFlow() {
  const step = Number(useSearchParams().get("step")) || 1;

  const { session } = useAuth();
  const projects = useAppSelector((state) => state.createTransaction);

  const { nextStep } = useNavigateProjectStep();

  // ONBOARDING TOUR STATES
  const [showTour, setShowTour] = useState(() => {
    return localStorage.getItem("mimotar_tour_dismissed") !== "true";
  });
  const [activeTourIndex, setActiveTourIndex] = useState(0); // 0: Title, 1: Deliverables, 2: Milestone toggle

  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");

  // MILESTONES
  const [hasMilestones, setHasMilestones] = useState(false);
  const [milestones, setMilestones] = useState<Milestone[]>([]);

  const [milestoneAddedSuccess, setMilestoneAddedSuccess] =
    useState<Milestone | null>(null);

  const formatCurrency = (val: number) => {
    return currency === "NGN"
      ? `₦${val.toLocaleString()}`
      : `$${val.toLocaleString()}`;
  };

  return (
    <main className="max-w-3xl mx-auto bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-gray-100 animate-fade-in font-sans">
      {/* Onboarding Guide Toggle Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-gray-100">
        <h1 className="text-sm font-bold text-gray-900 tracking-tight flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-brand-primary" />
          <span>New Escrow Agreement Flow</span>
        </h1>
        <button
          type="button"
          onClick={() => {
            if (showTour) {
              setShowTour(false);
              localStorage.setItem("mimotar_tour_dismissed", "true");
            } else {
              setShowTour(true);
              setActiveTourIndex(0);
              // setStep(1);
              nextStep(1);
              localStorage.setItem("mimotar_tour_dismissed", "false");
            }
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-brand-primary border border-purple-100 hover:bg-purple-100 hover:border-purple-200 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-2xs"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
          <span>
            {showTour ? "Disable Guide Tips" : "Show Interactive Guide"}
          </span>
        </button>
      </div>

      {/* Step Progress indicators - Scroll-free Column layout */}
      <div className="flex items-start justify-between mb-8 pb-3 border-b border-gray-100/50">
        {[
          { label: "Terms" },
          { label: "Milestones" },
          { label: "Invite" },
          { label: "Summary" },
          { label: "Complete" },
        ].map((s, idx) => {
          const sNum = idx + 1;
          const isCurrent = step === sNum;
          const isPassed = step > sNum;
          return (
            <div
              key={idx}
              className="flex-1 flex flex-col items-center relative min-w-0"
            >
              <div className="flex items-center w-full justify-center">
                {/* Connecting bar left */}
                <div
                  className={`flex-1 h-0.5 ${idx === 0 ? "invisible" : isCurrent || isPassed ? "bg-emerald-500" : "bg-gray-100"}`}
                />

                <div
                  className={`w-6.5 h-6.5 rounded-full flex items-center justify-center font-bold text-xs font-mono transition-all shrink-0 ${
                    isCurrent
                      ? "bg-brand-primary text-white scale-110 shadow-xs ring-4 ring-brand-primary/10"
                      : isPassed
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {sNum}
                </div>

                {/* Connecting bar right */}
                <div
                  className={`flex-1 h-0.5 ${idx === 4 ? "invisible" : isPassed ? "bg-emerald-500" : "bg-gray-100"}`}
                />
              </div>
              <span
                className={`text-[9px] sm:text-[11px] font-bold block mt-1.5 tracking-tight text-center truncate px-0.5 max-w-full ${isCurrent ? "text-brand-primary" : "text-gray-400"}`}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* STEP 1: Basic Terms */}
      {step === 1 && <ProjectStepOne />}

      {/* STEP 2: Milestones Optional Toggle */}
      {step === 2 && <ProjectStepTwo />}

      {/* STEP 3: Counterparty Invite */}
      {step === 3 && <ProjectStepThree />}

      {/* STEP 4: AGREEMENT SUMMARY (CRITICAL, EDITABLE) */}
      {step === 4 && (
        // <div className="space-y-6 animate-fade-in text-left">
        //   <div>
        //     <h2 className="text-lg font-extrabold text-[#111827]">
        //       Escrow Protection Agreement Overview
        //     </h2>
        //     <p className="text-xs text-gray-400 mt-1">
        //       Review your legally binding parameters before generated links
        //       dispatch.
        //     </p>
        //   </div>

        //   <div className="border border-purple-100 rounded-3xl p-6.5 bg-purple-100/[0.02] space-y-6 relative">
        //     <div className="absolute top-6 right-6 inline-flex items-center gap-1 text-[10px] bg-brand-primary/15 text-brand-primary font-bold px-3 py-1 rounded-full uppercase tracking-wide">
        //       🔒 Standard Escrow Lock
        //     </div>

        //     <div>
        //       <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">
        //         Project Specification
        //       </span>
        //       <h3 className="text-sm font-bold text-gray-900 mt-1.5 leading-snug">
        //         {title || "Untitled contract proposal"}
        //       </h3>
        //       <p className="text-xs text-gray-500 leading-relaxed mt-2.5 whitespace-pre-wrap">
        //         {description || "No deliverables details provided yet."}
        //       </p>
        //     </div>

        //     {attachedFiles.length > 0 && (
        //       <div>
        //         <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">
        //           Contracts guidance attachments
        //         </span>
        //         <div className="flex flex-wrap gap-2 mt-2">
        //           {attachedFiles.map((file, i) => (
        //             <span
        //               key={i}
        //               className="inline-flex items-center gap-1 bg-white border border-gray-150 rounded-xl p-2 text-xs font-medium text-slate-800"
        //             >
        //               📄 {file}
        //             </span>
        //           ))}
        //         </div>
        //       </div>
        //     )}

        //     <div className="grid grid-cols-2 md:grid-cols-4 gap-6.5 pt-4 border-t border-gray-55/40">
        //       <div>
        //         <span className="text-[10px] text-gray-400 uppercase font-bold block">
        //           Budget Value
        //         </span>
        //         <span className="text-sm font-extrabold text-gray-800 block mt-1 font-mono">
        //           {formatCurrency(amount)}
        //         </span>
        //       </div>
        //       <div>
        //         <span className="text-[10px] text-gray-400 uppercase font-bold block">
        //           Due Deadline
        //         </span>
        //         <span className="text-xs font-bold text-gray-800 block mt-1">
        //           {deadline || "No select deadline"}
        //         </span>
        //       </div>
        //       <div>
        //         <span className="text-[10px] text-gray-400 uppercase font-bold block">
        //           Fee distribution
        //         </span>
        //         <span className="text-xs font-bold text-brand-primary block mt-1 capitalize">
        //           {feePayer}
        //         </span>
        //       </div>
        //       <div>
        //         <span className="text-[10px] text-gray-400 uppercase font-bold block">
        //           Escrow Fee (3%)
        //         </span>
        //         <span className="text-xs font-bold text-[#854d0e] block mt-1 font-mono">
        //           {formatCurrency(amount * 0.03)}
        //         </span>
        //       </div>
        //     </div>

        //     {hasMilestones && milestones.length > 0 && (
        //       <div className="pt-4 border-t border-gray-55/40">
        //         <span className="text-[10px] text-gray-400 uppercase font-bold block mb-2.5">
        //           Configured Milestones Phases ({milestones.length})
        //         </span>
        //         <div className="space-y-2">
        //           {milestones.map((m, i) => (
        //             <div
        //               key={m.id}
        //               className="bg-white p-3 rounded-xl border border-gray-100 flex flex-col gap-1.5 text-xs"
        //             >
        //               <div className="flex items-center justify-between">
        //                 <div className="flex flex-col">
        //                   <span className="font-semibold text-gray-900 font-sans">
        //                     Phase {i + 1}: {m.title}
        //                   </span>
        //                   <span className="text-[10px] text-gray-400 mt-0.5">
        //                     Due {m.deadline}
        //                   </span>
        //                 </div>
        //                 <span className="font-bold text-gray-800 font-mono bg-gray-50 px-2.5 py-1 rounded border border-gray-100">
        //                   {formatCurrency(m.amount)}
        //                 </span>
        //               </div>
        //               {m.deliveryFiles && m.deliveryFiles.length > 0 ? (
        //                 <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-gray-550 border-t border-gray-100 pt-1.5">
        //                   <span>📎 Attached Files:</span>
        //                   {m.deliveryFiles.map((file, fIdx) => (
        //                     <span
        //                       key={fIdx}
        //                       className="font-mono bg-gray-55/40 text-gray-700 px-1.5 py-0.5 rounded text-[9px]"
        //                     >
        //                       {file}
        //                     </span>
        //                   ))}
        //                 </div>
        //               ) : m.deliveryFile ? (
        //                 <div className="flex items-center gap-1 text-[10px] text-gray-550 border-t border-gray-100 pt-1.5">
        //                   <span>📎 Attached File:</span>
        //                   <span className="font-mono bg-gray-55/40 text-gray-700 px-1.5 py-0.5 rounded text-[9px]">
        //                     {m.deliveryFile}
        //                   </span>
        //                 </div>
        //               ) : null}
        //             </div>
        //           ))}
        //         </div>
        //       </div>
        //     )}

        //     <div className="pt-4 border-t border-gray-55/40 grid grid-cols-1 md:grid-cols-2 gap-4">
        //       <div>
        //         <span className="text-[10px] text-gray-400 uppercase font-bold block">
        //           Counterparty Info
        //         </span>
        //         <span className="text-xs font-bold text-gray-800 block mt-1">
        //           {otherName} ({otherRole})
        //         </span>
        //         <span className="text-[10px] text-gray-400 font-medium block mt-0.5 font-mono">
        //           {otherEmail}
        //         </span>
        //       </div>
        //       <div>
        //         <span className="text-[10px] text-gray-400 uppercase font-bold block">
        //           Owner Role
        //         </span>
        //         <span className="text-xs font-bold text-gray-800 block mt-1">
        //           {session?.firstName || "" + session?.lastName || ""} (Creator)
        //         </span>
        //         <span className="text-[10px] text-brand-neutral block mt-0.5 capitalize">
        //           {/* {currentUser.role}  */}
        //           and funding initiator
        //         </span>
        //       </div>
        //     </div>
        //   </div>

        //   <div className="pt-4 flex justify-between">
        //     <button
        //       type="button"
        //       onClick={() => {
        //         nextStep(3);
        //         // setStep(3)
        //       }}
        //       className="px-5 py-3 border border-gray-200 text-gray-600 rounded-xl text-xs font-semibold hover:bg-gray-50 transition"
        //     >
        //       Modify
        //     </button>

        //     <button
        //       onClick={handleFinalSubmit}
        //       className="bg-brand-primary text-white text-xs font-bold rounded-xl px-6 py-3.5 transition flex items-center gap-2 cursor-pointer"
        //     >
        //       Create Contract
        //       <ArrowRight className="w-4 h-4" />
        //     </button>
        //   </div>
        // </div>>

        <ProjectStepFour />
      )}

      {/* STEP 5: LINK GENERATION FLOW */}
      {step === 5 && (
        // <div className="space-y-8 animate-fade-in text-center py-6">
        //   <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
        //     <CheckCircle className="w-9 h-9" />
        //   </div>

        //   <div>
        //     <h2 className="text-xl font-extrabold text-gray-900">
        //       Agreement Link Dispatched!
        //     </h2>
        //     <p className="text-xs text-slate-500 max-w-md mx-auto mt-2 leading-relaxed">
        //       We have generated the secure escrow contract parameter mapping and
        //       shared notification request to{" "}
        //       <span className="font-bold text-gray-800">{otherEmail}</span>.
        //     </p>
        //   </div>

        //   <div className="max-w-md mx-auto p-4.5 bg-gray-50 rounded-2xl flex items-center gap-3">
        //     <input
        //       type="text"
        //       readOnly
        //       value={`${window.location.origin}/accept-agreement/${generatedId}`}
        //       className="flex-1 bg-transparent text-xs text-gray-500 font-semibold focus:outline-none select-all truncate border-none font-mono"
        //     />
        //     <button
        //       onClick={copyAgreementLink}
        //       className="p-2.5 bg-white border border-gray-150 hover:bg-slate-50 text-brand-primary rounded-xl transition cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-xs active:scale-95"
        //     >
        //       {copied ? (
        //         "Copied!"
        //       ) : (
        //         <>
        //           <Copy className="w-4 h-4" /> Copy Link
        //         </>
        //       )}
        //     </button>
        //   </div>

        //   <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
        //     <Link
        //       href="/dashboard"
        //       //   onClick={() => {
        //       //     setActivePage("dashboard");
        //       //   }}
        //       className="flex-1 py-3 bg-brand-primary text-white text-xs font-bold rounded-xl transition hover:bg-brand-primary/95 cursor-pointer text-center"
        //     >
        //       Dashboard
        //     </Link>
        //     <button
        //       onClick={() => {
        //         // setStep(1);
        //         nextStep(1);
        //         setTitle("");
        //         setDescription("");
        //         setAmount(0);
        //         setDeadline("");
        //         setMilestones([]);
        //         setOtherName("");
        //         setOtherEmail("");
        //         setOtherPhone("");
        //       }}
        //       className="flex-1 py-3 border border-gray-200 text-gray-600 text-xs font-semibold rounded-xl hover:bg-gray-50 transition cursor-pointer text-center"
        //     >
        //       New Project
        //     </button>
        //   </div>
        // </div>
        <ProjectStepFive />
      )}

      {/* Milestone Creation Success Modal Notification */}
      <AnimatePresence>
        {milestoneAddedSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMilestoneAddedSuccess(null)}
              className="absolute inset-0 bg-black/55 backdrop-blur-xs select-none"
            />

            {/* Container Card */}
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative bg-white max-w-sm w-full rounded-2xl p-6 text-center shadow-2xl border border-gray-100 flex flex-col items-center gap-4 z-10 font-sans"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-500 flex items-center justify-center shadow-sm">
                <CheckCircle className="w-6 h-6 animate-pulse" />
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">
                  Milestone Phase Added
                </h3>
                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                  Your phase contract has been registered successfully. The
                  project total contract value was updated automatically!
                </p>
              </div>

              {/* Milestone Visual Brief Card */}
              <div className="w-full bg-slate-50 border border-slate-100/85 rounded-xl p-3.5 text-left space-y-2">
                <div className="flex items-center justify-between border-b border-gray-100 pb-1.5">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    Milestone {milestones.length}
                  </span>
                  <span className="text-xs font-bold text-brand-primary font-mono bg-purple-50 px-2 py-0.5 rounded border border-brand-primary/10">
                    {formatCurrency(milestoneAddedSuccess.amount)}
                  </span>
                </div>

                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-gray-800 line-clamp-1">
                    {/* {milestoneAddedSuccess.title} */}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-semibold mt-1">
                    <span>📅 Deadline: {milestoneAddedSuccess.deadline}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMilestoneAddedSuccess(null)}
                className="w-full py-2.5 bg-brand-primary hover:bg-brand-primary/95 text-white text-xs font-bold rounded-xl transition cursor-pointer text-center shadow-md shadow-brand-primary/10 select-none"
              >
                Awesome, got it
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
