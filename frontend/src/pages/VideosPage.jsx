import { motion } from "framer-motion";
import { Play, ExternalLink, FileText, Newspaper } from "lucide-react";

const videos = [
  {
    id: "video-1",
    title: "Mandi Trades - Introduction",
    description: "Learn about Mandi Trades and how it's transforming agricultural commerce.",
    youtubeId: "kDUYt6C5qjQ",
  },
  {
    id: "video-2",
    title: "Mandi Trades - Platform Overview",
    description: "A comprehensive overview of the Mandi Trades platform and its features.",
    youtubeId: "EJaSjrWraQ4",
  },
];

const pressCoverage = [
  {
    id: "press-1",
    title: "Mandi Trades: Sowing the seeds of genuine profit",
    source: "Livemint",
    url: "https://www.livemint.com/Companies/yW1LDUCfWZDnnGYAPj1ddJ/Mandi-Trades-Sowing-the-seeds-of-genuine-profit.html",
    type: "article"
  },
  {
    id: "press-2",
    title: "We are harnessing power of all the latest technology trends in Mandi Trades app",
    source: "Economic Times",
    url: "https://economictimes.indiatimes.com/we-are-harnessing-power-of-all-the-latest-technology-trends-in-mandi-trades-app/changemakersshow/48655080.cms",
    type: "article"
  },
  {
    id: "press-3",
    title: "An app that helps farmers cut the middleman out",
    source: "Livemint",
    url: "https://www.livemint.com/Consumer/nQLEyDHTQvkVAodbfA6B9L/An-app-that-helps-farmers-cut-the-middleman-out.html",
    type: "article"
  },
  {
    id: "press-4",
    title: "Mandi Trades - Official Documentation",
    source: "Data.gov.in",
    url: "https://www.data.gov.in/sites/default/files/MandiTrades.pdf",
    type: "pdf"
  },
];

const VideosPage = () => {
  return (
    <div data-testid="videos-page" className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-black">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-[#2997FF] text-sm font-medium tracking-widest uppercase mb-4">Media</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[#F5F5F7] tracking-tight mb-6" data-testid="videos-title">
              Videos
            </h1>
            <p className="text-lg md:text-xl text-[#86868B] max-w-3xl mx-auto">
              Watch our videos to learn more about Mandi Trades and our solutions.
            </p>
          </motion.div>

          {/* Videos Section */}
          <div className="mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-2xl md:text-3xl font-semibold text-[#F5F5F7] mb-8 flex items-center gap-3"
            >
              <Play size={28} className="text-[#2997FF]" />
              Featured Videos
            </motion.h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {videos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="service-card overflow-hidden"
                  data-testid={`video-${video.id}`}
                >
                  {/* YouTube Embed */}
                  <div className="relative w-full aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.youtubeId}`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>
                  
                  {/* Video Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-[#F5F5F7] mb-2">
                      {video.title}
                    </h3>
                    <p className="text-[#86868B]">{video.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Press Coverage Section */}
      <section className="py-24 md:py-32 bg-[#1C1C1E]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-semibold text-[#F5F5F7] mb-4 flex items-center gap-3"
          >
            <Newspaper size={28} className="text-[#2997FF]" />
            Press Coverage
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#86868B] mb-10 max-w-2xl"
          >
            Read about Mandi Trades in leading publications and official documentation.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pressCoverage.map((item, index) => (
              <motion.a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="service-card p-6 flex items-start gap-4 group hover:border-[#2997FF]/50 transition-all"
                data-testid={`press-${item.id}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  item.type === 'pdf' ? 'bg-[#FF375F]/20' : 'bg-[#2997FF]/20'
                }`}>
                  {item.type === 'pdf' ? (
                    <FileText size={24} className="text-[#FF375F]" />
                  ) : (
                    <Newspaper size={24} className="text-[#2997FF]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-[#F5F5F7] mb-1 group-hover:text-[#2997FF] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#86868B] flex items-center gap-2">
                    {item.source}
                    <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* More Content Coming */}
      <section className="py-24 md:py-32 bg-black">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-[#F5F5F7] tracking-tight mb-4">
              More content coming soon
            </h2>
            <p className="text-lg text-[#86868B] max-w-2xl mx-auto">
              We're working on new video content showcasing our latest projects and solutions.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default VideosPage;
