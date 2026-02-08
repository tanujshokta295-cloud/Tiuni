'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, BookOpen, Video, FileText, Filter } from 'lucide-react';
import { toast } from 'sonner';

export default function StudyMaterial() {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStage, setSelectedStage] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('');

  const stages = ['10th', '12th', 'Graduation', 'Post-graduation'];

  useEffect(() => {
    fetchAllResources();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [resources, selectedStage, selectedGoal]);

  const fetchAllResources = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/resources');
      setResources(response.data);
    } catch (error) {
      console.error('Error fetching resources:', error);
      toast.error('Failed to load study materials');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...resources];
    
    if (selectedStage) {
      filtered = filtered.filter((r) => r.stage === selectedStage);
    }
    
    if (selectedGoal) {
      filtered = filtered.filter((r) => r.goal === selectedGoal);
    }
    
    setFilteredResources(filtered);
  };

  const getTypeIcon = (type) => {
    if (type.includes('Video')) return <Video className="w-4 h-4" />;
    if (type.includes('PDF')) return <FileText className="w-4 h-4" />;
    return <BookOpen className="w-4 h-4" />;
  };

  const uniqueGoals = [...new Set(resources.filter((r) => !selectedStage || r.stage === selectedStage).map((r) => r.goal))];

  const clearFilters = () => {
    setSelectedStage('');
    setSelectedGoal('');
  };

  return (
    <div className="min-h-screen grain-texture py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-3" data-testid="study-material-title">
            Study Material Library
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Browse our complete collection of free learning resources from trusted sources.
          </p>
        </div>

        <div className="bg-white border border-border rounded-lg p-6 mb-8 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-primary" />
            <h2 className="font-heading text-lg font-semibold text-gray-900">Filter Resources</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Stage</label>
              <select
                data-testid="filter-stage"
                value={selectedStage}
                onChange={(e) => setSelectedStage(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus-visible:ring-2 focus-visible:ring-primary transition-all"
              >
                <option value="">All Stages</option>
                {stages.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Goal</label>
              <select
                data-testid="filter-goal"
                value={selectedGoal}
                onChange={(e) => setSelectedGoal(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus-visible:ring-2 focus-visible:ring-primary transition-all"
              >
                <option value="">All Goals</option>
                {uniqueGoals.map((goal) => (
                  <option key={goal} value={goal}>
                    {goal}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                data-testid="clear-filters-button"
                onClick={clearFilters}
                className="w-full h-10 px-4 rounded-md border-2 border-primary text-primary hover:bg-primary/10 font-medium transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {loading && (
          <div className="text-center py-12" data-testid="loading-state">
            <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Loading resources...</p>
          </div>
        )}

        {!loading && (
          <div>
            <div className="mb-4 text-sm text-gray-600">
              Showing <span className="font-semibold text-primary">{filteredResources.length}</span> resources
            </div>
            <div className="grid gap-4" data-testid="resources-grid">
              {filteredResources.map((resource) => (
                <div
                  key={resource.id}
                  data-testid={`resource-${resource.id}`}
                  className="bg-white border border-border rounded-lg p-6 hover:shadow-md hover:border-primary/50 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getTypeIcon(resource.type)}
                        <h3 className="font-heading text-lg font-semibold text-gray-900">
                          {resource.title}
                        </h3>
                      </div>
                      <p className="text-base text-gray-600 mb-3 leading-relaxed">
                        {resource.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                          {resource.stage}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                          {resource.goal}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-secondary/10 text-secondary">
                          {resource.type}
                        </span>
                        {resource.subject && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700">
                            {resource.subject}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Source: <span className="font-medium text-primary">{resource.source}</span>
                      </p>
                    </div>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`visit-resource-${resource.id}`}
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

        {!loading && filteredResources.length === 0 && (
          <div className="text-center py-12 text-gray-600" data-testid="no-resources">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-lg">No resources found matching your filters.</p>
            <button
              onClick={clearFilters}
              className="mt-4 text-primary hover:underline font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}