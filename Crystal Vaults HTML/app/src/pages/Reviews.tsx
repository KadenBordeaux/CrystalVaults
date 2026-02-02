import { Star, ThumbsUp, MessageSquare } from 'lucide-react';
import { reviews } from '@/data/products';

export function Reviews() {
  const stats = {
    average: 4.9,
    total: 2847,
    fiveStar: 96,
  };

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Customer Reviews
          </h1>
          <p className="text-[#b0b0b0] max-w-2xl mx-auto">
            See what our community has to say about their experience with Crystal
            Vaults.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 text-center">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-6 h-6 ${
                    i < Math.floor(stats.average)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-[#2a2a2a]'
                  }`}
                />
              ))}
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {stats.average}/5
            </div>
            <p className="text-sm text-[#7a7a7a]">Average Rating</p>
          </div>

          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 text-center">
            <MessageSquare className="w-8 h-8 text-[#00d4ff] mx-auto mb-2" />
            <div className="text-3xl font-bold text-white mb-1">
              {stats.total.toLocaleString()}
            </div>
            <p className="text-sm text-[#7a7a7a]">Total Reviews</p>
          </div>

          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 text-center">
            <ThumbsUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="text-3xl font-bold text-white mb-1">
              {stats.fiveStar}%
            </div>
            <p className="text-sm text-[#7a7a7a]">Would Recommend</p>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 hover:border-[#00d4ff] transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-[#00d4ff]">
                    {review.username}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>
                </div>
                <span className="text-sm text-[#7a7a7a]">{review.date}</span>
              </div>
              <p className="text-[#d0d0d0] italic">"{review.text}"</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-[#b0b0b0] mb-4">
            Join thousands of satisfied customers!
          </p>
          <a
            href="https://discord.gg/YwVzupH9qv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#5865f2] hover:bg-[#4752c4] text-white px-6 py-3 rounded-md font-semibold transition-colors"
          >
            Join Our Discord
          </a>
        </div>
      </div>
    </div>
  );
}
