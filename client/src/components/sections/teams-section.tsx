import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TeamsSection() {
  const { data: teams = [], isLoading } = useQuery({
    queryKey: ["/api/teams"],
  });

  const { data: allPlayers = [] } = useQuery({
    queryKey: ["/api/admin/players"],
    retry: false,
  });

  const getTeamPlayerCount = (teamId: string) => {
    return allPlayers.filter((player: any) => player.teamId === teamId).length;
  };

  const teamImages = [
    "https://images.unsplash.com/photo-1547347298-4074fc3086f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  ];

  if (isLoading) {
    return (
      <section id="teams" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Teams</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Meet our championship-winning teams and dedicated athletes who represent NVCH.
            </p>
          </div>
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading teams...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="teams" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-teams-title">Our Teams</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-teams-description">
            Meet our championship-winning teams and dedicated athletes who represent NVCH.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teams.length === 0 ? (
            <div className="col-span-full text-center py-8">
              <p className="text-muted-foreground">No teams available at the moment.</p>
            </div>
          ) : (
            teams.map((team: any, index: number) => (
              <Card key={team.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow" data-testid={`card-team-${team.id}`}>
                <img 
                  src={teamImages[index % teamImages.length]} 
                  alt={`${team.name} team photo`} 
                  className="w-full h-48 object-cover"
                  data-testid={`img-team-${team.id}`}
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-card-foreground mb-2" data-testid={`text-team-name-${team.id}`}>
                    {team.name}
                  </h3>
                  <p className="text-muted-foreground mb-4" data-testid={`text-team-description-${team.id}`}>
                    {team.description || `Our ${team.ageGroup} team competing at the highest level`}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground" data-testid={`text-team-count-${team.id}`}>
                      {getTeamPlayerCount(team.id)} Players
                    </span>
                    <Button 
                      variant="link" 
                      className="text-primary hover:text-primary/80 font-medium p-0"
                      data-testid={`button-view-roster-${team.id}`}
                    >
                      View Roster →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
