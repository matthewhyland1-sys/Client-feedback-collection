import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Plus, Upload, Trash2, ArrowLeft, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import svgPaths from '../imports/svg-sgv93e585u';

// TypeScript interfaces for better type safety
interface ContentField {
  id: string;
  label: string;
  originalText: string;
  characterLimit: number;
}

interface Section {
  id: string;
  title: string;
  description: string;
  designImage?: string;
  figmaUrl: string;
  contentFields: ContentField[];
}

interface FormSetup {
  projectName: string;
  introduction: string;
  sections: Section[];
}

interface FeedbackFormSetupProps {
  initialSetup?: FormSetup;
  onSave?: (formSetup: FormSetup) => void;
  onPublish?: (formSetup: FormSetup) => void;
}

export function FeedbackFormSetup({ 
  initialSetup, 
  onSave, 
  onPublish 
}: FeedbackFormSetupProps) {
  // Default empty setup
  const defaultSetup: FormSetup = {
    projectName: '',
    introduction: '',
    sections: [
      {
        id: '1',
        title: '',
        description: '',
        designImage: undefined,
        figmaUrl: '',
        contentFields: [
          {
            id: '1',
            label: 'Current copy',
            originalText: '',
            characterLimit: 100
          }
        ]
      }
    ]
  };

  const [setup, setSetup] = useState<FormSetup>(initialSetup || defaultSetup);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: File }>({});

  // Reset to initial setup when initialSetup changes
  useEffect(() => {
    if (initialSetup) {
      setSetup(initialSetup);
    } else {
      setSetup(defaultSetup);
    }
    setCurrentSectionIndex(0);
    setUploadedFiles({});
  }, [initialSetup]);

  const currentSection = setup.sections[currentSectionIndex];

  const updateProjectName = (value: string) => {
    setSetup(prev => ({ ...prev, projectName: value }));
  };

  const updateIntroduction = (value: string) => {
    setSetup(prev => ({ ...prev, introduction: value }));
  };

  const updateSectionField = (field: keyof Section, value: string) => {
    setSetup(prev => ({
      ...prev,
      sections: prev.sections.map((section, index) => 
        index === currentSectionIndex 
          ? { ...section, [field]: value }
          : section
      )
    }));
  };

  const updateContentField = (fieldId: string, field: keyof ContentField, value: string | number) => {
    setSetup(prev => ({
      ...prev,
      sections: prev.sections.map((section, index) => 
        index === currentSectionIndex 
          ? {
              ...section,
              contentFields: section.contentFields.map(contentField =>
                contentField.id === fieldId 
                  ? { ...contentField, [field]: value }
                  : contentField
              )
            }
          : section
      )
    }));
  };

  const addContentField = () => {
    const newField: ContentField = {
      id: Date.now().toString(),
      label: 'Current copy',
      originalText: '',
      characterLimit: 100
    };

    setSetup(prev => ({
      ...prev,
      sections: prev.sections.map((section, index) => 
        index === currentSectionIndex 
          ? { ...section, contentFields: [...section.contentFields, newField] }
          : section
      )
    }));
  };

  const removeContentField = (fieldId: string) => {
    setSetup(prev => ({
      ...prev,
      sections: prev.sections.map((section, index) => 
        index === currentSectionIndex 
          ? { 
              ...section, 
              contentFields: section.contentFields.filter(field => field.id !== fieldId) 
            }
          : section
      )
    }));
  };

  const addSection = () => {
    const newSection: Section = {
      id: Date.now().toString(),
      title: '',
      description: '',
      designImage: undefined,
      figmaUrl: '',
      contentFields: [
        {
          id: Date.now().toString(),
          label: 'Current copy',
          originalText: '',
          characterLimit: 100
        }
      ]
    };

    setSetup(prev => ({
      ...prev,
      sections: [...prev.sections, newSection]
    }));
    
    setCurrentSectionIndex(setup.sections.length);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFiles(prev => ({ ...prev, [currentSection.id]: file }));
      
      // Create object URL for preview
      const imageUrl = URL.createObjectURL(file);
      updateSectionField('designImage', imageUrl);
    }
  };

  const goToPrevious = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(prev => prev - 1);
    }
  };

  const goToNext = () => {
    if (currentSectionIndex < setup.sections.length - 1) {
      setCurrentSectionIndex(prev => prev + 1);
    }
  };

  const handleSave = () => {
    console.log('Saving setup:', setup);
    if (onSave) {
      onSave(setup);
    }
  };

  const handlePublish = () => {
    console.log('Publishing setup:', setup);
    if (onPublish) {
      onPublish(setup);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-200" role="banner">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-28 py-8 lg:py-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 lg:mb-8">
            {/* Logo */}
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
            
            {/* Save/Publish buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                variant="outline" 
                onClick={handleSave}
                className="px-4 py-2 sm:px-6 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
              >
                Save
              </Button>
              <Button 
                onClick={handlePublish}
                className="bg-[#4754fa] hover:bg-[#3642e8] text-white px-4 py-2 sm:px-6 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
              >
                Publish
              </Button>
            </div>
          </div>

          {/* Project fields */}
          <div className="space-y-6 mb-6 lg:mb-8">
            <div className="w-full max-w-[640px]">
              <div className="text-sm font-medium text-black mb-2">
                Project name
              </div>
              <Input
                value={setup.projectName}
                onChange={(e) => updateProjectName(e.target.value)}
                placeholder="Type here"
                className="bg-white border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#4754fa] focus:border-transparent"
                aria-label="Project name"
              />
            </div>

            <div className="w-full max-w-[640px]">
              <div className="text-sm font-medium text-black mb-2">
                Introduction / Description
              </div>
              <Textarea
                value={setup.introduction}
                onChange={(e) => updateIntroduction(e.target.value)}
                placeholder="Type here"
                className="bg-white border border-gray-300 rounded-lg p-3 h-[135px] resize-none focus:ring-2 focus:ring-[#4754fa] focus:border-transparent"
                aria-label="Project introduction or description"
              />
            </div>
          </div>

          {/* Section Navigation */}
          <nav className="flex items-center gap-1.5 flex-wrap" role="navigation" aria-label="Section navigation">
            {setup.sections.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSectionIndex(index)}
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm sm:text-base font-medium transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2
                  ${currentSectionIndex === index 
                    ? 'bg-white border-2 border-black text-black shadow-sm' 
                    : 'bg-[#faf8f6] text-[#afafaf] hover:bg-gray-200'
                  }
                `}
                aria-label={`Go to section ${index + 1}${currentSectionIndex === index ? ' (current)' : ''}`}
                aria-current={currentSectionIndex === index ? 'step' : undefined}
              >
                {index + 1}
              </button>
            ))}
            
            <button
              onClick={addSection}
              className="w-8 h-8 rounded-full bg-[#4754fa] flex items-center justify-center hover:bg-[#3642e8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
              aria-label="Add new section"
            >
              <Plus className="w-5 h-5 text-white" />
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-28 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Panel - Section Information */}
          <aside className="bg-neutral-50 rounded-xl p-4 sm:p-6">
            <div className="mb-6 lg:mb-8">
              <div className="text-sm text-gray-600 mb-2 font-mono">
                Section {currentSectionIndex + 1}
              </div>
              
              {/* Section name field */}
              <div className="mb-4">
                <div className="text-sm font-medium text-black mb-2">
                  Section name
                </div>
                <Input
                  value={currentSection.title}
                  onChange={(e) => updateSectionField('title', e.target.value)}
                  placeholder="Type here"
                  className="bg-white border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#4754fa] focus:border-transparent"
                  aria-label="Section name"
                />
              </div>
              
              {/* Description field */}
              <div>
                <div className="text-sm font-medium text-black mb-2">
                  Description
                </div>
                <Textarea
                  value={currentSection.description}
                  onChange={(e) => updateSectionField('description', e.target.value)}
                  placeholder="Type here"
                  className="bg-white border border-gray-300 rounded-lg p-3 h-[135px] resize-none focus:ring-2 focus:ring-[#4754fa] focus:border-transparent"
                  aria-label="Section description"
                />
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-600 mb-3 font-mono">
                Design reference
              </div>
              
              {/* Image Upload */}
              <div className="mb-6">
                <div className="h-[264px] bg-white border border-gray-300 rounded-lg flex flex-col items-center justify-center relative overflow-hidden group">
                  {currentSection.designImage ? (
                    <ImageWithFallback
                      src={currentSection.designImage}
                      alt={`Design reference for ${currentSection.title || 'section'}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-6">
                      <div className="text-sm font-medium text-black">
                        Upload an image
                      </div>
                      <Button className="bg-[#4754fa] hover:bg-[#3642e8] text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2">
                        <Upload className="w-5 h-5 mr-2" />
                        Upload
                      </Button>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    aria-label="Upload design reference image"
                  />
                </div>
              </div>

              {/* Add Link */}
              <div>
                <div className="text-sm font-medium text-black mb-2">
                  Add link
                </div>
                <Input
                  value={currentSection.figmaUrl}
                  onChange={(e) => updateSectionField('figmaUrl', e.target.value)}
                  placeholder="Type here"
                  className="bg-white border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#4754fa] focus:border-transparent"
                  aria-label="Figma or design link"
                />
              </div>
            </div>
          </aside>

          {/* Right Panel - Content Review */}
          <section className="py-4">
            <div className="text-sm text-gray-600 mb-6 font-mono">
              Content review
            </div>

            <div className="space-y-6">
              {currentSection.contentFields.map((field, index) => (
                <div key={field.id}>
                  <div className="mb-6">
                    {/* Field Header */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm font-medium text-black">
                        {index + 1}. Current copy
                      </div>
                      {currentSection.contentFields.length > 1 && (
                        <button 
                          onClick={() => removeContentField(field.id)}
                          className="p-1 hover:bg-red-50 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                          aria-label={`Remove content field ${index + 1}`}
                        >
                          <Trash2 className="w-5 h-5 text-red-600" />
                        </button>
                      )}
                    </div>

                    {/* Content Field */}
                    <Textarea
                      value={field.originalText}
                      onChange={(e) => updateContentField(field.id, 'originalText', e.target.value)}
                      placeholder="Type here"
                      className="bg-white border border-gray-300 rounded-lg p-3 h-[135px] resize-none mb-6 focus:ring-2 focus:ring-[#4754fa] focus:border-transparent"
                      aria-label={`Content field ${index + 1}`}
                    />

                    {/* Character Limit */}
                    <div>
                      <div className="text-sm font-medium text-black mb-2">
                        Character limit
                      </div>
                      <Input
                        type="number"
                        value={field.characterLimit}
                        onChange={(e) => updateContentField(field.id, 'characterLimit', parseInt(e.target.value) || 0)}
                        placeholder="Type here"
                        className="bg-white border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#4754fa] focus:border-transparent"
                        aria-label={`Character limit for content field ${index + 1}`}
                        min="1"
                      />
                    </div>
                  </div>

                  {index < currentSection.contentFields.length - 1 && (
                    <div className="border-t border-gray-200 my-6" />
                  )}
                </div>
              ))}
            </div>

            {/* Add Content Request Button */}
            <div className="border-t border-gray-200 mt-6 pt-6">
              <Button
                onClick={addContentField}
                variant="outline"
                className="w-full bg-white border border-gray-300 text-black hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add content request
              </Button>
            </div>
          </section>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="border-t border-gray-200" role="navigation" aria-label="Section navigation">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-28 py-8 lg:py-10">
          <div className="flex items-center justify-between">
            {/* Previous Button */}
            <Button
              variant="outline"
              onClick={goToPrevious}
              disabled={currentSectionIndex === 0}
              className={`
                w-24 sm:w-[118px] h-[38px] flex items-center gap-2 transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2
                ${currentSectionIndex === 0 
                  ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
                  : 'border-gray-300 text-black hover:bg-gray-50'
                }
              `}
              aria-label="Go to previous section"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Previous</span>
            </Button>

            {/* Section Indicator */}
            <div 
              className="flex items-center gap-1 text-xs text-gray-500"
              role="status"
              aria-live="polite"
            >
              <span>Section</span>
              <span className="font-medium">{currentSectionIndex + 1}</span>
              <span>of</span>
              <span className="font-medium">{setup.sections.length}</span>
            </div>

            {/* Next Button */}
            <Button
              variant="outline"
              onClick={goToNext}
              disabled={currentSectionIndex >= setup.sections.length - 1}
              className={`
                w-24 sm:w-[118px] h-[38px] flex items-center gap-2 transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2
                ${currentSectionIndex >= setup.sections.length - 1 
                  ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
                  : 'border-gray-300 text-black hover:bg-gray-50'
                }
              `}
              aria-label="Go to next section"
            >
              <span className="hidden sm:inline">Next</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>
    </div>
  );
}