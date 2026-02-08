'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
import { ChevronDown, ExternalLink, BookOpen, Video, FileText, Award, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function Home() {
  const [selectedStage, setSelectedStage] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('');
  const [goals, setGoals] = useState([]);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);

  const stages = ['10th', '12th', 'Graduation', 'Post-graduation'];

  useEffect(() => {
    if (selectedStage) {
      fetchGoals();
    } else {
      setGoals([]);
      setSelectedGoal('');
    }
  }, [selectedStage]);

  useEffect(() => {
    if (selectedStage && selectedGoal) {
      fetchResources();
    } else {
      setResources([]);
    }
  }, [selectedStage, selectedGoal]);

  const fetchGoals = async () => {
    try {
      const response = await axios.get(`/api/goals?stage=${selectedStage}`);
      setGoals(response.data.goals);
      setSelectedGoal('');
    } catch (error) {
      console.error('Error fetching goals:', error);
      toast.error('Failed to load goals');
    }
  };

  const fetchResources = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/resources?stage=${selectedStage}&goal=${selectedGoal}`);
      setResources(response.data);
      if (response.data.length === 0) {
        toast.info('No resources found for this selection');
      }
    } catch (error) {
      console.error('Error fetching resources:', error);
      toast.error('Failed to load resources');
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type) => {
    if (type.includes('Video')) return <Video className="w-4 h-4" />;
    if (type.includes('PDF')) return <FileText className="w-4 h-4" />;
    return <BookOpen className="w-4 h-4" />;
  };

  return (
    <div className="grain-texture">
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="hero-title">
                Discover Free Learning Resources for Your Goals
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Access high-quality study materials, courses, and practice resources from trusted sources like NCERT, NPTEL, and top educators - completely free.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg relative aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1601305808762-0f5e2676c24d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjBzY2hvb2wlMjBnaXJsJTIwdW5pZm9ybSUyMHBvcnRyYWl0fGVufDB8fHx8MTc3MDQ3NDMxNnww&ixlib=rb-4.1.0&q=85"
                alt="Indian student"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-border rounded-lg p-6 md:p-8 shadow-sm">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold text-gray-900 mb-6" data-testid="discovery-panel-title">
              Find Resources for Your Stage
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-base font-medium text-gray-700 mb-2">
                  Your Current Stage
                </label>
                <div className="relative">
                  <select
                    data-testid="stage-select"
                    value={selectedStage}
                    onChange={(e) => setSelectedStage(e.target.value)}
                    className="w-full h-12 px-4 pr-10 rounded-md border border-input bg-background text-base appearance-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
                  >
                    <option value="">Select your stage</option>
                    {stages.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-base font-medium text-gray-700 mb-2">
                  Your Goal
                </label>
                <div className="relative">
                  <select
                    data-testid="goal-select"
                    value={selectedGoal}
                    onChange={(e) => setSelectedGoal(e.target.value)}
                    disabled={!selectedStage || goals.length === 0}
                    className="w-full h-12 px-4 pr-10 rounded-md border border-input bg-background text-base appearance-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">Select your goal</option>
                    {goals.map((goal) => (
                      <option key={goal} value={goal}>
                        {goal}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
                </div>
              </div>
            </div>

            {loading && (
              <div className="text-center py-8" data-testid="loading-state">
                <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-gray-600">Loading resources...</p>
              </div>
            )}

            {!loading && resources.length > 0 && (
              <div data-testid="resources-list">
                <h3 className="font-heading text-xl font-semibold text-gray-900 mb-4">
                  Recommended Resources ({resources.length})
                </h3>
                <div className="grid gap-4">
                  {resources.map((resource) => (
                    <div
                      key={resource.id}
                      data-testid={`resource-card-${resource.id}`}
                      className="bg-white border border-border rounded-lg p-6 hover:shadow-md hover:border-primary/50 transition-all"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {getTypeIcon(resource.type)}
                            <h4 className="font-heading text-lg font-semibold text-gray-900">
                              {resource.title}
                            </h4>
                          </div>
                          <p className="text-base text-gray-600 mb-3 leading-relaxed">
                            {resource.description}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-3">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                              {resource.type}
                            </span>
                            {resource.subject && (
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-secondary/10 text-secondary">
                                {resource.subject}
                              </span>
                            )}
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                              {resource.language}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Source: <span className="font-medium text-primary">{resource.source}</span>
                          </p>
                        </div>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid={`resource-link-${resource.id}`}
                          className="flex-shrink-0 inline-flex items-center gap-2 bg-primary text-white hover:bg-primary/90 h-10 px-4 rounded-md font-medium transition-colors"
                        >
                          Visit
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!loading && selectedStage && selectedGoal && resources.length === 0 && (
              <div className="text-center py-8 text-gray-600" data-testid="no-resources-message">
                <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p>No resources found for this selection. Try different options.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 bg-primary/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
              Why Choose Tiuni?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We believe every student deserves access to quality education, regardless of their background.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-border rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">
                100% Free Resources
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                All materials are from trusted, official sources - no hidden costs or paywalls.
              </p>
            </div>
            <div className="bg-white border border-border rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">
                Trusted Sources
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Content from NCERT, NPTEL, government portals, and verified educators only.
              </p>
            </div>
            <div className="bg-white border border-border rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">
                Expert Guidance
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Get answers to your questions from experienced mentors and educators.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
