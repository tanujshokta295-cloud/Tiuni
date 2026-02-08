'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import axios from 'axios';
import { MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  stage: z.string().min(1, 'Please select your education stage'),
  question: z.string().min(10, 'Question must be at least 10 characters'),
});

export default function TalkToExpert() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const stages = ['10th', '12th', 'Graduation', 'Post-graduation'];

  const onSubmit = async (data) => {
    try {
      await axios.post('/api/expert-query', data);
      toast.success('Your question has been submitted! Our experts will reach out to you soon.');
      reset();
    } catch (error) {
      console.error('Error submitting query:', error);
      toast.error('Failed to submit your question. Please try again.');
    }
  };

  return (
    <div className="min-h-screen grain-texture py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-3" data-testid="talk-to-expert-title">
            Talk to Our Experts
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Have questions about your studies, career, or scholarships? Our experienced mentors are here to guide you.
          </p>
        </div>

        <div className="bg-white border border-border rounded-lg p-6 md:p-8 shadow-sm">
          <form onSubmit={handleSubmit(onSubmit)} data-testid="expert-query-form">
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-base font-medium text-gray-700 mb-2">
                  Your Name *
                </label>
                <input
                  id="name"
                  data-testid="name-input"
                  type="text"
                  {...register('name')}
                  className="w-full h-12 px-4 rounded-md border border-input bg-background text-base focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
                  placeholder="Enter your full name"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600" data-testid="name-error">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-base font-medium text-gray-700 mb-2">
                  Your Email *
                </label>
                <input
                  id="email"
                  data-testid="email-input"
                  type="email"
                  {...register('email')}
                  className="w-full h-12 px-4 rounded-md border border-input bg-background text-base focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600" data-testid="email-error">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="stage" className="block text-base font-medium text-gray-700 mb-2">
                  Education Stage *
                </label>
                <select
                  id="stage"
                  data-testid="stage-input"
                  {...register('stage')}
                  className="w-full h-12 px-4 rounded-md border border-input bg-background text-base focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
                >
                  <option value="">Select your stage</option>
                  {stages.map((stage) => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
                {errors.stage && (
                  <p className="mt-1 text-sm text-red-600" data-testid="stage-error">{errors.stage.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="question" className="block text-base font-medium text-gray-700 mb-2">
                  Your Question *
                </label>
                <textarea
                  id="question"
                  data-testid="question-input"
                  {...register('question')}
                  rows={6}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-base focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all resize-none"
                  placeholder="Tell us what you need help with..."
                />
                {errors.question && (
                  <p className="mt-1 text-sm text-red-600" data-testid="question-error">{errors.question.message}</p>
                )}
              </div>

              <button
                type="submit"
                data-testid="submit-button"
                disabled={isSubmitting}
                className="w-full bg-primary text-white hover:bg-primary/90 h-12 px-6 rounded-md font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Submit Question
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="mt-8 bg-primary/5 border border-primary/20 rounded-lg p-6">
          <h3 className="font-heading text-lg font-semibold text-gray-900 mb-3">
            What to Expect
          </h3>
          <ul className="space-y-2 text-base text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Our experts will review your question within 24-48 hours</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>You'll receive guidance via email</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>All advice is completely free of charge</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}