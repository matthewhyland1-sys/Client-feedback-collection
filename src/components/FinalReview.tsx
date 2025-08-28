import React from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Check } from 'lucide-react';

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

interface FinalReviewProps {
  sections: Section[];
  additionalFeedback: string;
  onAdditionalFeedbackChange: (text: string) => void;
  onSubmit: () => void;
}

export function FinalReview({ 
  sections, 
  additionalFeedback, 
  onAdditionalFeedbackChange, 
  onSubmit 
}: FinalReviewProps) {
  const allSectionsApproved = sections.every(section => 
    section.contentFields.every((field) => field.status === "approved")
  );

  return (
    <main className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-28 py-8">
      <div className="max-w-[576px]">
        <div className="text-sm text-gray-600 mb-6 font-mono">
          Additional feedback
        </div>

        {/* Additional Feedback Section */}
        <div className="mb-6">
          <div className="text-sm font-medium text-black mb-2">
            Add flags
          </div>
          <Textarea
            value={additionalFeedback}
            onChange={(e) => onAdditionalFeedbackChange(e.target.value)}
            className="min-h-[135px] bg-neutral-50 border-2 border-black resize-none focus:ring-2 focus:ring-[#4754fa] focus:border-transparent"
            placeholder="Add any additional feedback or flags for the design team..."
            aria-label="Additional feedback for the design team"
          />
        </div>

        <div className="border-t border-gray-200 my-6" />

        {/* Submit Button */}
        <Button 
          className="w-full bg-[#4754fa] hover:bg-[#3642e8] text-white py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
          onClick={onSubmit}
          disabled={!allSectionsApproved}
          aria-label={allSectionsApproved ? "Submit all feedback" : "Complete all sections before submitting"}
        >
          <Check className="w-5 h-5 mr-2" />
          Submit
        </Button>

        {!allSectionsApproved && (
          <p className="text-sm text-red-600 mt-2 text-center" role="alert">
            Please complete all sections before submitting
          </p>
        )}

        <p className="text-sm text-gray-600 mt-4 text-center">
          This will submit your feedback to the design team for review and implementation.
        </p>
      </div>
    </main>
  );
}