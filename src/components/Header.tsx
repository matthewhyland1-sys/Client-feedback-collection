import React from 'react';
import { Button } from './ui/button';
import { Check } from 'lucide-react';

// Import the SVG paths from the Figma imports
import svgPaths from '../imports/svg-sgv93e585u';

// TypeScript interfaces for better type safety
interface ContentField {
  id: number;
  label: string;
  originalText: string;
  characterLimit: number;
  userText: string;
  status: 'pending' | 'approved' | 'flagged';
}

interface Section {
  id: number;
  title: string;
  description: string;
  designImage: string;
  figmaUrl: string;
  contentFields: ContentField[];
}

interface HeaderProps {
  sections: Section[];
  currentSection: number;
  completedSections: number;
  totalSections: number;
  onSectionClick: (index: number) => void;
}

export function Header({ 
  sections, 
  currentSection, 
  completedSections, 
  totalSections, 
  onSectionClick 
}: HeaderProps) {
  return (
    <header 
      className="bg-white border-b border-gray-200" 
      role="banner"
      aria-label="Client feedback collection header"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-28 py-8 lg:py-10">
        {/* Top row with logo and submit button */}
        <div className="flex items-center justify-between mb-6 lg:mb-8">
          <div className="h-5 w-28 sm:h-6 sm:w-[140px]" role="img" aria-label="Company logo">
            <svg 
              className="block size-full" 
              fill="none" 
              preserveAspectRatio="none" 
              viewBox="0 0 141 24"
              aria-hidden="true"
            >
              <g>
                <path d={svgPaths.pd8c8b70} fill="currentColor" />
                <path d={svgPaths.pda165f0} fill="currentColor" />
                <path d={svgPaths.p26dd4a00} fill="currentColor" />
                <path d={svgPaths.p4d89700} fill="currentColor" />
                <path d={svgPaths.pf530a80} fill="currentColor" />
                <path d={svgPaths.p306f7100} fill="currentColor" />
                <path d={svgPaths.p1ab5f800} fill="currentColor" />
                <path d={svgPaths.p174948b1} fill="currentColor" />
                <path d={svgPaths.p213d4cf0} fill="currentColor" />
                <path d={svgPaths.p2ed38e80} fill="currentColor" />
                <path d={svgPaths.p3d2df80} fill="currentColor" />
                <path d={svgPaths.pa628980} fill="currentColor" />
              </g>
            </svg>
          </div>
          <Button 
            className="bg-[#4754fa] hover:bg-[#3642e8] text-white px-4 py-2 sm:px-6 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
            onClick={() => onSectionClick(totalSections)}
            aria-label="Submit feedback and go to review page"
          >
            Submit
          </Button>
        </div>

        {/* Project title and description */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-xl sm:text-2xl lg:text-[26px] font-medium tracking-tight leading-tight mb-4 lg:mb-6">
            County Contractors Website - Copy feedback
          </h1>
          <p className="text-sm sm:text-base text-gray-600 max-w-full sm:max-w-[640px] leading-relaxed">
            Please review each section and provide your feedback. You can accept the current copy, rewrite it or flag it for internal review.
          </p>
        </div>

        {/* Section navigation */}
        <nav className="flex flex-col gap-3" role="navigation" aria-label="Section navigation">
          <div className="flex items-center gap-1.5 flex-wrap">
            {sections.map((section, index) => {
              const isCompleted = section.contentFields.every((field) => field.status === "approved");
              const isCurrent = currentSection === index;
              
              return (
                <button
                  key={section.id}
                  onClick={() => onSectionClick(index)}
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm sm:text-base font-medium transition-all duration-200 
                    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4754fa]
                    ${isCurrent 
                      ? 'bg-white border-2 border-black text-black shadow-sm' 
                      : isCompleted 
                        ? 'bg-[#27d671] text-white hover:bg-[#20c264]' 
                        : 'bg-[#faf8f6] text-[#afafaf] hover:bg-gray-200'
                    }
                  `}
                  aria-label={`Go to section ${index + 1}${isCompleted ? ' (completed)' : ''}${isCurrent ? ' (current)' : ''}`}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    index + 1
                  )}
                </button>
              );
            })}
            
            {/* Review & Submit button */}
            <button
              onClick={() => onSectionClick(totalSections)}
              className={`
                px-3 py-1 rounded-full text-sm sm:text-base font-medium transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4754fa]
                ${currentSection === totalSections 
                  ? 'bg-white border-2 border-black text-black shadow-sm' 
                  : 'bg-[#faf8f6] text-[#afafaf] hover:bg-gray-200'
                }
              `}
              aria-label="Go to review and submit page"
              aria-current={currentSection === totalSections ? 'step' : undefined}
            >
              Review & submit
            </button>
          </div>

          {/* Progress indicator */}
          <div className="flex items-center gap-1 text-xs text-gray-500" role="status" aria-live="polite">
            <span>{completedSections}</span>
            <span>of {totalSections} sections completed</span>
          </div>
        </nav>
      </div>
    </header>
  );
}