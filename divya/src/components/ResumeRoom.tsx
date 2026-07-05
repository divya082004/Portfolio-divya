import { useState } from 'react';
import { EDUCATION, PROJECTS, ACHIEVEMENTS } from '../data';
import { FileText, Printer, Download, Eye, X } from 'lucide-react';

export default function ResumeRoom() {
  const [showFullSimulatedPdf, setShowFullSimulatedPdf] = useState(false);

  const internship = EDUCATION.find(edu => edu.year === 'Internship') || EDUCATION[2];

  const handlePrint = () => {
    window.print();
  };

  const downloadHtmlResume = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Divya_S_Resume</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --color-coral: #E8674A;
      --color-teal: #40A497;
      --text: #1E293B;
      --text-dim: #64748B;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: 'Inter', sans-serif;
      color: var(--text);
      background-color: #f1f5f9;
      padding: 40px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .actions {
      display: flex;
      gap: 12px;
      margin-bottom: 24px;
    }
    .btn {
      padding: 10px 20px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      transition: all 0.2s ease;
    }
    .btn-primary {
      background-color: var(--color-coral);
      color: #ffffff;
    }
    .btn-primary:hover {
      background-color: #d1563a;
    }
    .resume-container {
      width: 100%;
      max-width: 820px;
      background-color: #ffffff;
      box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1);
      padding: 50px;
      border-radius: 4px;
      position: relative;
    }
    
    /* Header */
    .header {
      border-bottom: 2px solid var(--color-coral);
      padding-bottom: 24px;
      margin-bottom: 30px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
    }
    .header h1 {
      font-size: 38px;
      font-weight: 700;
      color: #0f172a;
      letter-spacing: -0.02em;
      margin-bottom: 6px;
    }
    .header p {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      color: var(--color-coral);
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    .contact-info {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      color: var(--text-dim);
      text-align: right;
      line-height: 1.6;
    }
    .contact-info a {
      color: var(--color-teal);
      text-decoration: underline;
    }

    /* Grid Layout */
    .grid {
      display: grid;
      grid-template-columns: 1fr 260px;
      gap: 40px;
    }
    .section-title {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #0f172a;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 6px;
      margin-bottom: 16px;
    }
    .col {
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    /* Items */
    .profile-text {
      font-size: 13px;
      line-height: 1.6;
      color: #475569;
    }
    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 4px;
    }
    .item-title {
      font-size: 14px;
      font-weight: 600;
      color: #0f172a;
    }
    .item-meta {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      color: var(--text-dim);
    }
    .item-sub {
      font-size: 11px;
      font-weight: 600;
      color: var(--color-teal);
      margin-bottom: 8px;
    }
    .item-desc {
      font-size: 12px;
      line-height: 1.6;
      color: #475569;
    }
    .project-item {
      border-left: 2px solid #e2e8f0;
      padding-left: 14px;
      margin-bottom: 24px;
    }
    .project-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .tag {
      font-family: 'JetBrains Mono', monospace;
      font-size: 9px;
      background-color: #f1f5f9;
      color: #475569;
      padding: 2px 6px;
      border-radius: 3px;
    }

    /* Skills column spacing */
    .skill-cat {
      margin-bottom: 14px;
    }
    .skill-cat-title {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 4px;
      letter-spacing: 0.05em;
    }
    .skill-cat-list {
      font-size: 11px;
      line-height: 1.5;
      color: #475569;
    }

    /* Certifications */
    .cert-list {
      list-style-type: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .cert-item {
      font-size: 11px;
      line-height: 1.4;
      color: #475569;
      position: relative;
      padding-left: 12px;
    }
    .cert-item::before {
      content: "•";
      color: var(--color-coral);
      font-weight: bold;
      position: absolute;
      left: 0;
    }
    .cert-title {
      font-weight: 600;
      color: #334155;
    }
    .cert-source {
      font-size: 10px;
      color: var(--text-dim);
    }

    .footer {
      margin-top: 45px;
      border-top: 1px solid #e2e8f0;
      padding-top: 16px;
      text-align: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      color: #94a3b8;
    }

    /* Print Styles */
    @media print {
      body {
        background-color: #ffffff;
        padding: 0;
      }
      .actions {
        display: none !important;
      }
      .resume-container {
        box-shadow: none;
        padding: 0;
        width: 100%;
        max-width: 100%;
      }
    }
  </style>
</head>
<body>
  <div class="actions">
    <button onclick="window.print()" class="btn btn-primary">
      Print / Save as PDF
    </button>
  </div>

  <div class="resume-container">
    <div class="header">
      <div>
        <h1>DIVYA S</h1>
        <p>UX/UI Designer &bull; Front-End-Developer &bull; Product Designer</p>
      </div>
      <div class="contact-info">
        <div>divyashankar004@gmail.com</div>
        <div>+91 99801 86220</div>
        <div>Bengaluru, Karnataka</div>
        <div><a href="https://linkedin.com/in/divya-s-9b1070338" target="_blank">linkedin.com/in/divya-s-9b1070338</a></div>
      </div>
    </div>

    <div class="grid">
      <!-- Left Column -->
      <div class="col" style="grid-column: 1;">
        <div>
          <div class="section-title">ABOUT ME</div>
          <p class="profile-text">
            Creative and enthusiastic Computer Science and Design graduate with a strong foundation in UI/UX Design, Front-End Development, and Android Application Development. Skilled in designing intuitive user interfaces, developing responsive web applications, and building Android applications using modern technologies. Proficient in Figma, HTML, CSS, JavaScript, Kotlin, Python, Jetpack Compose, Firebase, and Material Design. Passionate about creating user-centered digital experiences and eager to contribute to innovative product teams.
          </p>
        </div>

        <div>
          <div class="section-title">INTERNSHIP EXPERIENCE</div>
          <div>
            <div class="item-header">
              <div class="item-title">${internship.institution}</div>
              <div class="item-meta">Technical Internship</div>
            </div>
            <div class="item-sub" style="color: var(--color-coral); font-weight: 700;">${internship.title}</div>
            <p class="item-desc" style="margin-bottom: 10px;">${internship.overview || internship.description}</p>
            
            <div style="margin-bottom: 10px;">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700; color: var(--color-teal); display: block; margin-bottom: 4px; text-transform: uppercase;">KEY RESPONSIBILITIES</span>
              <ul style="font-size: 11px; color: #475569; padding-left: 16px; margin-bottom: 8px;">
                ${internship.responsibilities ? internship.responsibilities.map(r => `<li style="margin-bottom: 2px;">${r}</li>`).join('') : ''}
              </ul>
            </div>

            <div style="margin-bottom: 10px;">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700; color: var(--color-teal); display: block; margin-bottom: 4px; text-transform: uppercase;">KEY LEARNING OUTCOMES</span>
              <ul style="font-size: 11px; color: #475569; padding-left: 16px; margin-bottom: 8px;">
                ${internship.learningOutcomes ? internship.learningOutcomes.map(l => `<li style="margin-bottom: 2px;">${l}</li>`).join('') : ''}
              </ul>
            </div>

            <div style="margin-bottom: 6px; font-size: 11px;">
              <strong>Technologies Used:</strong> ${internship.technologies ? internship.technologies.join(', ') : ''}
            </div>
            <div style="font-size: 11px; margin-bottom: 6px;">
              <strong>Skills Gained:</strong> ${internship.skillsGained ? internship.skillsGained.join(', ') : ''}
            </div>
          </div>
        </div>

        <div>
          <div class="section-title">PROJECTS</div>
          ${PROJECTS.map(proj => `
            <div class="project-item">
              <div class="item-title" style="font-weight: 700; text-transform: uppercase; font-size: 13px; color: #0f172a; margin-bottom: 4px;">${proj.title}</div>
              <p class="item-desc" style="margin-bottom: 8px; font-weight: 500;">${proj.description}</p>
              ${proj.overview ? `<p class="item-desc" style="margin-bottom: 8px; color: #475569;"><strong>Overview:</strong> ${proj.overview}</p>` : ''}
              ${proj.objective ? `<p class="item-desc" style="margin-bottom: 8px; color: #475569;"><strong>Objective:</strong> ${proj.objective}</p>` : ''}
              ${proj.features ? `
                <div style="margin-bottom: 8px;">
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 9px; font-weight: 700; color: var(--color-teal); display: block; margin-bottom: 2px; text-transform: uppercase;">Key Features</span>
                  <ul style="font-size: 11px; color: #475569; padding-left: 14px; margin-bottom: 4px;">
                    ${proj.features.map(f => `<li style="margin-bottom: 1px;">${f}</li>`).join('')}
                  </ul>
                </div>
              ` : ''}
              ${proj.designProcess ? `
                <div style="margin-bottom: 8px;">
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 9px; font-weight: 700; color: var(--color-teal); display: block; margin-bottom: 2px; text-transform: uppercase;">Design Process Workflow</span>
                  <p style="font-size: 11px; color: #475569;">${proj.designProcess.join(' &rarr; ')}</p>
                </div>
              ` : ''}
              ${proj.workflow ? `
                <div style="margin-bottom: 8px;">
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 9px; font-weight: 700; color: var(--color-coral); display: block; margin-bottom: 2px; text-transform: uppercase;">Machine Learning Pipeline Workflow</span>
                  <p style="font-size: 11px; color: #475569; font-family: 'JetBrains Mono', monospace;">${proj.workflow.join(' &rarr; ')}</p>
                </div>
              ` : ''}
              ${proj.challenges ? `
                <div style="margin-bottom: 8px;">
                  <span style="font-family: 'JetBrains Mono', monospace; font-size: 9px; font-weight: 700; color: var(--color-coral); display: block; margin-bottom: 2px; text-transform: uppercase;">Challenges Faced &amp; Resolutions</span>
                  <ul style="font-size: 11px; color: #475569; padding-left: 14px; margin-bottom: 4px;">
                    ${proj.challenges.map(c => `<li style="margin-bottom: 1px;">${c}</li>`).join('')}
                  </ul>
                </div>
              ` : ''}
              ${proj.outcome ? `<p class="item-desc" style="font-size: 11px; color: #475569; margin-top: 4px;"><strong>Outcome achieved:</strong> ${proj.outcome}</p>` : ''}
              <div class="project-tags">
                ${proj.tags.map(t => `<span class="tag">${t}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Right Column -->
      <div class="col" style="grid-column: 2;">
        <div>
          <div class="section-title">EDUCATION</div>
          <div style="margin-bottom: 16px;">
            <div class="item-title" style="font-size: 12px;">B.E. Computer Science and Design</div>
            <div class="item-desc" style="font-size: 11px; font-weight: 500;">BGS College of Engineering and Technology</div>
            <div class="item-meta" style="margin-bottom: 2px;">2023 – 2026</div>
            <div class="item-desc" style="font-size: 11px; font-weight: 600; color: var(--color-teal);">CGPA: 8.04</div>
          </div>
          <div>
            <div class="item-title" style="font-size: 12px;">Diploma – Computer Science and Engineering</div>
            <div class="item-desc" style="font-size: 11px; font-weight: 500;">East West Polytechnic</div>
            <div class="item-meta" style="margin-bottom: 2px;">2020 – 2023</div>
            <div class="item-desc" style="font-size: 11px; font-weight: 600; color: var(--color-teal);">CGPA: 8.08</div>
          </div>
        </div>

        <div>
          <div class="section-title">SKILLS</div>
          <div class="skill-cat">
            <div class="skill-cat-title">UI/UX DESIGN</div>
            <div class="skill-cat-list">USER RESEARCH | WIREFRAMING | PROTOTYPING | USER FLOW DESIGN | RESPONSIVE DESIGN | DESIGN THINKING</div>
          </div>
          <div class="skill-cat">
            <div class="skill-cat-title">SOFT SKILLS</div>
            <div class="skill-cat-list">COMMUNICATION | PROBLEM SOLVING | TEAM COLLABORATION | CREATIVITY | TIME MANAGEMENT | ATTENTION TO DETAIL</div>
          </div>
          <div class="skill-cat">
            <div class="skill-cat-title">TOOLS</div>
            <div class="skill-cat-list">FIGMA | CANVA</div>
          </div>
          <div class="skill-cat">
            <div class="skill-cat-title">Front-End-Developer</div>
            <div class="skill-cat-list">HTML5 | CSS3 | Javascript</div>
          </div>
          <div class="skill-cat">
            <div class="skill-cat-title">PROGRAMMING LANGUAGES</div>
            <div class="skill-cat-list">KOTLIN | PYTHON</div>
          </div>
          <div class="skill-cat">
            <div class="skill-cat-title">DEVELOPMENT TOOLS</div>
            <div class="skill-cat-list">ANDROID STUDIO | FIREBASE | GOOGLE AI STUDIO</div>
          </div>
        </div>

        <div>
          <div class="section-title">CERTIFICATIONS</div>
          <ul class="cert-list">
            <li class="cert-item">
              <span class="cert-title">Android App Development using Generative AI – Mind Matrix</span>
            </li>
            <li class="cert-item">
              <span class="cert-title">UI/UX Design using Figma</span>
            </li>
            <li class="cert-item">
              <span class="cert-title">Basics of Data Science – YJ Infotech Solution</span>
            </li>
            <li class="cert-item">
              <span class="cert-title">Artificial Intelligence and Machine Learning – Zetacoding Innovative Solutions</span>
            </li>
            <li class="cert-item">
              <span class="cert-title">Generative AI Workshop – Accurate Info Solution</span>
            </li>
            <li class="cert-item">
              <span class="cert-title">Basics of Python – Infosys Springboard</span>
              <div class="cert-source">19 September 2024</div>
            </li>
            <li class="cert-item">
              <span class="cert-title">Deep Dive into Python Libraries with Data Application Projects – GIGA Skill Technologies</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer">
      DIVYA S &bull; CV PROFILE &bull; GENERATED IN 2026
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Divya_S_Resume.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative">
      <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-5 md:p-8 relative overflow-hidden">
        {/* Abstract background graphics */}
        <div className="absolute right-0 top-0 -translate-y-12 translate-x-12 w-64 h-64 rounded-full bg-[var(--color-coral)] opacity-[0.03] pointer-events-none" />
        <div className="absolute left-0 bottom-0 translate-y-12 -translate-x-12 w-48 h-48 rounded-full bg-[var(--color-teal)] opacity-[0.03] pointer-events-none" />

        <div className="relative z-10">
          <h3 className="text-xl md:text-2xl mb-3 text-[var(--text)] font-bold uppercase tracking-wider">
            Divya S — Digital Resume
          </h3>
          <p className="font-sans text-xs md:text-sm text-[var(--text-dim)] max-w-2xl leading-relaxed mb-6">
            A comprehensive overview of academic accomplishments, core technical competencies, and design projects formulated into a single, structured design layout. Click to explore or print.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowFullSimulatedPdf(true)}
              className="px-5 py-2.5 bg-[var(--color-coral)] text-white font-mono text-xs font-bold tracking-widest rounded-sm hover:bg-[var(--color-coral)]/90 transition-all duration-200 cursor-pointer flex items-center gap-2"
            >
              <Eye size={16} />
              <span>PREVIEW LIVE RESUME</span>
            </button>

            <button
              onClick={downloadHtmlResume}
              className="px-5 py-2.5 border border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--text)] font-mono text-xs font-bold tracking-widest rounded-sm hover:bg-[var(--card-border)] transition-all duration-200 cursor-pointer flex items-center gap-2"
            >
              <Download size={16} />
              <span>DOWNLOAD RESUME</span>
            </button>
          </div>
        </div>
      </div>

      {/* Simulated High-Fidelity A4 Resume Modal */}
      {showFullSimulatedPdf && (
        <div className="fixed inset-0 z-50 bg-[#0F1420]/80 backdrop-blur-xs flex justify-center items-start overflow-y-auto p-4 md:p-8 animate-fade-in">
          <div className="relative w-full max-w-[850px] bg-white text-[#1E293B] shadow-2xl rounded-sm overflow-hidden my-4">
            
            {/* Modal Control Bar (sticky at top of modal) */}
            <div className="sticky top-0 bg-[#F1F5F9] border-b border-slate-200 px-5 py-3.5 flex items-center justify-between z-10">
              <div className="flex items-center gap-2 text-slate-800">
                <FileText className="text-[var(--color-coral)]" size={18} />
                <span className="font-mono text-[10px] font-bold tracking-wider uppercase">A4_PREVIEW_DIVYA_S.pdf</span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={downloadHtmlResume}
                  className="p-2 text-white bg-[var(--color-coral)] hover:bg-[var(--color-coral)]/95 rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider font-bold"
                  title="Download Resume file"
                >
                  <Download size={14} />
                  <span>Download</span>
                </button>
                <button
                  onClick={handlePrint}
                  className="p-2 text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 rounded-sm border border-slate-200 transition-colors cursor-pointer flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider font-bold"
                  title="Print Resume"
                >
                  <Printer size={14} />
                  <span className="hidden sm:inline">Print</span>
                </button>
                <button
                  onClick={() => setShowFullSimulatedPdf(false)}
                  className="p-2 text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 rounded-sm border border-slate-200 transition-colors cursor-pointer flex items-center"
                  aria-label="Close Preview"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Print Area - Structured to match standard A4 Resume */}
            <div id="resume-print-view" className="p-8 md:p-12 font-sans bg-white leading-normal text-[#1E293B]">
              {/* Header */}
              <div className="border-b-2 border-[var(--color-coral)] pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                  <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-2">DIVYA S</h2>
                  <p className="text-lg font-medium text-[var(--color-coral)] tracking-wide uppercase font-mono text-[11px] font-bold">
                    UX/UI Designer &bull; Front-End-Developer &bull; Product Designer
                  </p>
                </div>
                <div className="text-sm text-slate-500 font-mono flex flex-col gap-1 items-start md:items-end text-xs">
                  <span>divyashankar004@gmail.com</span>
                  <span>+91 99801 86220</span>
                  <span>Bengaluru, Karnataka</span>
                  <a href="https://linkedin.com/in/divya-s-9b1070338" target="_blank" rel="noopener" className="text-[var(--color-teal)] underline">
                    linkedin.com/in/divya-s-9b1070338
                  </a>
                </div>
              </div>

              {/* Grid Body */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_250px] gap-8">
                {/* Left Column (Experience & Projects) */}
                <div className="flex flex-col gap-8">
                  {/* Summary */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 border-b border-slate-200 pb-1 font-mono">
                      ABOUT ME
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Creative and enthusiastic Computer Science and Design graduate with a strong foundation in UI/UX Design, Front-End Development, and Android Application Development. Skilled in designing intuitive user interfaces, developing responsive web applications, and building Android applications using modern technologies. Proficient in Figma, HTML, CSS, JavaScript, Kotlin, Python, Jetpack Compose, Firebase, and Material Design. Passionate about creating user-centered digital experiences and eager to contribute to innovative product teams.
                    </p>
                  </div>

                  {/* Internships */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 border-b border-slate-200 pb-1 font-mono">
                      INTERNSHIP EXPERIENCE
                    </h3>
                    <div className="mb-4 text-xs">
                      <div className="flex justify-between items-start flex-wrap gap-2 mb-1">
                        <h4 className="text-sm font-semibold text-slate-800">{internship.institution}</h4>
                        <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">Technical Internship</span>
                      </div>
                      <p className="text-xs text-[var(--color-coral)] font-bold mb-1.5">{internship.title}</p>
                      <p className="text-xs text-slate-600 leading-relaxed mb-3">
                        {internship.overview || internship.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
                        <div>
                          <span className="font-mono text-[9px] font-bold text-slate-900 uppercase block mb-1.5 tracking-wider">RESPONSIBILITIES</span>
                          <ul className="list-disc list-inside text-[11px] text-slate-600 space-y-1 pl-1">
                            {internship.responsibilities?.map((resp, rIdx) => (
                              <li key={rIdx} className="leading-snug">{resp}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <span className="font-mono text-[9px] font-bold text-slate-900 uppercase block mb-1.5 tracking-wider">LEARNING OUTCOMES</span>
                          <ul className="list-disc list-inside text-[11px] text-slate-600 space-y-1 pl-1">
                            {internship.learningOutcomes?.map((out, oIdx) => (
                              <li key={oIdx} className="leading-snug">{out}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 text-[11px] text-slate-600 border-t border-slate-100 pt-2.5">
                        <div><strong>Technologies Used:</strong> {internship.technologies?.join(', ')}</div>
                        <div><strong>Skills Gained:</strong> {internship.skillsGained?.join(', ')}</div>
                      </div>
                    </div>
                  </div>

                  {/* Projects */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 border-b border-slate-200 pb-1 font-mono">
                      PROJECTS
                    </h3>
                    <div className="flex flex-col gap-5">
                      {PROJECTS.map((proj) => (
                        <div key={proj.id} className="border-l-2 border-slate-200 pl-4 text-xs">
                          <h4 className="text-xs font-bold text-slate-800 mb-1 uppercase tracking-wide">{proj.title}</h4>
                          <p className="text-[11px] text-slate-600 mb-2 leading-relaxed">{proj.description}</p>
                          {proj.features && (
                            <div className="mb-2">
                              <span className="font-mono text-[8px] font-bold text-[var(--color-teal)] uppercase block mb-0.5">Key Features</span>
                              <p className="text-[11px] text-slate-500 leading-normal">{proj.features.slice(0, 4).join(' • ')}</p>
                            </div>
                          )}
                          {proj.challenges && (
                            <div className="mb-2">
                              <span className="font-mono text-[8px] font-bold text-[var(--color-coral)] uppercase block mb-0.5">Challenges &amp; Solutions</span>
                              <p className="text-[11px] text-slate-500 leading-normal">{proj.challenges.join(' • ')}</p>
                            </div>
                          )}
                          {proj.outcome && (
                            <p className="text-[11px] text-slate-600 mb-2"><strong>Outcome:</strong> {proj.outcome}</p>
                          )}
                          <div className="flex flex-wrap gap-1.5">
                            {proj.tags.map((tag) => (
                              <span key={tag} className="bg-slate-100 text-slate-600 text-[9px] px-2 py-0.5 rounded-sm font-mono font-medium">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column (Skills & Education) */}
                <div className="flex flex-col gap-8">
                  {/* Education */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 border-b border-slate-200 pb-1 font-mono">
                      EDUCATION
                    </h3>
                    <div className="flex flex-col gap-4">
                      {EDUCATION.filter(e => e.year !== 'Internship').map((edu) => (
                        <div key={edu.year}>
                          <h4 className="text-xs font-bold text-slate-800">{edu.title}</h4>
                          <p className="text-[11px] text-slate-600 font-medium">{edu.institution}</p>
                          <span className="text-[10px] font-mono text-slate-500 block mb-1">{edu.year.replace('—', '–')}</span>
                          {edu.gpa && <span className="text-[11px] text-[var(--color-teal)] font-bold">CGPA: {edu.gpa}</span>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Core Skills grouped beautifully like screenshot */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 border-b border-slate-200 pb-1 font-mono">
                      SKILLS
                    </h3>
                    <div className="flex flex-col gap-4 text-[11px] text-slate-700">
                      <div>
                        <span className="font-mono text-[9px] font-bold text-slate-900 uppercase block mb-1 tracking-wider">UI/UX DESIGN</span>
                        <p className="text-slate-600 leading-normal font-sans">
                          USER RESEARCH | WIREFRAMING | PROTOTYPING | USER FLOW DESIGN | RESPONSIVE DESIGN | DESIGN THINKING
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[9px] font-bold text-slate-900 uppercase block mb-1 tracking-wider">SOFT SKILLS</span>
                        <p className="text-slate-600 leading-normal font-sans">
                          COMMUNICATION | PROBLEM SOLVING | TEAM COLLABORATION | CREATIVITY | TIME MANAGEMENT | ATTENTION TO DETAIL
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[9px] font-bold text-slate-900 uppercase block mb-1 tracking-wider">TOOLS</span>
                        <p className="text-slate-600 leading-normal font-sans">
                          FIGMA | CANVA
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[9px] font-bold text-slate-900 uppercase block mb-1 tracking-wider">Front-End-Developer</span>
                        <p className="text-slate-600 leading-normal font-sans">
                          HTML5 | CSS3 | Javascript
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[9px] font-bold text-slate-900 uppercase block mb-1 tracking-wider">PROGRAMMING LANGUAGES</span>
                        <p className="text-slate-600 leading-normal font-sans">
                          KOTLIN | PYTHON
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[9px] font-bold text-slate-900 uppercase block mb-1 tracking-wider">DEVELOPMENT TOOLS</span>
                        <p className="text-slate-600 leading-normal font-sans">
                          ANDROID STUDIO | FIREBASE | GOOGLE AI STUDIO
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Key Achievements */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 border-b border-slate-200 pb-1 font-mono">
                      CERTIFICATIONS
                    </h3>
                    <ul className="text-[11px] text-slate-600 flex flex-col gap-2.5">
                      {ACHIEVEMENTS.map((ach) => (
                        <li key={ach.title} className="list-disc list-inside leading-snug">
                          <span className="font-semibold text-slate-800">{ach.title}</span>
                          {ach.source.includes('·') ? (
                            <div className="pl-4 text-[10px] text-slate-500 font-mono">
                              {ach.source.split('·')[1].trim()}
                            </div>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-12 pt-4 border-t border-slate-200 text-center text-[10px] text-slate-400 font-mono">
                DIVYA S // CV PROFILE // GENERATED IN 2026
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

