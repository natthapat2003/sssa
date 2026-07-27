-- PostgreSQL Database Schema for SSSA Platform

-- Drop existing tables if re-initializing
DROP TABLE IF EXISTS inquiries CASCADE;
DROP TABLE IF EXISTS custom_quotes CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS packages CASCADE;

-- 1. Packages Table (Pricing Tiers)
CREATE TABLE packages (
    id SERIAL PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    level_name VARCHAR(100) NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    duration_days INT NOT NULL,
    revisions_count INT NOT NULL,
    short_description TEXT NOT NULL,
    features JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Projects Table (Portfolio Showcase)
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    features JSONB NOT NULL,
    tech_stack JSONB NOT NULL,
    live_url VARCHAR(500),
    github_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Inquiries Table (Customer Contact Form Messages)
CREATE TABLE inquiries (
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(150) NOT NULL,
    contact_info VARCHAR(150) NOT NULL,
    package_name VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Custom Quotes Table (Price Estimator Quotes)
CREATE TABLE custom_quotes (
    id SERIAL PRIMARY KEY,
    base_type VARCHAR(150) NOT NULL,
    selected_addons JSONB NOT NULL,
    estimated_days INT NOT NULL,
    total_price NUMERIC(10, 2) NOT NULL,
    customer_name VARCHAR(150),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create Indexes for Fast Performance
CREATE INDEX idx_inquiries_status ON inquiries(status);
CREATE INDEX idx_packages_code ON packages(code);
