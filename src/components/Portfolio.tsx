import { Card, CardContent } from "@/components/ui/card";
import diaryImage from "@/assets/diary-product.jpg";
import albumImage from "@/assets/album-product.jpg";
import plannerImage from "@/assets/planner-product.jpg";
import notepadImage from "@/assets/notepad-product.jpg";
import todoImage from "@/assets/todo-product.jpg";
import calendarImage from "@/assets/calendar-product.jpg";

const portfolioItems = [
  {
    id: 1,
    title: "Custom Diaries",
    description: "Elegant leather-bound diaries with personalized covers and layouts. Perfect for journaling, daily reflections, or special occasions.",
    image: diaryImage,
    features: ["Leather binding", "Custom covers", "Personal layouts", "Gift wrapping"]
  },
  {
    id: 2,
    title: "Memory Albums",
    description: "Handcrafted scrapbook albums perfect for preserving your precious memories. Each page tells your unique story.",
    image: albumImage,
    features: ["Scrapbook style", "Photo layouts", "Decorative elements", "Archival quality"]
  },
  {
    id: 3,
    title: "Weekly Planners",
    description: "Beautifully designed planners to organize your life with style. Includes monthly overviews, weekly spreads, and goal tracking.",
    image: plannerImage,
    features: ["Weekly layouts", "Goal tracking", "Custom themes", "Durable binding"]
  },
  {
    id: 4,
    title: "Custom Notepads",
    description: "High-quality notepads with various designs and layouts. Perfect for note-taking, sketching, or everyday jotting.",
    image: notepadImage,
    features: ["Multiple designs", "Quality paper", "Various sizes", "Spiral & perfect bound"]
  },
  {
    id: 5,
    title: "To-Do Lists",
    description: "Organized task management books with priority sections and checkboxes. Stay productive and track your daily goals.",
    image: todoImage,
    features: ["Priority sections", "Daily layouts", "Progress tracking", "Motivational quotes"]
  },
  {
    id: 6,
    title: "Desk Calendars",
    description: "Beautiful monthly calendars with space for notes and appointments. Keep track of important dates in style.",
    image: calendarImage,
    features: ["Monthly layouts", "Note sections", "Holiday markers", "Durable stand"]
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-accent">Creations</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each piece is carefully crafted with attention to detail and designed to bring joy to your everyday life.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <Card key={item.id} className="group overflow-hidden soft-shadow hover:elegant-shadow transition-smooth hover:-translate-y-2">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-3 text-primary">{item.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{item.description}</p>
                
                <div className="space-y-2">
                  <h4 className="font-medium text-sm uppercase tracking-wide text-accent">Features:</h4>
                  <ul className="grid grid-cols-2 gap-1">
                    {item.features.map((feature, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;