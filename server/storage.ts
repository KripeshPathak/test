import {
  UserModel,
  TeamModel,
  PlayerModel,
  GameModel,
  NewsArticleModel,
  ContactMessageModel,
  ClubSettingsModel,
  type User,
  type UpsertUser,
  type Team,
  type InsertTeam,
  type Player,
  type InsertPlayer,
  type Game,
  type InsertGame,
  type NewsArticle,
  type InsertNewsArticle,
  type ContactMessage,
  type InsertContactMessage,
  type ClubSettings,
  type InsertClubSettings,
} from "@shared/schema";

export interface IStorage {
  // User operations - mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Team operations
  getTeams(): Promise<Team[]>;
  getTeam(id: string): Promise<Team | undefined>;
  createTeam(team: InsertTeam): Promise<Team>;
  updateTeam(id: string, team: Partial<InsertTeam>): Promise<Team | undefined>;
  deleteTeam(id: string): Promise<boolean>;
  
  // Player operations
  getPlayers(): Promise<Player[]>;
  getPlayersByTeam(teamId: string): Promise<Player[]>;
  getPlayer(id: string): Promise<Player | undefined>;
  createPlayer(player: InsertPlayer): Promise<Player>;
  updatePlayer(id: string, player: Partial<InsertPlayer>): Promise<Player | undefined>;
  deletePlayer(id: string): Promise<boolean>;
  
  // Game operations
  getGames(): Promise<Game[]>;
  getUpcomingGames(): Promise<Game[]>;
  getGame(id: string): Promise<Game | undefined>;
  createGame(game: InsertGame): Promise<Game>;
  updateGame(id: string, game: Partial<InsertGame>): Promise<Game | undefined>;
  deleteGame(id: string): Promise<boolean>;
  
  // News operations
  getNewsArticles(status?: string): Promise<NewsArticle[]>;
  getPublishedNews(): Promise<NewsArticle[]>;
  getNewsArticle(id: string): Promise<NewsArticle | undefined>;
  createNewsArticle(article: InsertNewsArticle): Promise<NewsArticle>;
  updateNewsArticle(id: string, article: Partial<InsertNewsArticle>): Promise<NewsArticle | undefined>;
  deleteNewsArticle(id: string): Promise<boolean>;
  
