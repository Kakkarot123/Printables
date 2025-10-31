const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-bold mb-4">Custom Printables</h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Creating beautiful, personalized stationery that brings joy to your everyday life.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>Custom Diaries</li>
              <li>Weekly Planners</li>
              <li>Memory Albums</li>
              <li>Special Occasions</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
            <div className="space-y-2 text-primary-foreground/80">
              <p>📧 orders@customprintables.com</p>
              <p>📱 Available for custom quotes</p>
              <p>⏱️ Response within 24 hours</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2025 Custom Printables. Made with ❤️ for your special moments.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;