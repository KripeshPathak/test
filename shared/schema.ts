import mongoose, { Schema, Document } from 'mongoose';
import { z } from "zod";

// Session interface - for authentication sessions
export interface ISession extends Document {
  sid: string;
  sess: any;
  expire: Date;
}

export const sessionSchema = new Schema<ISession>({
  sid: { type: String, required: true, unique: true },
  sess: { type: Schema.Types.Mixed, required: true },
  expire: { type: Date, required: true, index: true },
});

export const SessionModel = mongoose.model<ISession>('Session', sessionSchema);

// User interface - for authentication
export interface IUser extends Document {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const userSchema = new Schema<IUser>({
  id: { type: String, required: true, unique: true },
  email: { type: String, unique: true, sparse: true },
  firstName: String,
  lastName: String,
  profileImageUrl: String,
}, {
  timestamps: true
});

export const UserModel = mongoose.model<IUser>('User', userSchema);

// Team interface
export interface ITeam extends Document {
  _id: string;
  name: string;
  description?: string;
  ageGroup: string;
  division?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const teamSchema = new Schema<ITeam>({
  name: { type: String, required: true },
  description: String,
  ageGroup: { type: String, required: true },
  division: String,
}, {
  timestamps: true
});

export const TeamModel = mongoose.model<ITeam>('Team', teamSchema);

// Player interface
export interface IPlayer extends Document {
  _id: string;
  teamId?: string;
  firstName: string;
  lastName: string;
  email?: string;
  position: string;
  jerseyNumber?: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export const playerSchema = new Schema<IPlayer>({
  teamId: { type: String, ref: 'Team' },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: String,
  position: { type: String, required: true },
  jerseyNumber: Number,
  status: { type: String, default: 'active' },
}, {
  timestamps: true
});

export const PlayerModel = mongoose.model<IPlayer>('Player', playerSchema);

// Game interface
export interface IGame extends Document {
  _id: string;
  teamId?: string;
  opponent: string;
  date: Date;
  venue: string;
  isHome: boolean;
  gameType: string;
  result?: string;
  ourScore?: number;
  opponentScore?: number;
  createdAt: Date;
  updatedAt: Date;
}

export const gameSchema = new Schema<IGame>({
  teamId: { type: String, ref: 'Team' },
  opponent: { type: String, required: true },
  date: { type: Date, required: true },
  venue: { type: String, required: true },
  isHome: { type: Boolean, default: true },
  gameType: { type: String, default: 'regular' },
  result: String, // win, loss, pending
  ourScore: Number,
  opponentScore: Number,
}, {
  timestamps: true
});

export const GameModel = mongoose.model<IGame>('Game', gameSchema);

// News Article interface
export interface INewsArticle extends Document {
  _id: string;
  title: string;
  content: string;
  excerpt?: string;
  category: string;
  status: string;
  authorId?: string;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const newsArticleSchema = new Schema<INewsArticle>({
  title: { type: String, required: true },
  content: { type: String, required: true },
  excerpt: String,
  category: { type: String, required: true },
  status: { type: String, default: 'draft' },
  authorId: { type: String, ref: 'User' },
  publishedAt: Date,
}, {
  timestamps: true
});

export const NewsArticleModel = mongoose.model<INewsArticle>('NewsArticle', newsArticleSchema);

// Contact Message interface
export interface IContactMessage extends Document {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  interest?: string;
  message: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export const contactMessageSchema = new Schema<IContactMessage>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  interest: String,
  message: { type: String, required: true },
  status: { type: String, default: 'new' },
}, {
  timestamps: true
});

export const ContactMessageModel = mongoose.model<IContactMessage>('ContactMessage', contactMessageSchema);

// Club Settings interface
export interface IClubSettings extends Document {
  _id: string;
  clubName: string;
  tagline?: string;
  description?: string;
  phone?: string;
  email?: string;
  address?: string;
  updatedAt: Date;
}

export const clubSettingsSchema = new Schema<IClubSettings>({
  clubName: { type: String, required: true },
  tagline: String,
  description: String,
  phone: String,
  email: String,
  address: String,
}, {
  timestamps: { createdAt: false, updatedAt: true }
});

export const ClubSettingsModel = mongoose.model<IClubSettings>('ClubSettings', clubSettingsSchema);

// Validation schemas using Zod
export const insertTeamSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  ageGroup: z.string(),
  division: z.string().optional(),
});

export const insertPlayerSchema = z.object({
  teamId: z.string().optional(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().optional(),
  position: z.string(),
  jerseyNumber: z.number().optional(),
  status: z.string().optional(),
});

export const insertGameSchema = z.object({
  teamId: z.string().optional(),
  opponent: z.string(),
  date: z.string().transform((str) => new Date(str)),
  venue: z.string(),
  isHome: z.boolean().optional(),
  gameType: z.string().optional(),
  result: z.string().optional(),
  ourScore: z.number().optional(),
  opponentScore: z.number().optional(),
});

export const insertNewsArticleSchema = z.object({
  title: z.string(),
  content: z.string(),
  excerpt: z.string().optional(),
  category: z.string(),
  status: z.string().optional(),
  authorId: z.string().optional(),
});

export const insertContactMessageSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  interest: z.string().optional(),
  message: z.string(),
});

export const insertClubSettingsSchema = z.object({
  clubName: z.string(),
  tagline: z.string().optional(),
  description: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  address: z.string().optional(),
});

// Type exports for use in storage layer
export type UpsertUser = {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
};
export type User = IUser;
export type Team = ITeam;
export type InsertTeam = z.infer<typeof insertTeamSchema>;
export type Player = IPlayer;
export type InsertPlayer = z.infer<typeof insertPlayerSchema>;
export type Game = IGame;
export type InsertGame = z.infer<typeof insertGameSchema>;
export type NewsArticle = INewsArticle;
export type InsertNewsArticle = z.infer<typeof insertNewsArticleSchema>;
export type ContactMessage = IContactMessage;
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type ClubSettings = IClubSettings;
export type InsertClubSettings = z.infer<typeof insertClubSettingsSchema>;