  // Contact operations
  getContactMessages(): Promise<ContactMessage[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  updateContactMessage(id: string, status: string): Promise<ContactMessage | undefined>;
  
  // Settings operations
  getClubSettings(): Promise<ClubSettings | undefined>;
  upsertClubSettings(settings: InsertClubSettings): Promise<ClubSettings>;
}

export class DatabaseStorage implements IStorage {
  // User operations - mandatory for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    try {
      const user = await UserModel.findOne({ id });
      return user || undefined;
    } catch (error) {
      console.error('Error getting user:', error);
      return undefined;
    }
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    try {
      const user = await UserModel.findOneAndUpdate(
        { id: userData.id },
        { ...userData, updatedAt: new Date() },
        { upsert: true, new: true }
      );
      return user;
    } catch (error) {
      console.error('Error upserting user:', error);
      throw error;
    }
  }
  
  // Team operations
  async getTeams(): Promise<Team[]> {
    try {
      return await TeamModel.find().sort({ name: 1 });
    } catch (error) {
      console.error('Error getting teams:', error);
      return [];
    }
  }
  
  async getTeam(id: string): Promise<Team | undefined> {
    try {
      const team = await TeamModel.findById(id);
      return team || undefined;
    } catch (error) {
      console.error('Error getting team:', error);
      return undefined;
    }
  }
  
  async createTeam(team: InsertTeam): Promise<Team> {
    try {
      const newTeam = new TeamModel(team);
      return await newTeam.save();
    } catch (error) {
      console.error('Error creating team:', error);
      throw error;
    }
  }
  
  async updateTeam(id: string, team: Partial<InsertTeam>): Promise<Team | undefined> {
    try {
      const updatedTeam = await TeamModel.findByIdAndUpdate(
        id,
        { ...team, updatedAt: new Date() },
        { new: true }
      );
      return updatedTeam || undefined;
    } catch (error) {
      console.error('Error updating team:', error);
      return undefined;
    }
  }
  
  async deleteTeam(id: string): Promise<boolean> {
    try {
      const result = await TeamModel.findByIdAndDelete(id);
      return !!result;
    } catch (error) {
      console.error('Error deleting team:', error);
      return false;
    }
  }
  
  // Player operations
  async getPlayers(): Promise<Player[]> {
    try {
      return await PlayerModel.find().sort({ firstName: 1, lastName: 1 });
    } catch (error) {
      console.error('Error getting players:', error);
      return [];
    }
  }
  
  async getPlayersByTeam(teamId: string): Promise<Player[]> {
    try {
      return await PlayerModel.find({ teamId }).sort({ jerseyNumber: 1 });
    } catch (error) {
      console.error('Error getting players by team:', error);
      return [];
    }
  }
  
  async getPlayer(id: string): Promise<Player | undefined> {
    try {
      const player = await PlayerModel.findById(id);
      return player || undefined;
    } catch (error) {
      console.error('Error getting player:', error);
      return undefined;
    }
  }
  
  async createPlayer(player: InsertPlayer): Promise<Player> {
    try {
      const newPlayer = new PlayerModel(player);
      return await newPlayer.save();
    } catch (error) {
      console.error('Error creating player:', error);
      throw error;
    }
  }
  
  async updatePlayer(id: string, player: Partial<InsertPlayer>): Promise<Player | undefined> {
    try {
      const updatedPlayer = await PlayerModel.findByIdAndUpdate(
        id,
        { ...player, updatedAt: new Date() },
        { new: true }
      );
      return updatedPlayer || undefined;
    } catch (error) {
      console.error('Error updating player:', error);
      return undefined;
    }
  }
  
  async deletePlayer(id: string): Promise<boolean> {
    try {
      const result = await PlayerModel.findByIdAndDelete(id);
      return !!result;
    } catch (error) {
      console.error('Error deleting player:', error);
      return false;
    }
  }
  
  // Game operations
  async getGames(): Promise<Game[]> {
    try {
      return await GameModel.find().sort({ date: -1 });
    } catch (error) {
      console.error('Error getting games:', error);
      return [];
    }
  }
  
  async getUpcomingGames(): Promise<Game[]> {
    try {
      return await GameModel.find({ date: { $gte: new Date() } }).sort({ date: 1 });
    } catch (error) {
      console.error('Error getting upcoming games:', error);
      return [];
    }
  }
  
  async getGame(id: string): Promise<Game | undefined> {
    try {
      const game = await GameModel.findById(id);
      return game || undefined;
    } catch (error) {
      console.error('Error getting game:', error);
      return undefined;
    }
  }
  
  async createGame(game: InsertGame): Promise<Game> {
    try {
      const newGame = new GameModel(game);
      return await newGame.save();
    } catch (error) {
      console.error('Error creating game:', error);
      throw error;
    }
  }
  
  async updateGame(id: string, game: Partial<InsertGame>): Promise<Game | undefined> {
    try {
      const updatedGame = await GameModel.findByIdAndUpdate(
        id,
        { ...game, updatedAt: new Date() },
        { new: true }
      );
      return updatedGame || undefined;
    } catch (error) {
      console.error('Error updating game:', error);
      return undefined;
    }
  }
  
  async deleteGame(id: string): Promise<boolean> {
    try {
      const result = await GameModel.findByIdAndDelete(id);
      return !!result;
    } catch (error) {
      console.error('Error deleting game:', error);
      return false;
    }
  }
  
  // News operations
  async getNewsArticles(status?: string): Promise<NewsArticle[]> {
    try {
      const query = status ? { status } : {};
      return await NewsArticleModel.find(query).sort({ createdAt: -1 });
    } catch (error) {
      console.error('Error getting news articles:', error);
      return [];
    }
  }
  
  async getPublishedNews(): Promise<NewsArticle[]> {
    try {
      return await NewsArticleModel.find({ status: "published" }).sort({ publishedAt: -1 });
    } catch (error) {
      console.error('Error getting published news:', error);
      return [];
    }
  }
  
  async getNewsArticle(id: string): Promise<NewsArticle | undefined> {
    try {
      const article = await NewsArticleModel.findById(id);
      return article || undefined;
    } catch (error) {
      console.error('Error getting news article:', error);
      return undefined;
    }
  }
  
  async createNewsArticle(article: InsertNewsArticle): Promise<NewsArticle> {
    try {
      const newArticle = new NewsArticleModel(article);
      return await newArticle.save();
    } catch (error) {
      console.error('Error creating news article:', error);
      throw error;
    }
  }
  
  async updateNewsArticle(id: string, article: Partial<InsertNewsArticle>): Promise<NewsArticle | undefined> {
    try {
      const updateData: any = { ...article, updatedAt: new Date() };
      if (article.status === "published") {
        updateData.publishedAt = new Date();
      }
      
      const updatedArticle = await NewsArticleModel.findByIdAndUpdate(
        id,
        updateData,
        { new: true }
      );
      return updatedArticle || undefined;
    } catch (error) {
      console.error('Error updating news article:', error);
      return undefined;
    }
  }
  
  async deleteNewsArticle(id: string): Promise<boolean> {
    try {
      const result = await NewsArticleModel.findByIdAndDelete(id);
      return !!result;
    } catch (error) {
      console.error('Error deleting news article:', error);
      return false;
    }
  }
  
  // Contact operations
  async getContactMessages(): Promise<ContactMessage[]> {
    try {
      return await ContactMessageModel.find().sort({ createdAt: -1 });
    } catch (error) {
      console.error('Error getting contact messages:', error);
      return [];
    }
  }
  
  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    try {
      const newMessage = new ContactMessageModel(message);
      return await newMessage.save();
    } catch (error) {
      console.error('Error creating contact message:', error);
      throw error;
    }
  }
  
  async updateContactMessage(id: string, status: string): Promise<ContactMessage | undefined> {
    try {
      const updatedMessage = await ContactMessageModel.findByIdAndUpdate(
        id,
        { status, updatedAt: new Date() },
        { new: true }
      );
      return updatedMessage || undefined;
    } catch (error) {
      console.error('Error updating contact message:', error);
      return undefined;
    }
  }
  
  // Settings operations
  async getClubSettings(): Promise<ClubSettings | undefined> {
    try {
      const settings = await ClubSettingsModel.findOne();
      return settings || undefined;
    } catch (error) {
      console.error('Error getting club settings:', error);
      return undefined;
    }
  }
  
  async upsertClubSettings(settings: InsertClubSettings): Promise<ClubSettings> {
    try {
      const existing = await this.getClubSettings();
      
      if (existing) {
        return await ClubSettingsModel.findByIdAndUpdate(
          existing._id,
          { ...settings, updatedAt: new Date() },
          { new: true }
        ) as ClubSettings;
      } else {
        const newSettings = new ClubSettingsModel(settings);
        return await newSettings.save();
      }
    } catch (error) {
      console.error('Error upserting club settings:', error);
      throw error;
    }
  }
}

export const storage = new DatabaseStorage();