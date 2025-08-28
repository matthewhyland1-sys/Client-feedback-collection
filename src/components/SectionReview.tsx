import React, { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { Maximize2, ExternalLink, Edit3, Flag, Check, Sparkles, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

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

interface SectionReviewProps {
  section: Section;
  sectionNumber: number;
  totalSections: number;
  onFieldUpdate: (sectionId: number, fieldId: number, text: string) => void;
  onFieldStatusUpdate: (sectionId: number, fieldId: number, status: string, userText?: string) => void;
  onApproveSection: (sectionId: number) => void;
}

export function SectionReview({ 
  section, 
  sectionNumber, 
  totalSections,
  onFieldUpdate, 
  onFieldStatusUpdate,
  onApproveSection 
}: SectionReviewProps) {
  const [editingField, setEditingField] = useState<number | null>(null);
  const [showFlagInput, setShowFlagInput] = useState(false);
  const [flagText, setFlagText] = useState("");
  const [isApproving, setIsApproving] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);

  const handleEditField = (fieldId: number) => {
    setEditingField(fieldId);
  };

  const handleResetToOriginal = (fieldId: number) => {
    onFieldUpdate(section.id, fieldId, "");
    setEditingField(null);
  };

  const handleGenerateWithAI = (fieldId: number) => {
    // Mock AI generation - in real implementation, this would call your AI service
    const mockAIText = "AI-generated content based on tone guidelines...";
    onFieldUpdate(section.id, fieldId, mockAIText);
  };

  const handleAddFlag = () => {
    setShowFlagInput(true);
  };

  const handleRemoveFlag = () => {
    setShowFlagInput(false);
    setFlagText("");
  };

  const handleApproveSection = () => {
    setIsApproving(true);
    
    // Show the approved state for 1 second, then proceed with approval
    setTimeout(() => {
      onApproveSection(section.id);
      setIsApproving(false);
    }, 1000);
  };

  const isAllApproved = section.contentFields.every(field => field.status === "approved");

  return (
    <main className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-28 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Left Panel - Section Information */}
        <aside className="bg-neutral-50 rounded-xl p-4 sm:p-6">
          <div className="mb-6 lg:mb-8">
            <div className="text-sm text-gray-600 mb-2 font-mono">
              Section {sectionNumber}
            </div>
            <h2 className="text-lg sm:text-xl font-medium tracking-tight leading-tight mb-2">
              {section.title}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {section.description}
            </p>
          </div>

          <div>
            <div className="text-sm text-gray-600 mb-3 font-mono">
              Design reference
            </div>
            <div className="aspect-[2/1] bg-gray-200 rounded-lg mb-3 overflow-hidden">
              <ImageWithFallback
                src={section.designImage}
                alt={`Design reference for ${section.title}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowImageModal(true)}
                className="p-2 hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
                aria-label="View full size image"
              >
                <Maximize2 className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => window.open(section.figmaUrl, '_blank')}
                className="p-2 hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
                aria-label="Open design in Figma"
              >
                View <ExternalLink className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </aside>

        {/* Right Panel - Content Review */}
        <section className="py-4">
          <div className="text-sm text-gray-600 mb-6 font-mono">
            Content review
          </div>

          <div className="space-y-6">
            {section.contentFields.map((field, index) => (
              <div key={field.id}>
                <div className="mb-6">
                  {/* Field Header */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-medium text-gray-600">
                      {index + 1}. {field.label}
                    </div>
                    {editingField !== field.id && (
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleEditField(field.id)}
                        className="p-2 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
                        aria-label={`Edit ${field.label}`}
                      >
                        <Edit3 className="w-5 h-5" />
                      </Button>
                    )}
                  </div>

                  {/* Original or User Text Display */}
                  {editingField !== field.id ? (
                    <div className="bg-neutral-50 rounded-lg p-3 mb-2">
                      <p className="text-sm sm:text-base leading-relaxed">
                        {field.userText || field.originalText}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Show original copy when editing */}
                      <div className="bg-neutral-50 rounded-lg p-3">
                        <p className="text-sm sm:text-base leading-relaxed">
                          {field.originalText}
                        </p>
                      </div>

                      {/* Editing Interface */}
                      <div className="space-y-2">
                        <div className="flex items-end justify-between">
                          <div className="text-sm font-medium text-black">
                            {index + 1}. Your copy
                          </div>
                          <div className="text-xs text-gray-500">
                            {field.characterLimit - (field.userText || field.originalText).length} characters remaining
                          </div>
                        </div>
                        
                        <Textarea
                          value={field.userText || field.originalText}
                          onChange={(e) => onFieldUpdate(section.id, field.id, e.target.value)}
                          maxLength={field.characterLimit}
                          className="min-h-[135px] bg-neutral-50 border-2 border-black resize-none focus:ring-2 focus:ring-[#4754fa] focus:border-transparent"
                          placeholder="Enter your copy..."
                          aria-label={`Edit content for ${field.label}`}
                        />

                        {/* Edit Actions */}
                        <div className="flex flex-wrap gap-2">
                          <Button 
                            variant="ghost"
                            onClick={() => handleResetToOriginal(field.id)}
                            className="text-sm hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
                          >
                            Reset to original
                          </Button>
                          <Button 
                            variant="outline"
                            onClick={() => handleGenerateWithAI(field.id)}
                            className="text-sm hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
                          >
                            Generate with AI <Sparkles className="w-5 h-5 ml-2" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {index < section.contentFields.length - 1 && (
                  <div className="border-t border-gray-200 my-6" />
                )}
              </div>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="border-t border-gray-200 mt-6 pt-6">
            <div className="text-sm font-medium text-gray-600 mb-4">
              Choose an action to continue to the next section
            </div>

            {/* Flag Input */}
            {showFlagInput && (
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-black">
                    Flag
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={handleRemoveFlag}
                    className="p-1 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
                    aria-label="Remove flag"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <Input
                  value={flagText}
                  onChange={(e) => setFlagText(e.target.value)}
                  className="bg-neutral-50 border-2 border-black focus:ring-2 focus:ring-[#4754fa] focus:border-transparent"
                  placeholder="Enter your flag..."
                  aria-label="Flag description"
                />
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Button 
                variant="outline"
                onClick={handleAddFlag}
                disabled={showFlagInput}
                className="hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
              >
                <Flag className="w-5 h-5 mr-2" />
                Add flag
              </Button>
              
              {isApproving ? (
                <Button 
                  className="bg-[#27d671] hover:bg-[#27d671] text-white"
                  disabled
                  aria-label="Content approved"
                >
                  <Check className="w-5 h-5 mr-2" />
                  Approved content
                </Button>
              ) : (
                <Button 
                  className="bg-[#4754fa] hover:bg-[#3642e8] text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
                  onClick={handleApproveSection}
                  aria-label="Approve section content"
                >
                  <Check className="w-5 h-5 mr-2" />
                  Approve content
                </Button>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Image Modal */}
      <Dialog open={showImageModal} onOpenChange={setShowImageModal}>
        <DialogContent className="max-w-[90vw] max-h-[90vh] p-0">
          <DialogTitle className="sr-only">Design Reference Image</DialogTitle>
          <DialogDescription className="sr-only">
            Full size view of the design reference image for {section.title}
          </DialogDescription>
          <div className="relative">
            <ImageWithFallback
              src={section.designImage}
              alt={`Design reference for ${section.title} - Full size`}
              className="w-full h-auto max-h-[90vh] object-contain"
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 bg-white/80 hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
              onClick={() => setShowImageModal(false)}
              aria-label="Close image modal"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}