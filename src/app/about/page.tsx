import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Award, Zap, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - GearStack",
  description: "Learn about GearStack's mission to provide the best PC components and build experience for tech enthusiasts.",
};

const stats = [
  { label: "Happy Customers", value: "50,000+", icon: Users },
  { label: "Products Available", value: "10,000+", icon: Award },
  { label: "Years of Experience", value: "8+", icon: Zap },
  { label: "5-Star Reviews", value: "25,000+", icon: Heart },
];

const team = [
  {
    name: "Alex Chen",
    role: "Founder & CEO",
    bio: "Former hardware engineer with 15+ years in the PC industry. Passionate about making PC building accessible to everyone.",
  },
  {
    name: "Sarah Kim",
    role: "Head of Product",
    bio: "Expert in component compatibility and performance optimization. Leads our PC Builder tool development.",
  },
  {
    name: "Mike Rodriguez",
    role: "Customer Success",
    bio: "Dedicated to ensuring every customer gets the perfect build for their needs and budget.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background to-muted py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">
                About GearStack
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Built by Tech Enthusiasts,
                <span className="text-primary"> For Tech Enthusiasts</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                We're on a mission to make PC building accessible, enjoyable, and successful for everyone - 
                from first-time builders to seasoned professionals.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground mx-auto mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="text-3xl font-bold mb-2">{stat.value}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">Our Story</h2>
              <div className="prose prose-lg mx-auto">
                <p>
                  GearStack was born from a simple frustration: building a PC shouldn't be intimidating or confusing. 
                  Our founder, Alex Chen, spent countless hours helping friends and family navigate the complex world 
                  of PC components, compatibility issues, and performance optimization.
                </p>
                <p>
                  In 2016, we started as a small online community sharing build guides and component recommendations. 
                  Today, we've grown into a comprehensive platform that combines the largest selection of PC components 
                  with intelligent tools that make building easier than ever.
                </p>
                <p>
                  What sets us apart isn't just our products - it's our commitment to education, community, and 
                  ensuring every customer gets exactly what they need for their unique use case and budget.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/60 rounded-full mx-auto mb-4"></div>
                    <CardTitle className="text-center">{member.name}</CardTitle>
                    <p className="text-center text-primary font-medium">{member.role}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-center">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Quality First</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We only partner with trusted brands and rigorously test every product to ensure 
                    it meets our high standards.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Customer Success</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Your success is our success. We provide the tools, knowledge, and support 
                    you need to build with confidence.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Innovation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We continuously develop new tools and features to make PC building more 
                    accessible and enjoyable for everyone.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
