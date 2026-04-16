
-- Change status from enum to text to support dynamic Excel values
ALTER TABLE public.projects 
  ALTER COLUMN status TYPE text USING status::text;

-- Set default for status
ALTER TABLE public.projects 
  ALTER COLUMN status SET DEFAULT 'Not Started';

-- Add new columns from Excel
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS dev_number text;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS category text;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS customer_name text;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS scope text;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS risk_classification text;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS project_owner text;
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS remarks text;

-- Drop the enum type since we no longer need it
DROP TYPE IF EXISTS public.project_status;
