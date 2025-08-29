import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export default function ScheduleSection() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'results'>('upcoming');

  const { data: upcomingGames = [], isLoading: upcomingLoading } = useQuery({
    queryKey: ["/api/games/upcoming"],
  });

  const { data: allGames = [], isLoading: allGamesLoading } = useQuery({
    queryKey: ["/api/games"],
  });

  const { data: teams = [] } = useQuery({
    queryKey: ["/api/teams"],
  });

  const completedGames = allGames.filter((game: any) => 
    game.result && game.result !== 'pending'
  ).slice(0, 5); // Show last 5 results

  const getTeamName = (teamId: string) => {
    const team = teams.find((t: any) => t.id === teamId);
    return team?.name || 'Team';
  };

  const getGameTypeColor = (gameType: string) => {
    switch (gameType) {
      case 'championship':
        return 'bg-secondary text-primary-foreground';
      case 'tournament':
        return 'bg-primary text-primary-foreground';
      case 'friendly':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-accent text-accent-foreground';
    }
  };

  return (
    <section id="schedule" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-schedule-title">
            Schedule & Results
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-schedule-description">
            Stay updated with our upcoming matches and recent results
          </p>
        </div>
        
        <Card className="overflow-hidden shadow-lg">
          <div className="flex border-b border-border">
            <Button
              variant="ghost"
              className={`flex-1 py-4 px-6 rounded-none font-medium ${
                activeTab === 'upcoming'
                  ? 'text-primary border-b-2 border-primary bg-primary/5'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setActiveTab('upcoming')}
              data-testid="button-tab-upcoming"
            >
              Upcoming Games
            </Button>
            <Button
              variant="ghost"
              className={`flex-1 py-4 px-6 rounded-none font-medium ${
                activeTab === 'results'
                  ? 'text-primary border-b-2 border-primary bg-primary/5'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setActiveTab('results')}
              data-testid="button-tab-results"
            >
              Recent Results
            </Button>
          </div>
          
          <CardContent className="p-6">
            {activeTab === 'upcoming' ? (
              <>
                {upcomingLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-4 text-muted-foreground">Loading upcoming games...</p>
                  </div>
                ) : upcomingGames.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground" data-testid="text-no-upcoming-games">No upcoming games scheduled</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {upcomingGames.map((game: any) => {
                      const gameDate = new Date(game.date);
                      return (
                        <div key={game.id} className="flex items-center justify-between py-4 border-b border-border last:border-b-0" data-testid={`card-upcoming-game-${game.id}`}>
                          <div className="flex items-center space-x-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-primary" data-testid={`text-game-day-${game.id}`}>
                                {format(gameDate, 'd')}
                              </div>
                              <div className="text-xs text-muted-foreground" data-testid={`text-game-month-${game.id}`}>
                                {format(gameDate, 'MMM')}
                              </div>
                            </div>
                            <div>
                              <h4 className="font-semibold text-card-foreground" data-testid={`text-game-opponent-${game.id}`}>
                                {game.isHome ? 'vs.' : '@'} {game.opponent}
                              </h4>
                              <p className="text-sm text-muted-foreground" data-testid={`text-game-details-${game.id}`}>
                                {game.venue} • {format(gameDate, 'h:mm a')}
                              </p>
                              <p className="text-xs text-muted-foreground" data-testid={`text-game-team-name-${game.id}`}>
                                {getTeamName(game.teamId)}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge className={getGameTypeColor(game.gameType)} data-testid={`badge-game-type-${game.id}`}>
                              {game.gameType}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            ) : (
              <>
                {allGamesLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-4 text-muted-foreground">Loading recent results...</p>
                  </div>
                ) : completedGames.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground" data-testid="text-no-results">No recent results available</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {completedGames.map((game: any) => {
                      const gameDate = new Date(game.date);
                      const isWin = game.result === 'win';
                      return (
                        <div key={game.id} className="flex items-center justify-between py-4 border-b border-border last:border-b-0" data-testid={`card-result-game-${game.id}`}>
                          <div className="flex items-center space-x-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-primary" data-testid={`text-result-day-${game.id}`}>
                                {format(gameDate, 'd')}
                              </div>
                              <div className="text-xs text-muted-foreground" data-testid={`text-result-month-${game.id}`}>
                                {format(gameDate, 'MMM')}
                              </div>
                            </div>
                            <div>
                              <h4 className="font-semibold text-card-foreground" data-testid={`text-result-opponent-${game.id}`}>
                                {game.isHome ? 'vs.' : '@'} {game.opponent}
                              </h4>
                              <p className="text-sm text-muted-foreground" data-testid={`text-result-details-${game.id}`}>
                                {game.venue}
                              </p>
                              {game.ourScore !== null && game.opponentScore !== null && (
                                <p className="text-sm font-medium" data-testid={`text-result-score-${game.id}`}>
                                  Score: {game.ourScore} - {game.opponentScore}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge 
                              className={isWin ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}
                              data-testid={`badge-result-${game.id}`}
                            >
                              {game.result?.toUpperCase()}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
