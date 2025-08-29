import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import AdminLayout from "@/components/layout/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, Trophy, Target, Plus, CalendarPlus, Edit, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function AdminDashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: teams = [] } = useQuery({
    queryKey: ["/api/teams"],
    enabled: isAuthenticated,
  });

  const { data: players = [] } = useQuery({
    queryKey: ["/api/admin/players"],
    enabled: isAuthenticated,
  });

  const { data: games = [] } = useQuery({
    queryKey: ["/api/games"],
    enabled: isAuthenticated,
  });

  const { data: upcomingGames = [] } = useQuery({
    queryKey: ["/api/games/upcoming"],
    enabled: isAuthenticated,
  });

  if (isLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-muted-foreground">Loading...</p>
      </div>
    </div>;
  }

  if (!isAuthenticated) {
    return null;
  }

  const totalGames = games.length;
  const wins = games.filter((game: any) => game.result === 'win').length;
  const winRate = totalGames > 0 ? Math.round((wins / totalGames) * 100) : 0;

  return (
    <AdminLayout currentSection="dashboard" title="Dashboard" description="Overview of club activities and statistics">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Players</p>
                  <p className="text-3xl font-bold text-card-foreground" data-testid="text-total-players">{players.length}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Upcoming Games</p>
                  <p className="text-3xl font-bold text-card-foreground" data-testid="text-upcoming-games">{upcomingGames.length}</p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Calendar className="text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Win Rate</p>
                  <p className="text-3xl font-bold text-card-foreground" data-testid="text-win-rate">{winRate}%</p>
                </div>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Trophy className="text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Active Teams</p>
                  <p className="text-3xl font-bold text-card-foreground" data-testid="text-active-teams">{teams.length}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Target className="text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Plus className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">New player added to Varsity NVCH</p>
                    <p className="text-xs text-muted-foreground">2 hours ago</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <CalendarPlus className="w-4 h-4 text-accent-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Match scheduled vs Lightning Bolts</p>
                    <p className="text-xs text-muted-foreground">4 hours ago</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                    <Edit className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Championship win article published</p>
                    <p className="text-xs text-muted-foreground">1 day ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={() => setLocation("/admin/teams")}
                  className="h-20 flex flex-col items-center justify-center space-y-2 bg-primary hover:bg-primary/90"
                  data-testid="button-add-player"
                >
                  <Users className="w-6 h-6" />
                  <span className="text-sm font-medium">Add Player</span>
                </Button>

                <Button
                  onClick={() => setLocation("/admin/schedule")}
                  className="h-20 flex flex-col items-center justify-center space-y-2 bg-accent hover:bg-accent/90"
                  data-testid="button-schedule-game"
                >
                  <CalendarPlus className="w-6 h-6" />
                  <span className="text-sm font-medium">Schedule Game</span>
                </Button>

                <Button
                  onClick={() => setLocation("/admin/news")}
                  className="h-20 flex flex-col items-center justify-center space-y-2 bg-secondary hover:bg-secondary/90"
                  data-testid="button-write-news"
                >
                  <Edit className="w-6 h-6" />
                  <span className="text-sm font-medium">Write News</span>
                </Button>

                <Button
                  onClick={() => setLocation("/admin/settings")}
                  variant="outline"
                  className="h-20 flex flex-col items-center justify-center space-y-2"
                  data-testid="button-settings"
                >
                  <Settings className="w-6 h-6" />
                  <span className="text-sm font-medium">Settings</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
