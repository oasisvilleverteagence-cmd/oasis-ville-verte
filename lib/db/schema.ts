import {
    pgTable,
    text,
    integer,
    bigint,
    boolean,
    jsonb,
    timestamp,
} from 'drizzle-orm/pg-core';
import type {
    MultilingualText,
    PropertyStatus,
    PropertyType,
    TransactionType,
} from '@/types/property';
import type { SiteSettings } from '@/types/site';

export const propertiesTable = pgTable('properties', {
    id: text('id').primaryKey(),
    reference: text('reference').notNull().unique(),
    title: jsonb('title').$type<MultilingualText>().notNull(),
    description: jsonb('description').$type<MultilingualText>().notNull(),
    transaction: text('transaction').$type<TransactionType>().notNull(),
    type: text('type').$type<PropertyType>().notNull(),
    price: bigint('price', { mode: 'number' }).notNull(),
    pricePeriod: text('price_period').$type<'month' | 'total'>(),
    surface: integer('surface').notNull(),
    landArea: integer('land_area'),
    bedrooms: integer('bedrooms').notNull().default(0),
    bathrooms: integer('bathrooms').notNull().default(0),
    floors: integer('floors'),
    yearBuilt: integer('year_built'),
    neighborhood: text('neighborhood').notNull(),
    city: text('city').notNull(),
    address: text('address'),
    coordinates: jsonb('coordinates').$type<{ lat: number; lng: number }>(),
    features: jsonb('features').$type<string[]>().notNull().default([]),
    photos: jsonb('photos').$type<string[]>().notNull().default([]),
    isExclusive: boolean('is_exclusive').notNull().default(false),
    isFeatured: boolean('is_featured').notNull().default(false),
    isNew: boolean('is_new').notNull().default(false),
    status: text('status').$type<PropertyStatus>().notNull().default('available'),
    virtualTourUrl: text('virtual_tour_url'),
    isDemo: boolean('is_demo').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const contactMessagesTable = pgTable('contact_messages', {
    id: text('id').primaryKey(),
    name: text('name').notNull(),
    phone: text('phone').notNull(),
    email: text('email').notNull(),
    projectType: text('project_type')
        .$type<'buy' | 'rent' | 'sell' | 'estimate' | 'other'>()
        .notNull(),
    message: text('message').notNull(),
    propertyReference: text('property_reference'),
    consent: boolean('consent').notNull().default(true),
    status: text('status').$type<'new' | 'contacted' | 'closed'>().notNull().default('new'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const estimationRequestsTable = pgTable('estimation_requests', {
    id: text('id').primaryKey(),
    propertyType: text('property_type')
        .$type<'villa' | 'apartment' | 'land' | 'commercial'>()
        .notNull(),
    transaction: text('transaction').$type<'sale' | 'rent'>().notNull(),
    surface: integer('surface').notNull(),
    landArea: integer('land_area'),
    city: text('city').notNull(),
    neighborhood: text('neighborhood').notNull(),
    bedrooms: integer('bedrooms').notNull().default(0),
    bathrooms: integer('bathrooms').notNull().default(0),
    condition: text('condition')
        .$type<'new' | 'excellent' | 'good' | 'to_refresh'>()
        .notNull(),
    features: jsonb('features').$type<string[]>().notNull().default([]),
    ownerName: text('owner_name').notNull(),
    ownerPhone: text('owner_phone').notNull(),
    ownerEmail: text('owner_email').notNull(),
    preferredContactTime: text('preferred_contact_time'),
    comments: text('comments'),
    status: text('status')
        .$type<'pending' | 'evaluated' | 'archived'>()
        .notNull()
        .default('pending'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const propertyInquiriesTable = pgTable('property_inquiries', {
    id: text('id').primaryKey(),
    propertyId: text('property_id').notNull(),
    propertyReference: text('property_reference').notNull(),
    propertyTitle: text('property_title').notNull(),
    name: text('name').notNull(),
    phone: text('phone').notNull(),
    email: text('email').notNull(),
    message: text('message').notNull(),
    visitRequested: boolean('visit_requested').notNull().default(true),
    preferredDate: text('preferred_date'),
    status: text('status').$type<'new' | 'scheduled' | 'closed'>().notNull().default('new'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const siteSettingsTable = pgTable('site_settings', {
    id: text('id').primaryKey(),
    settings: jsonb('settings').$type<SiteSettings>().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const adminUsersTable = pgTable('admin_users', {
    id: text('id').primaryKey(),
    username: text('username').notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    role: text('role').$type<'superadmin' | 'agent' | 'editor'>().notNull().default('superadmin'),
    name: text('name').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});