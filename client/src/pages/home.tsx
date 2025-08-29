import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Users, Calendar, Newspaper, Settings, Eye } from "lucide-react";
import nvchLogo from "@/assets/nvch-logo.jpg";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-accent">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-6 shadow-2xl">
            <img 
              src={nvchLogo} 
              alt="NVCH Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-5xl font-bold text-background mb-4">
            Welcome to Admin Panel
          </h1>
          <p className="text-xl text-background/90 max-w-2xl mx-auto">
            Manage your NVCH with powerful administrative tools
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="hover:shadow-2xl transition-shadow cursor-pointer group" onClick={() => setLocation("/admin/dashboard")}>
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-xl">Dashboard</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">Overview of club activities and statistics</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-2xl transition-shadow cursor-pointer group" onClick={() => setLocation("/admin/teams")}>
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-xl">Teams & Roster</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">Manage team rosters and player information</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-2xl transition-shadow cursor-pointer group" onClick={() => setLocation("/admin/schedule")}>
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-xl">Schedule</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">Schedule games and manage match results</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-2xl transition-shadow cursor-pointer group" onClick={() => setLocation("/admin/news")}>
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <Newspaper className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-xl">News & Events</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">Create and manage news articles</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-2xl transition-shadow cursor-pointer group" onClick={() => setLocation("/admin/settings")}>
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <Settings className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-xl">Club Settings</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">Configure club information</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-2xl transition-shadow cursor-pointer group" onClick={() => window.location.href = "/"}>
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                <Eye className="w-8 h-8 text-secondary" />
              </div>
              <CardTitle className="text-xl">View Public Site</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">See how visitors view your club</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-16">
          <Button 
            onClick={() => window.location.href = "/api/logout"}
            variant="outline"
            className="bg-background/10 border-background/20 text-background hover:bg-background hover:text-primary"
            data-testid="button-logout"
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
