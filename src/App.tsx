import React, { useState } from 'react';
import { Button } from './components/ui/button';
import { Header } from './components/Header';
import { SectionReview } from './components/SectionReview';
import { FinalReview } from './components/FinalReview';
import { Navigation } from './components/Navigation';
import { FeedbackFormSetup } from './components/FeedbackFormSetup';
import { ProjectsManagement } from './components/ProjectsManagement';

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

interface Project {
  id: number;
  name: string;
  description: string;
  status: 'draft' | 'active' | 'completed';
  lastViewed: string;
  dateCreated: string;
  sectionsCount: number;
  approvals: number;
  flags: number;
  formSetup: any;
}

interface FormSetup {
  projectName: string;
  introduction: string;
  sections: any[];
}

type AppView = 'management' | 'setup' | 'feedback' | 'submitted';

// Mock data structure for sections with proper typing
const mockSections: Section[] = [
  {
    id: 1,
    title: "Homepage, section 3",
    description: 'This section outlines "what we\'re known for"',
    designImage: "https://images.unsplash.com/photo-1610989001873-03968eed0f08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc1NjA2NDYyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    figmaUrl: "https://figma.com/example",
    contentFields: [
      {
        id: 1,
        label: "Original copy",
        originalText: "Unmatched Expertise",
        characterLimit: 50,
        userText: "",
        status: "pending" // pending, approved, flagged
      },
      {
        id: 2,
        label: "Original copy", 
        originalText: "Years of experience in the industry with a track record of excellence across diverse sectors.",
        characterLimit: 240,
        userText: "",
        status: "pending"
      }
    ]
  },
  {
    id: 2,
    title: "Homepage, section 4",
    description: "Services overview section",
    designImage: "https://images.unsplash.com/photo-1697490251905-d7abdf8436ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc1NjE1MDM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    figmaUrl: "https://figma.com/example2",
    contentFields: [
      {
        id: 3,
        label: "Headline",
        originalText: "Our Services",
        characterLimit: 30,
        userText: "",
        status: "pending"
      },
      {
        id: 4,
        label: "Description",
        originalText: "We provide comprehensive solutions tailored to your business needs.",
        characterLimit: 180,
        userText: "",
        status: "pending"
      }
    ]
  },
  {
    id: 3,
    title: "About Us Page",
    description: "Company story and values section",
    designImage: "https://images.unsplash.com/photo-1610989001873-03968eed0f08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc1NjA2NDYyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    figmaUrl: "https://figma.com/example3",
    contentFields: [
      {
        id: 5,
        label: "Company headline",
        originalText: "Building Excellence Since 1995",
        characterLimit: 60,
        userText: "",
        status: "pending"
      },
      {
        id: 6,
        label: "Mission statement",
        originalText: "We are committed to delivering exceptional construction services that exceed expectations and build lasting relationships with our clients.",
        characterLimit: 300,
        userText: "",
        status: "pending"
      }
    ]
  },
  {
    id: 4,
    title: "Services Page",
    description: "Detailed services breakdown",
    designImage: "https://images.unsplash.com/photo-1697490251905-d7abdf8436ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc1NjE1MDM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    figmaUrl: "https://figma.com/example4",
    contentFields: [
      {
        id: 7,
        label: "Service 1 title",
        originalText: "Residential Construction",
        characterLimit: 40,
        userText: "",
        status: "pending"
      },
      {
        id: 8,
        label: "Service 1 description",
        originalText: "Custom homes and residential projects built to the highest standards with attention to detail.",
        characterLimit: 200,
        userText: "",
        status: "pending"
      }
    ]
  },
  {
    id: 5,
    title: "Contact Page",
    description: "Contact information and CTA section",
    designImage: "https://images.unsplash.com/photo-1610989001873-03968eed0f08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc1NjA2NDYyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    figmaUrl: "https://figma.com/example5",
    contentFields: [
      {
        id: 9,
        label: "CTA headline",
        originalText: "Ready to Start Your Project?",
        characterLimit: 50,
        userText: "",
        status: "pending"
      },
      {
        id: 10,
        label: "CTA description",
        originalText: "Get in touch with our team today to discuss your construction needs and receive a free consultation.",
        characterLimit: 250,
        userText: "",
        status: "pending"
      }
    ]
  },
  {
    id: 6,
    title: "Footer Section",
    description: "Footer links and company information",
    designImage: "https://images.unsplash.com/photo-1697490251905-d7abdf8436ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWduJTIwZGVzaWdufGVufDF8fHx8MTc1NjE1MDM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    figmaUrl: "https://figma.com/example6",
    contentFields: [
      {
        id: 11,
        label: "Company tagline",
        originalText: "Your Trusted Construction Partner",
        characterLimit: 40,
        userText: "",
        status: "pending"
      }
    ]
  },
  {
    id: 7,
    title: "Testimonials Section",
    description: "Client testimonials and reviews",
    designImage: "https://images.unsplash.com/photo-1610989001873-03968eed0f08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc1NjA2NDYyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    figmaUrl: "https://figma.com/example7",
    contentFields: [
      {
        id: 12,
        label: "Section title",
        originalText: "What Our Clients Say",
        characterLimit: 30,
        userText: "",
        status: "pending"
      },
      {
        id: 13,
        label: "Featured testimonial",
        originalText: "County Contractors transformed our vision into reality with professionalism and exceptional quality.",
        characterLimit: 200,
        userText: "",
        status: "pending"
      }
    ]
  },
  {
    id: 8,
    title: "Portfolio Section",
    description: "Showcase of completed projects",
    designImage: "https://images.unsplash.com/photo-1697490251905-d7abdf8436ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc1NjE1MDM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    figmaUrl: "https://figma.com/example8",
    contentFields: [
      {
        id: 14,
        label: "Portfolio headline",
        originalText: "Our Recent Work",
        characterLimit: 25,
        userText: "",
        status: "pending"
      },
      {
        id: 15,
        label: "Portfolio description",
        originalText: "Explore our portfolio of successful construction projects across residential and commercial sectors.",
        characterLimit: 180,
        userText: "",
        status: "pending"
      }
    ]
  }
];

