import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import AdminLayout from "@/components/layout/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertGameSchema } from "@shared/schema";
import { Plus, Edit, Trash2, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { z } from "zod";

const gameFormSchema = insertGameSchema.extend({
  date: z.string(),
  time: z.string(),
});

export default function AdminSchedule() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [gameDialogOpen, setGameDialogOpen] = useState(false);
  const [editingGame, setEditingGame] = useState<any>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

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

  const { data: games = [], isLoading: gamesLoading } = useQuery({
    queryKey: ["/api/admin/games"],
    enabled: isAuthenticated,
  });

  const { data: upcomingGames = [] } = useQuery({
    queryKey: ["/api/games/upcoming"],
    enabled: isAuthenticated,
  });

  const gameForm = useForm({
    resolver: zodResolver(gameFormSchema),
    defaultValues: {
      teamId: "",
      opponent: "",
      date: "",
      time: "",
      venue: "",
      isHome: true,
      gameType: "regular",
    },
  });

  const createGameMutation = useMutation({
    mutationFn: async (data: any) => {
      const gameData = {
        ...data,
        date: new Date(`${data.date}T${data.time}`),
      };
      delete gameData.time;
      await apiRequest("POST", "/api/admin/games", gameData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/games"] });
      queryClient.invalidateQueries({ queryKey: ["/api/games/upcoming"] });
      toast({ title: "Success", description: "Game scheduled successfully" });
      setGameDialogOpen(false);
      gameForm.reset();
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({ title: "Error", description: "Failed to schedule game", variant: "destructive" });
    },
  });

  const updateGameMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      await apiRequest("PUT", `/api/admin/games/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/games"] });
      queryClient.invalidateQueries({ queryKey: ["/api/games/upcoming"] });
      toast({ title: "Success", description: "Game updated successfully" });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({ title: "Error", description: "Failed to update game", variant: "destructive" });
    },
  });

  const deleteGameMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/admin/games/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/games"] });
      queryClient.invalidateQueries({ queryKey: ["/api/games/upcoming"] });
      toast({ title: "Success", description: "Game deleted successfully" });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({ title: "Error", description: "Failed to delete game", variant: "destructive" });
    },
  });

  const onSubmit = (data: z.infer<typeof gameFormSchema>) => {
    createGameMutation.mutate(data);
  };

  const gameTypes = [
    { value: "regular", label: "Regular Season" },
    { value: "championship", label: "Championship" },
    { value: "friendly", label: "Friendly" },
    { value: "tournament", label: "Tournament" },
  ];

  return (
    <AdminLayout currentSection="schedule" title="Schedule Management" description="Schedule games and manage match results">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Schedule Management</h2>
          <Dialog open={gameDialogOpen} onOpenChange={setGameDialogOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-add-game">
                <Plus className="w-4 h-4 mr-2" />
                Add Game
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Schedule New Game</DialogTitle>
              </DialogHeader>
              <Form {...gameForm}>
                <form onSubmit={gameForm.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={gameForm.control}
                    name="teamId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Team</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger data-testid="select-game-team">
                              <SelectValue placeholder="Select team" />
                            </SelectTrigger>
                            <SelectContent>
                              {teams.map((team: any) => (
                                <SelectItem key={team.id} value={team.id}>
                                  {team.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={gameForm.control}
                    name="opponent"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Opponent</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Team name" data-testid="input-opponent" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <FormField
                      control={gameForm.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} data-testid="input-game-date" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={gameForm.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Time</FormLabel>
                          <FormControl>
                            <Input type="time" {...field} data-testid="input-game-time" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={gameForm.control}
                    name="venue"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Venue</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Location" data-testid="input-venue" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={gameForm.control}
                    name="gameType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Game Type</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger data-testid="select-game-type">
                              <SelectValue placeholder="Select game type" />
                            </SelectTrigger>
                            <SelectContent>
                              {gameTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value}>
                                  {type.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={gameForm.control}
                    name="isHome"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between">
                        <FormLabel>Home Game</FormLabel>
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-is-home" />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full" disabled={createGameMutation.isPending} data-testid="button-submit-game">
                    {createGameMutation.isPending ? "Scheduling..." : "Schedule Game"}
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Upcoming Games */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Upcoming Games</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))}
                      data-testid="button-prev-month"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <span className="text-sm font-medium">{format(currentMonth, "MMMM yyyy")}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))}
                      data-testid="button-next-month"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {gamesLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-4 text-muted-foreground">Loading schedule...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {upcomingGames.map((game: any) => {
                      const team = teams.find((t: any) => t.id === game.teamId);
                      const gameDate = new Date(game.date);
                      
                      return (
                        <div key={game.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors" data-testid={`card-game-${game.id}`}>
                          <div className="flex items-center space-x-4">
                            <div className="text-center">
                              <div className="text-xl font-bold text-primary">{format(gameDate, "d")}</div>
                              <div className="text-xs text-muted-foreground">{format(gameDate, "MMM")}</div>
                            </div>
                            <div>
                              <h4 className="font-semibold text-card-foreground" data-testid={`text-game-title-${game.id}`}>
                                {game.isHome ? "vs." : "@"} {game.opponent}
                              </h4>
                              <p className="text-sm text-muted-foreground" data-testid={`text-game-details-${game.id}`}>
                                {game.venue} • {format(gameDate, "h:mm a")}
                              </p>
                              <p className="text-xs text-muted-foreground" data-testid={`text-game-team-${game.id}`}>
                                {team?.name}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant={game.gameType === "championship" ? "default" : "secondary"} data-testid={`badge-game-type-${game.id}`}>
                              {game.gameType}
                            </Badge>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setEditingGame(game);
                                const gameDate = new Date(game.date);
                                gameForm.reset({
                                  teamId: game.teamId,
                                  opponent: game.opponent,
                                  date: format(gameDate, "yyyy-MM-dd"),
                                  time: format(gameDate, "HH:mm"),
                                  venue: game.venue,
                                  isHome: game.isHome,
                                  gameType: game.gameType,
                                });
                                setGameDialogOpen(true);
                              }}
                              data-testid={`button-edit-game-${game.id}`}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-destructive hover:text-destructive"
                              onClick={() => deleteGameMutation.mutate(game.id)}
                              data-testid={`button-delete-game-${game.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}

                    {upcomingGames.length === 0 && (
                      <div className="text-center py-8">
                        <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">No upcoming games scheduled</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Add Game */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Quick Add Game</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...gameForm}>
                  <form onSubmit={gameForm.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={gameForm.control}
                      name="teamId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Team</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <SelectTrigger data-testid="select-quick-team">
                                <SelectValue placeholder="Select team" />
                              </SelectTrigger>
                              <SelectContent>
                                {teams.map((team: any) => (
                                  <SelectItem key={team.id} value={team.id}>
                                    {team.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={gameForm.control}
                      name="opponent"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Opponent</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Team name" data-testid="input-quick-opponent" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <FormField
                        control={gameForm.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} data-testid="input-quick-date" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={gameForm.control}
                        name="time"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Time</FormLabel>
                            <FormControl>
                              <Input type="time" {...field} data-testid="input-quick-time" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={gameForm.control}
                      name="venue"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Venue</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Location" data-testid="input-quick-venue" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full" disabled={createGameMutation.isPending} data-testid="button-submit-quick-game">
                      {createGameMutation.isPending ? "Scheduling..." : "Add Game"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
