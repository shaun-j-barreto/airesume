"use client";

import React, { useState } from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
  useModal,
} from "./animated-modal";
import { FileUp } from "lucide-react";
import { FileUpload } from "@/components/ui/file-upload";
import { useResumeContext } from "@/context/ResumeContext";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export function AnalyzeResumeModal() {
  const [files, setFiles] = useState<File[]>([]);
  const [role, setRole] = useState<string>("");
  const [experience, setExperience] = useState<string>("");
  const [domain, setDomain] = useState<string>("");
  const [targetCompany, setTargetCompany] = useState<string>("");
  const [jobDescription, setJobDescription] = useState<string>("");
  const router = useRouter();
  const { setData } = useResumeContext();
  const { setOpen } = useModal();

  const handleData = async () => {
    // Validations
    if (!role.trim()) {
      toast.error("Please enter a role.");
      return;
    }
    if (!experience.trim()) {
      toast.error("Please enter your job experience.");
      return;
    }
    if (!domain.trim()) {
      toast.error("Please enter your Domain.");
      return;
    }

    if (files.length == 0 || files.length > 1) {
      toast.error("Please upload exactly one resume file.");
      return;
    }

    const file = files[0];
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes

    if (file.size > MAX_FILE_SIZE) {
      toast.error("File size exceeds the 5MB limit.");
      return;
    }

    if (file.type !== "application/pdf") {
      toast.error("Only PDF files are accepted.");
      return;
    }

    const formData = new FormData();
    formData.append("role", role);
    formData.append("experience", experience);
    formData.append("domain", domain);
    formData.append("targetCompany", targetCompany);
    formData.append("jobDescription", jobDescription);
    formData.append("file", file);

    router.push("/results");
    setOpen(false);

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to submit resume analysis");
      }

      const data = await response.json();
      setData({
        role: data.role,
        experience: data.experience,
        domain: data.domain,
        targetCompany: data.targetCompany,
        jobDescription: data.jobDescription,
        strenghts: data.strengths,
        missing: data.missing,
        improvement: data.improvement,
        ats: data.ats,
        score: data.score,
        scoreJustification: data.scoreJustification,
        skillsAnalysis: data.skillsAnalysis,
        skillDistribution: data.skillDistribution,
      });
    } catch (error) {
      toast.error("Error submitting resume analysis. Please try again.");
      console.error("Submission error:", error);
    }
  };

  return (
    <div className="md:py-15 py-5 flex items-center justify-center">
      <Modal>
        {/* Main CTA Trigger aligned with Hero Section aesthetics */}
        <ModalTrigger className="bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-300 md:px-10 px-8 py-3 md:py-4 text-lg md:text-xl cursor-pointer rounded-full shadow-[0_8px_30px_rgba(234,88,12,0.3)] flex justify-center group/modal-btn relative overflow-hidden hover:shadow-[0_8px_30px_rgba(234,88,12,0.5)] z-50">
          <span className="text-white tracking-wide font-bold group-hover/modal-btn:-translate-y-20 text-center transition duration-500">
            Analyze Resume
          </span>
          <div className="translate-y-20 group-hover/modal-btn:translate-y-0 flex items-center justify-center absolute inset-0 transition duration-500 z-60 text-white">
            <FileUp className="w-6 h-6 md:w-7 md:h-7" />
          </div>
        </ModalTrigger>

        <ModalBody className="overflow-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-white/95 backdrop-blur-xl border border-orange-100 rounded-[2rem] shadow-2xl">
          <ModalContent className="p-4 md:p-6">

            {/* Modal Header */}
            <div className="text-center mb-8">
              <h4 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                Configure <span className="bg-gradient-to-r from-[#ff7f3b] to-[#ea580c] bg-clip-text text-transparent">Analysis</span>
              </h4>
              <p className="text-sm md:text-base text-slate-500 font-medium">
                Provide context to calibrate the AI scoring engine for your specific target role.
              </p>
            </div>

            {/* Form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">

              <div className="flex flex-col w-full">
                <label htmlFor="role" className="text-slate-700 text-sm font-bold mb-1.5 ml-1">
                  Job Role / Position <span className="text-orange-500">*</span>
                </label>
                <input
                  id="role"
                  className="w-full bg-slate-50/50 px-4 py-3 text-slate-900 text-sm md:text-base rounded-xl border border-orange-200/60 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-500 transition-all placeholder:text-slate-400"
                  placeholder="e.g. Software Engineer, Data Scientist"
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>

              <div className="flex flex-col w-full">
                <label htmlFor="experience" className="text-slate-700 text-sm font-bold mb-1.5 ml-1">
                  Years of Experience <span className="text-orange-500">*</span>
                </label>
                <input
                  id="experience"
                  className="w-full bg-slate-50/50 px-4 py-3 text-slate-900 text-sm md:text-base rounded-xl border border-orange-200/60 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-500 transition-all placeholder:text-slate-400"
                  placeholder="e.g. 1, 3, 5 years"
                  onChange={(e) => setExperience(e.target.value)}
                />
              </div>

              <div className="flex flex-col w-full">
                <label htmlFor="domain" className="text-slate-700 text-sm font-bold mb-1.5 ml-1">
                  Industry / Domain <span className="text-orange-500">*</span>
                </label>
                <input
                  id="domain"
                  className="w-full bg-slate-50/50 px-4 py-3 text-slate-900 text-sm md:text-base rounded-xl border border-orange-200/60 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-500 transition-all placeholder:text-slate-400"
                  placeholder="e.g. Finance, Healthcare, SaaS"
                  onChange={(e) => setDomain(e.target.value)}
                />
              </div>

              <div className="flex flex-col w-full">
                <label htmlFor="targetCompany" className="text-slate-700 text-sm font-bold mb-1.5 ml-1">
                  Target Company <span className="text-slate-400 font-normal text-xs">(Optional)</span>
                </label>
                <input
                  id="targetCompany"
                  className="w-full bg-slate-50/50 px-4 py-3 text-slate-900 text-sm md:text-base rounded-xl border border-orange-200/60 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-500 transition-all placeholder:text-slate-400"
                  placeholder="e.g. Google, Stripe, Amazon"
                  onChange={(e) => setTargetCompany(e.target.value)}
                />
              </div>

              <div className="flex flex-col md:col-span-2 w-full">
                <label htmlFor="jobDescription" className="text-slate-700 text-sm font-bold mb-1.5 ml-1">
                  Target Job Description <span className="text-slate-400 font-normal text-xs">(Highly Recommended)</span>
                </label>
                <textarea
                  id="jobDescription"
                  rows={3}
                  className="w-full bg-slate-50/50 px-4 py-3 text-slate-900 text-sm md:text-base rounded-xl border border-orange-200/60 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-500 transition-all placeholder:text-slate-400 resize-y"
                  placeholder="Paste the responsibilities, requirements, and tech stack here..."
                  onChange={(e) => setJobDescription(e.target.value)}
                />
              </div>
            </div>

            {/* Premium File Upload Area */}
            <div className="w-full mt-8 rounded-2xl overflow-hidden border-2 border-dashed border-orange-300/60 bg-orange-50/30 hover:bg-orange-50/80 transition-colors shadow-inner min-h-[200px]">
              <FileUpload onChange={(files) => setFiles(files)} />
            </div>

          </ModalContent>

          <ModalFooter className="gap-4 border-t border-slate-100 bg-slate-50/50 px-6 py-4 mt-4">
            <CancelButton />
            <StartButton handleData={handleData} />
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
}

function CancelButton() {
  const { setOpen } = useModal();

  return (
    <button
      type="button"
      onClick={() => setOpen(false)}
      className="cursor-pointer px-6 py-2.5 rounded-xl font-semibold text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition-all duration-200 text-sm md:text-base w-32"
    >
      Cancel
    </button>
  );
}

function StartButton({ handleData }: { handleData: () => void }) {
  const { clearData } = useResumeContext();

  return (
    <button
      type="button"
      className="cursor-pointer px-6 py-2.5 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-orange-600 shadow-[0_4px_14px_0_rgb(234,88,12,0.39)] hover:shadow-[0_6px_20px_rgba(234,88,12,0.23)] hover:scale-[1.02] transition-all duration-200 text-sm md:text-base w-32 flex items-center justify-center gap-2"
      onClick={() => {
        clearData();
        handleData();
      }}
    >
      Analyze
    </button>
  );
}