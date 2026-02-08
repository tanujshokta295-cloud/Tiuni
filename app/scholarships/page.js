'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, Award, Calendar, DollarSign, Filter } from 'lucide-react';
import { toast } from 'sonner';

export default function Scholarships() {
  const [scholarships, setScholarships] = useState([]);
  const [filteredScholarships, setFilteredScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStage, setSelectedStage] = useState('');

  const stages = ['10th', '12th', 'Graduation', 'Post-graduation'];

  useEffect(() => {
    fetchScholarships();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [scholarships, selectedStage]);

  const fetchScholarships = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/scholarships');
      setScholarships(response.data);
    } catch (error) {
      console.error('Error fetching scholarships:', error);
      toast.error('Failed to load scholarships');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...scholarships];
    
    if (selectedStage) {
      filtered = filtered.filter((s) => s.stages.includes(selectedStage));
    }
    
    setFilteredScholarships(filtered);
  };

  return (
    <div className="min-h-screen grain-texture py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-3" data-testid="scholarships-title">
            Scholarship Opportunities
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Explore government and institutional scholarships to support your education journey.
          </p>
        </div>

        <div className="bg-white border border-border rounded-lg p-6 mb-8 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-primary" />
            <h2 className="font-heading text-lg font-semibold text-gray-900">Filter by Stage</h2>
          </div>
          
          <div className="grid md:grid-cols-5 gap-3">
            <button
              data-testid="filter-all-stages"
              onClick={() => setSelectedStage('')}
              className={`h-10 px-4 rounded-md font-medium transition-colors ${
                selectedStage === ''
                  ? 'bg-primary text-white'
                  : 'border-2 border-primary text-primary hover:bg-primary/10'
              }`}
            >
              All Stages
            </button>
            {stages.map((stage) => (
              <button
                key={stage}
                data-testid={`filter-${stage}`}
                onClick={() => setSelectedStage(stage)}
                className={`h-10 px-4 rounded-md font-medium transition-colors ${
                  selectedStage === stage
                    ? 'bg-primary text-white'
                    : 'border-2 border-primary text-primary hover:bg-primary/10'
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="text-center py-12" data-testid="loading-state">
            <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Loading scholarships...</p>
          </div>
        )}

        {!loading && (
          <div>
            <div className="mb-4 text-sm text-gray-600">
              Showing <span className="font-semibold text-primary">{filteredScholarships.length}</span> scholarships
            </div>
            <div className="grid gap-6" data-testid="scholarships-grid">
              {filteredScholarships.map((scholarship) => (
                <div
                  key={scholarship.id}
                  data-testid={`scholarship-${scholarship.id}`}
                  className="bg-white border border-border rounded-lg p-6 hover:shadow-md hover:border-secondary/50 transition-all"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Award className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-semibold text-gray-900 mb-1">
                          {scholarship.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Source: <span className="font-medium text-secondary">{scholarship.source}</span>
                        </p>
                      </div>
                    </div>
                    <a
                      href={scholarship.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`apply-scholarship-${scholarship.id}`}
                      className="flex-shrink-0 inline-flex items-center gap-2 bg-secondary text-white hover:bg-secondary/90 h-10 px-4 rounded-md font-medium transition-colors"
                    >
                      Apply
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-base text-gray-600 mb-4 leading-relaxed">
                    {scholarship.description}
                  </p>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-start gap-2">
                      <Award className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-700">Eligibility</p>
                        <p className="text-sm text-gray-600">{scholarship.eligibility}</p>
                      </div>
                    </div>
                    {scholarship.amount && (
                      <div className="flex items-start gap-2">
                        <DollarSign className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Amount</p>
                          <p className="text-sm text-gray-600">{scholarship.amount}</p>
                        </div>
                      </div>
                    )}
                    {scholarship.deadline && (
                      <div className="flex items-start gap-2">
                        <Calendar className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Deadline</p>
                          <p className="text-sm text-gray-600">{scholarship.deadline}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {scholarship.stages.map((stage) => (
                      <span
                        key={stage}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary"
                      >
                        {stage}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && filteredScholarships.length === 0 && (
          <div className="text-center py-12 text-gray-600" data-testid="no-scholarships">
            <Award className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-lg">No scholarships found for the selected stage.</p>
            <button
              onClick={() => setSelectedStage('')}
              className="mt-4 text-primary hover:underline font-medium"
            >
              View all scholarships
            </button>
          </div>
        )}
      </div>
    </div>
  );
}