# HabitPal (hermes-retest-03) Backend Handoff v1

## Architecture & Overview
HabitPal backend database schema for tracking user habits and daily/weekly check-ins. Designed for Supabase Postgres.

## Database Schema
- **habits**: Stores user habit definitions (`id`, `user_id`, `title`, `frequency`, `category`, `streak`, `created_at`).
- **check_ins**: Stores daily/weekly completion records (`id`, `habit_id`, `date`, `completed`, `created_at`, unique constraint on `(habit_id, date)`).
- **Indexes**: `idx_habits_user_id`, `idx_check_ins_habit_date`.

## Repository & Integration
- GitHub Repo: `https://github.com/MostafaEisam/hermes-retest-03`
- Supabase: Verified via read-only project listing.
