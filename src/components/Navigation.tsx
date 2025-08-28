import React from 'react';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationProps {
  currentSection: number;
  totalSections: number;
  onPrevious: () => void;
  onNext: () => void;
  isReviewPage: boolean;
}

export function Navigation({ 
  currentSection, 
  totalSections, 
  onPrevious, 
  onNext,
  isReviewPage 
}: NavigationProps) {
  const isPreviousDisabled = currentSection === 0;
  const isNextDisabled = isReviewPage;

  return (
    <nav 
      className="bg-white border-t border-gray-200" 
      role="navigation" 
      aria-label="Section navigation"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-28 py-8 lg:py-10">
        <div className="flex items-center justify-between">
          {/* Previous Button */}
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={isPreviousDisabled}
            className={`
              w-24 sm:w-[118px] h-[38px] flex items-center gap-2 transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2
              ${isPreviousDisabled 
                ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
                : 'border-gray-300 text-black hover:bg-gray-50 hover:border-gray-400'
              }
            `}
            aria-label="Go to previous section"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Previous</span>
          </Button>

          {/* Section Indicator */}
          <div 
            className="flex items-center gap-1 text-xs text-gray-500"
            role="status"
            aria-live="polite"
          >
            <span>Section</span>
            <span className="font-medium">
              {isReviewPage ? 'Review' : currentSection + 1}
            </span>
            {!isReviewPage && (
              <>
                <span>of</span>
                <span className="font-medium">{totalSections}</span>
              </>
            )}
          </div>

          {/* Next Button */}
          <Button
            variant="outline"
            onClick={onNext}
            disabled={isNextDisabled}
            className={`
              w-24 sm:w-[118px] h-[38px] flex items-center gap-2 transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2
              ${isNextDisabled 
                ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
                : 'border-gray-300 text-black hover:bg-gray-50 hover:border-gray-400'
              }
            `}
            aria-label="Go to next section"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}