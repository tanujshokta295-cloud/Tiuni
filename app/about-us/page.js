import { Target, Heart, Users, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function AboutUs() {
  return (
    <div className="min-h-screen grain-texture py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="about-us-title">
            About Tiuni
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Building a bridge to quality education for every Indian student.
          </p>
        </div>

        <div className="bg-white border border-border rounded-lg p-6 md:p-8 mb-8 shadow-sm">
          <h2 className="font-heading text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-base text-gray-600 leading-relaxed mb-4">
            Tiuni was created with a simple but powerful belief: every student deserves access to quality education, regardless of where they come from or their economic background.
          </p>
          <p className="text-base text-gray-600 leading-relaxed mb-4">
            We noticed that rural and semi-urban students in India often struggle to find reliable, free learning resources. While the internet is full of educational content, it's scattered, confusing, and sometimes not trustworthy. Students and their families don't know where to start or whom to trust.
          </p>
          <p className="text-base text-gray-600 leading-relaxed">
            That's why we built Tiuni - a single platform that brings together the best free resources from official sources like NCERT, NPTEL, government portals, and verified educators. No hidden costs, no confusion, just clear pathways to learning.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white border border-border rounded-lg p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">Our Vision</h3>
            <p className="text-base text-gray-600 leading-relaxed">
              To become the most trusted education discovery platform in India, helping millions of students find their path to success.
            </p>
          </div>

          <div className="bg-white border border-border rounded-lg p-6">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">What We Believe</h3>
            <p className="text-base text-gray-600 leading-relaxed">
              Education is a fundamental right. Every child with the determination to learn should have access to the resources they need to succeed.
            </p>
          </div>
        </div>

        <div className="bg-white border border-border rounded-lg p-6 md:p-8 mb-8 shadow-sm">
          <h2 className="font-heading text-2xl font-semibold text-gray-900 mb-6">What Makes Us Different</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white font-bold text-sm">1</span>
              </div>
              <div>
                <h4 className="font-heading font-semibold text-gray-900 mb-1">100% Free, Forever</h4>
                <p className="text-base text-gray-600 leading-relaxed">
                  We will never charge students for accessing resources. Our platform is and will always be completely free.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white font-bold text-sm">2</span>
              </div>
              <div>
                <h4 className="font-heading font-semibold text-gray-900 mb-1">Trusted Sources Only</h4>
                <p className="text-base text-gray-600 leading-relaxed">
                  Every resource is carefully curated from official government portals, recognized institutions, and verified educators.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white font-bold text-sm">3</span>
              </div>
              <div>
                <h4 className="font-heading font-semibold text-gray-900 mb-1">Simple and Clear</h4>
                <p className="text-base text-gray-600 leading-relaxed">
                  We use simple language and a clean design so that first-generation learners can easily navigate and find what they need.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white font-bold text-sm">4</span>
              </div>
              <div>
                <h4 className="font-heading font-semibold text-gray-900 mb-1">Expert Guidance</h4>
                <p className="text-base text-gray-600 leading-relaxed">
                  Students can ask questions and get personalized guidance from experienced mentors who understand their challenges.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-border rounded-lg p-6 md:p-8 text-center">
          <Users className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-semibold text-gray-900 mb-4">Join Our Community</h2>
          <p className="text-base text-gray-600 leading-relaxed max-w-2xl mx-auto mb-6">
            Tiuni is built by educators, technologists, and volunteers who believe in equal access to education. Together, we're building a future where every student can reach their full potential.
          </p>
          <Link
            href="/talk-to-expert"
            data-testid="join-community-link"
            className="inline-flex items-center gap-2 bg-primary text-white hover:bg-primary/90 h-12 px-6 rounded-md font-medium transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Get Started Today
          </Link>
        </div>
      </div>
    </div>
  );
}