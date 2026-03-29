"use client";

import { useState } from "react";
import { generateText } from "ai";
import { deepseek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return deepseek("deepseek-chat");
}

type NaicsCategory = "sdvosb" | "8a" | "hubzone" | "small" | "other" | "none";
type Role = "prime" | "subcontractor";

export default function RFPProposalPage() {
  const [rfpTitle, setRfpTitle] = useState("");
  const [agency, setAgency] = useState("");
  const [naicsCode, setNaicsCode] = useState("");
  const [socioCategory, setSocioCategory] = useState<NaicsCategory>("none");
  const [role, setRole] = useState<Role>("prime");
  const [projectData, setProjectData] = useState("");
  const [keyPersonnel, setKeyPersonnel] = useState("");
  const [technicalApproach, setTechnicalApproach] = useState("");
  const [teaming, setTeaming] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfpTitle.trim() || !projectData.trim()) {
      setError("Please provide RFP title and project data.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const { text } = await generateText({
        model: getDeepSeekClient(),
        prompt: `You are an expert government contracting business development professional. Generate a complete, compliant RFP response package.

RFP TITLE: ${rfpTitle}
AGENCY: ${agency || "Federal Agency"}
NAICS CODE: ${naicsCode || "Not specified"}
SOCIOECONOMIC CATEGORY: ${socioCategory}
ROLE: ${role}
PAST PROJECT DATA:
${projectData}
KEY PERSONNEL:
${keyPersonnel || "Not specified"}
TECHNICAL APPROACH:
${technicalApproach || "Not specified"}
TEAMING ARRANGEMENT:
${teaming || "Not specified"}

Produce a complete RFP response package with ALL of the following sections:

## 1. EXECUTIVE SUMMARY
- Agency problem/opportunity statement
- Your proposed solution summary
- Key differentiators and corporate strengths
- Why your team is best positioned to succeed

## 2. TECHNICAL APPROACH
- Understanding of the work/requirement
- Proposed methodology and solution architecture
- Quality control and assurance approach
- Innovation and added value
- Deliverables and milestones

## 3. MANAGEMENT APPROACH
- Project organization chart description
- Key personnel roles and responsibilities
- Staffing plan
- Schedule management
- Risk management approach
- Communication and reporting plan

## 4. PAST PERFORMANCE NARRATIVES (2-3 per project)
For each past project provided:
- Project name, client, period of performance, value
- Description of work (similarity to RFP)
- Results achieved and metrics
- Relevance to this procurement

## 5. KEY PERSONNEL RESUMES
For each key person:
- Name, role, current position
- Education and certifications
- Relevant experience (3-5 key projects)
- Specific qualifications that match requirements

## 6. CORPORATE EXPERIENCE
- Company overview and capabilities
- Relevant contract vehicles and GWACs
- Certifications and clearances
- Corporate past performance summary

## 7. SOCIOECONOMIC NARRATIVES
- ${socioCategory === "sdvosb" ? "Service-Disabled Veteran-Owned Small Business participation plan" : ""}
- ${socioCategory === "8a" ? "8(a) Business Development program participation narrative" : ""}
- ${socioCategory === "hubzone" ? "HUBZone small business participation plan" : ""}
- Small business subcontracting plan
- Mentor-protégé arrangements (if applicable)

## 8. COMPLIANCE MATRIX
A table mapping common RFP sections/requirements to where they are addressed in the proposal:
| RFP Requirement | Section | Page # | Compliant (Y/N) |

## 9. QUALITY ASSURANCE APPROACH
- Quality management system description
- Inspection and acceptance approach
- Performance-based contracting alignment

Write in professional government proposal style — clear, specific, compliance-focused, and benefit-oriented. Use the STAR method (Situation, Task, Action, Result) for past performance.`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred generating the proposal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white">Government RFP & Contract Proposal Generator</h1>
          </div>
          <p className="text-gray-400 text-sm">Generate a complete, compliant RFP response package — technical approach, past performance narratives, staffing plans, and compliance matrix.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">RFP Title & Number</label>
              <input type="text" value={rfpTitle} onChange={(e) => setRfpTitle(e.target.value)} placeholder="e.g., Solicitation #47QFCA-24-R-00001" className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Agency</label>
              <input type="text" value={agency} onChange={(e) => setAgency(e.target.value)} placeholder="e.g., Department of Veterans Affairs" className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">NAICS Code</label>
              <input type="text" value={naicsCode} onChange={(e) => setNaicsCode(e.target.value)} placeholder="e.g., 541512" className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Socioeconomic Category</label>
              <select value={socioCategory} onChange={(e) => setSocioCategory(e.target.value as NaicsCategory)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500">
                <option value="none">None</option>
                <option value="sdvosb">SDVOSB</option>
                <option value="8a">8(a)</option>
                <option value="hubzone">HUBZone</option>
                <option value="small">Small Business</option>
                <option value="other">Other Set-Aside</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value as Role)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500">
                <option value="prime">Prime Contractor</option>
                <option value="subcontractor">Subcontractor</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Past Project Data (3-5 projects) <span className="text-red-400">*</span></label>
            <textarea value={projectData} onChange={(e) => setProjectData(e.target.value)} placeholder="For each project, provide: Project name, client, period, contract value, description of work, key results/metrics achieved..." rows={8} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Key Personnel</label>
            <textarea value={keyPersonnel} onChange={(e) => setKeyPersonnel(e.target.value)} placeholder="Name, title, years of experience, relevant certifications, and key project experience for each key person..." rows={5} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Technical Approach</label>
              <textarea value={technicalApproach} onChange={(e) => setTechnicalApproach(e.target.value)} placeholder="Describe your proposed solution, methodology, and technical differentiators..." rows={5} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Teaming Arrangement</label>
              <textarea value={teaming} onChange={(e) => setTeaming(e.target.value)} placeholder="Subcontractors, partners, joint venture arrangements, Teaming Agreement status..." rows={5} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm" />
            </div>
          </div>

          {error && <div className="bg-red-900/20 border border-red-500/40 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}

          <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white font-semibold py-3 rounded-lg transition-colors">
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Generating RFP Proposal Package...
              </span>
            ) : "Generate RFP Proposal Package"}
          </button>
        </form>

        {output && (
          <div className="bg-[#0f0f1a] border border-purple-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-purple-300">RFP Response Package</h2>
              <button onClick={() => navigator.clipboard.writeText(output)} className="text-sm text-purple-400 hover:text-purple-300 border border-purple-500/30 px-3 py-1 rounded-lg transition-colors">Copy</button>
            </div>
            <pre className="whitespace-pre-wrap text-sm text-gray-200 font-mono leading-relaxed">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
