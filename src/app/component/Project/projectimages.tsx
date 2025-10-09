"use client";

import React from "react";
import { CheckCircle, ArrowRight, ArrowLeft, Cpu } from "lucide-react";

interface Step {
  step: number;
  title: string;
  desc: string;
  duration?: string;
}

interface DesignProcessProps {
  steps: Step[];
  features: string[];
  results: string;
  previousProject?: string;
  nextProject?: string;
}

const DesignProcess: React.FC<DesignProcessProps> = ({
  steps,
  features,
  results,
  previousProject,
  nextProject,
}) => {
  return (
    <section className="w-full bg-[#070C14] text-gray-300 py-20">
      <div className="max-w-5xl mx-auto px-6 rounded-2xl p-10 space-y-20 shadow-[0_0_30px_rgba(0,0,0,0.4)]">
        
        {/* Design Process */}
        <div>
          <h2 className="text-[42px] md:text-[50px] font-[500] text-transparent bg-clip-text bg-gradient-to-r from-[#4F9DFF] to-[#00E0FF] mb-12 text-center">
            Design Process
          </h2>

          <div className="space-y-6">
            {steps.map((item) => (
              <div
                key={item.step}
                className="flex flex-col md:flex-row justify-between items-start bg-[#0C1420] p-6 rounded-xl border border-[rgba(255,255,255,0.03)] hover:border-[#00E0FF]/30 transition-all duration-300 hover:shadow-[0_0_25px_#00E0FF30]"
              >
                <div className="flex gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-[#0F4DFF] to-[#00E0FF] text-white font-bold text-xl shadow-[0_0_15px_#00E0FF50]">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1 text-lg md:text-xl">
                      {item.title}
                    </h4>
                    <p className="text-[18px] text-gray-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
                {item.duration && (
                  <span className="text-sm text-gray-300 bg-[#09121D] px-3 py-1 rounded-md mt-4 md:mt-0 self-end md:self-center">
                    {item.duration}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        {features.length > 0 && (
          <div className="bg-[#0C1420] rounded-xl p-10 border border-[rgba(255,255,255,0.03)]">
            <h3 className="text-[42px] md:text-[50px] font-[500] text-transparent bg-clip-text bg-gradient-to-r from-[#4F9DFF] to-[#00E0FF] mb-8 text-center md:text-left">
              Core Features
            </h3>
            <div className="grid md:grid-cols-2 gap-5">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="text-[#00E0FF] w-5 h-5 mt-1" />
                  <p className="text-[18px] text-gray-300">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        <div className="bg-[#0C1420] rounded-xl p-10 border border-[rgba(255,255,255,0.03)]">
          <div className="flex items-center gap-2 mb-4">
            <Cpu className="text-[#00E0FF] w-6 h-6" />
            <h3 className="text-[42px] md:text-[50px] font-[500] text-transparent bg-clip-text bg-gradient-to-r from-[#4F9DFF] to-[#00E0FF]">
              Results & Impact
            </h3>
          </div>
          <p className="text-[18px] text-gray-300 leading-relaxed">{results}</p>
        </div>

        {/* Navigation */}
        <div className="text-center border-t border-[rgba(255,255,255,0.05)] pt-10 mt-8">
          <h3 className="text-[42px] md:text-[50px] font-[500] text-transparent bg-clip-text bg-gradient-to-r from-[#4F9DFF] to-[#00E0FF] mb-4">
            Explore More Projects
          </h3>

          <div className="flex justify-center gap-4 flex-wrap">
            {previousProject && (
              <button className="border border-[rgba(255,255,255,0.08)] text-gray-200 px-6 py-3 text-[18px] rounded-md flex items-center gap-2 hover:bg-[rgba(255,255,255,0.05)] transition">
                <ArrowLeft className="w-5 h-5" />
                {previousProject}
              </button>
            )}

            {nextProject && (
              <button className="bg-gradient-to-r from-[#0F4DFF] to-[#00E0FF] text-white text-[18px] font-semibold px-6 py-3 rounded-md flex items-center gap-2 hover:opacity-90 transition">
                {nextProject}
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignProcess;
