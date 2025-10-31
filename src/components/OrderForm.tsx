import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const OrderForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    productType: "",
    customization: "",
    budget: "",
    timeline: "",
    message: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate form submission - in real implementation, this would send to your email
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Order Submitted Successfully!",
        description: "Thank you for your order. I'll get back to you within 24 hours with a custom quote.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        productType: "",
        customization: "",
        budget: "",
        timeline: "",
        message: ""
      });
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="orders" className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Start Your <span className="text-accent">Custom Order</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to create something beautiful together? Fill out the form below and I'll send you a personalized quote.
          </p>
        </div>

        <Card className="soft-shadow">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-primary">Order Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    required
                    className="transition-smooth"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                    className="transition-smooth"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="transition-smooth"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="productType">Product Type *</Label>
                  <Select onValueChange={(value) => handleInputChange("productType", value)} required>
                    <SelectTrigger className="transition-smooth">
                      <SelectValue placeholder="Choose your product" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="diary">Custom Diary</SelectItem>
                      <SelectItem value="planner">Weekly Planner</SelectItem>
                      <SelectItem value="album">Memory Album</SelectItem>
                      <SelectItem value="other">Other / Custom Design</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="budget">Budget Range</Label>
                  <Select onValueChange={(value) => handleInputChange("budget", value)}>
                    <SelectTrigger className="transition-smooth">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-50">Under $50</SelectItem>
                      <SelectItem value="50-100">$50 - $100</SelectItem>
                      <SelectItem value="100-200">$100 - $200</SelectItem>
                      <SelectItem value="200-plus">$200+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="timeline">Timeline Needed</Label>
                  <Select onValueChange={(value) => handleInputChange("timeline", value)}>
                    <SelectTrigger className="transition-smooth">
                      <SelectValue placeholder="When do you need it?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-2-weeks">1-2 weeks</SelectItem>
                      <SelectItem value="3-4-weeks">3-4 weeks</SelectItem>
                      <SelectItem value="1-2-months">1-2 months</SelectItem>
                      <SelectItem value="flexible">I'm flexible</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="customization">Customization Details *</Label>
                <Textarea
                  id="customization"
                  value={formData.customization}
                  onChange={(e) => handleInputChange("customization", e.target.value)}
                  placeholder="Please describe your vision: colors, themes, size preferences, special features, etc."
                  className="min-h-[100px] transition-smooth"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Additional Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  placeholder="Any additional details, inspiration, or questions you'd like to share?"
                  className="min-h-[80px] transition-smooth"
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full text-lg py-6"
                variant="hero"
              >
                {isSubmitting ? "Submitting Your Order..." : "Submit Custom Order"}
              </Button>
              
              <p className="text-sm text-muted-foreground text-center">
                * Required fields. I'll respond within 24 hours with a personalized quote.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default OrderForm;