import { motion } from "framer-motion";
import { Play } from "lucide-react";

const videos = [
  {
    id: "overview",
    title: "Appface – Overview",
    description: "Learn about our services and approach to delivering enterprise solutions.",
    thumbnail: "https://images.unsplash.com/photo-1645477704075-cb3d14b349ee?crop=entropy&cs=srgb&fm=jpg&q=85",
    duration: "3:45"
  },
  {
    id: "case-study",
    title: "Case Study",
    description: "Real-world implementation examples and success stories from our clients.",
    thumbnail: "https://images.unsplash.com/photo-1634836023845-eddbfe9937da?crop=entropy&cs=srgb&fm=jpg&q=85",
    duration: "5:20"
  },
  {
    id: "demo",
    title: "Product Demo",
    description: "See our solutions in action with this comprehensive product demonstration.",
    thumbnail: "https://images.unsplash.com/photo-1762279389083-abf71f22d338?crop=entropy&cs=srgb&fm=jpg&q=85",
    duration: "8:15"
  }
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
              Legacy videos (from the older site) in one place.
            </p>
          </motion.div>

          {/* Videos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
                data-testid={`video-${video.id}`}
              >
                {/* Video Thumbnail */}
                <div className="relative rounded-2xl overflow-hidden mb-6 aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-all group-hover:bg-black/50">
                    <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition-transform group-hover:scale-110">
                      <Play size={36} className="text-white ml-1" fill="white" />
                    </div>
                  </div>
                  {/* Duration Badge */}
                  <div className="absolute bottom-4 right-4 bg-black/80 px-3 py-1 rounded-lg">
                    <span className="text-sm text-white font-medium">{video.duration}</span>
                  </div>
                </div>

                {/* Video Info */}
                <h3 className="text-xl font-semibold text-[#F5F5F7] mb-2 group-hover:text-[#2997FF] transition-colors">
                  {video.title}
                </h3>
                <p className="text-[#86868B] leading-relaxed">{video.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tip Section */}
      <section className="py-16 bg-[#1C1C1E]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#2997FF]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#2997FF] font-semibold">Tip</span>
              </div>
              <div>
                <p className="text-[#86868B]">
                  If your old videos are hosted as MP4 files, you can embed them directly using the HTML5 video tag. 
                  Contact us to help migrate your video content to a modern hosting solution.
                </p>
              </div>
            </div>
          </motion.div>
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