// Empty section template for new forms with proper typing
const createEmptySection = (id: string): any => ({
  id,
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
});

// Empty form setup template with proper typing
const createEmptyFormSetup = (): FormSetup => ({
  projectName: '',
  introduction: '',
  sections: [createEmptySection('1')]
});



export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('management');
  const [currentSection, setCurrentSection] = useState(0);
  const [sections, setSections] = useState(mockSections);
  const [additionalFeedback, setAdditionalFeedback] = useState("");
  const [currentProjectId, setCurrentProjectId] = useState<number | null>(null);
  const [currentFormSetup, setCurrentFormSetup] = useState(createEmptyFormSetup());
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      name: "County Contractors Website",
      description: "Full website redesign and content review for construction company",
      status: "active",
      lastViewed: "2024-01-15",
      dateCreated: "2024-01-10",
      sectionsCount: 8,
      approvals: 6,
      flags: 1,
      formSetup: null
    },
    {
      id: 2,
      name: "Tech Startup Landing Page",
      description: "Landing page optimization and A/B testing setup",
      status: "draft",
      lastViewed: "2024-01-14",
      dateCreated: "2024-01-12",
      sectionsCount: 4,
      approvals: 2,
      flags: 0,
      formSetup: null
    },
    {
      id: 3,
      name: "E-commerce Platform",
      description: "Product page redesign and checkout flow improvements",
      status: "completed",
      lastViewed: "2024-01-10",
      dateCreated: "2024-01-05",
      sectionsCount: 12,
      approvals: 12,
      flags: 0,
      formSetup: null
    }
  ]);

  const totalSections = sections.length;
  const isReviewPage = currentSection === totalSections;

  // Calculate completed sections
  const completedSections = sections.filter(section => 
    section.contentFields.every(field => field.status === "approved")
  ).length;

  const updateFieldStatus = (sectionId: number, fieldId: number, status: string, userText?: string) => {
    setSections(prev => prev.map(section => 
      section.id === sectionId 
        ? {
            ...section,
            contentFields: section.contentFields.map(field =>
              field.id === fieldId 
                ? { ...field, status, userText: userText || field.userText }
                : field
            )
          }
        : section
    ));
  };

  const updateFieldText = (sectionId: number, fieldId: number, text: string) => {
    setSections(prev => prev.map(section => 
      section.id === sectionId 
        ? {
            ...section,
            contentFields: section.contentFields.map(field =>
              field.id === fieldId 
                ? { ...field, userText: text }
                : field
            )
          }
        : section
    ));
  };

  const approveSection = (sectionId: number) => {
    setSections(prev => prev.map(section => 
      section.id === sectionId 
        ? {
            ...section,
            contentFields: section.contentFields.map(field => ({
              ...field,
              status: "approved"
            }))
          }
        : section
    ));
    
    // Auto-navigate to next section
    if (currentSection < totalSections) {
      setCurrentSection(prev => prev + 1);
    }
  };

  const goToSection = (index: number) => {
    setCurrentSection(index);
  };

  const goToPrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(prev => prev - 1);
    }
  };

  const goToNext = () => {
    if (currentSection <= totalSections) {
      setCurrentSection(prev => prev + 1);
    }
  };

  const handleSubmit = () => {
    setCurrentView('submitted');
    // Here you would typically send the data to your backend
    console.log('Submitted feedback:', { sections, additionalFeedback });
  };

  const handleCreateNew = () => {
    setCurrentView('setup');
    setCurrentSection(0);
    setCurrentFormSetup(createEmptyFormSetup());
    setSections(mockSections);
    setAdditionalFeedback("");
  };

  const handleOpenProject = (projectId: number) => {
    setCurrentProjectId(projectId);
    setCurrentView('feedback');
    setCurrentSection(0);
    // In a real app, you would load the project data here
    setSections(mockSections);
    setAdditionalFeedback("");
  };

  const handleBackToManagement = () => {
    setCurrentView('management');
    setCurrentProjectId(null);
  };

  const handleSetupComplete = () => {
    setCurrentView('feedback');
  };

  const handleSaveProject = (formSetup: any, status: 'draft' | 'active') => {
    const newProject: Project = {
      id: Date.now(),
      name: formSetup.projectName || 'Untitled Project',
      description: formSetup.introduction || 'No description provided',
      status,
      lastViewed: new Date().toISOString().split('T')[0],
      dateCreated: new Date().toISOString().split('T')[0],
      sectionsCount: formSetup.sections.length,
      approvals: 0,
      flags: 0,
      formSetup
    };

    setProjects(prev => [newProject, ...prev]);
    
    // Navigate back to management
    setCurrentView('management');
    setCurrentFormSetup(createEmptyFormSetup());
  };

  const handleMarkComplete = (projectId: number) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === projectId 
          ? { ...project, status: 'completed' as const }
          : project
      )
    );
  };

  const handleMarkActive = (projectId: number) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === projectId 
          ? { ...project, status: 'active' as const }
          : project
      )
    );
  };

  const handleDeleteProject = (projectId: number) => {
    setProjects(prev => prev.filter(project => project.id !== projectId));
  };

  // Management Dashboard View
  if (currentView === 'management') {
    return (
      <ProjectsManagement 
        projects={projects}
        onCreateNew={handleCreateNew}
        onOpenProject={handleOpenProject}
        onMarkActive={handleMarkActive}
        onMarkComplete={handleMarkComplete}
        onDeleteProject={handleDeleteProject}
      />
    );
  }

  // Setup Form View
  if (currentView === 'setup') {
    return (
      <div className="min-h-screen bg-white">
        <FeedbackFormSetup 
          initialSetup={currentFormSetup}
          onSave={(formSetup) => handleSaveProject(formSetup, 'draft')}
          onPublish={(formSetup) => handleSaveProject(formSetup, 'active')}
        />
        <div className="fixed bottom-4 left-4">
          <Button 
            onClick={handleBackToManagement}
            variant="outline"
            className="text-gray-600 hover:text-gray-800"
          >
            ← Back to Projects
          </Button>
        </div>
        <div className="fixed bottom-4 right-4">
          <Button 
            onClick={handleSetupComplete}
            className="bg-[#4754fa] hover:bg-[#3642e8] text-white"
          >
            Start Review →
          </Button>
        </div>
      </div>
    );
  }

  // Submitted View
  if (currentView === 'submitted') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="text-5xl sm:text-6xl mb-6" role="img" aria-label="Celebration">🎉</div>
          <h2 className="text-xl sm:text-2xl font-medium mb-4">Feedback Submitted!</h2>
          <p className="text-gray-600 mb-6">Thank you for your feedback. We'll review it and get back to you soon.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleBackToManagement}
              variant="outline"
              className="text-gray-600 hover:text-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
            >
              Back to Projects
            </Button>
            <Button 
              onClick={handleCreateNew}
              className="bg-[#4754fa] hover:bg-[#3642e8] text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#4754fa] focus:ring-offset-2"
            >
              Create New Form
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Feedback Form View
  return (
    <div className="min-h-screen bg-white">
      <Header 
        sections={sections}
        currentSection={currentSection}
        completedSections={completedSections}
        totalSections={totalSections}
        onSectionClick={goToSection}
      />
      
      <main>
        {isReviewPage ? (
          <FinalReview
            sections={sections}
            additionalFeedback={additionalFeedback}
            onAdditionalFeedbackChange={setAdditionalFeedback}
            onSubmit={handleSubmit}
          />
        ) : (
          <SectionReview
            section={sections[currentSection]}
            sectionNumber={currentSection + 1}
            totalSections={totalSections}
            onFieldUpdate={updateFieldText}
            onFieldStatusUpdate={updateFieldStatus}
            onApproveSection={approveSection}
          />
        )}
      </main>

      <Navigation
        currentSection={currentSection}
        totalSections={totalSections}
        onPrevious={goToPrevious}
        onNext={goToNext}
        isReviewPage={isReviewPage}
      />
    </div>
  );
}