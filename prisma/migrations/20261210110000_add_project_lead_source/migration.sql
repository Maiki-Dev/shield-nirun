-- Add PROJECT value to LeadSource enum for the /projects web order form
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_enum
    WHERE enumlabel = 'PROJECT'
      AND enumtypid = (SELECT oid FROM pg_type WHERE typname = 'LeadSource')
  ) THEN
    ALTER TYPE "LeadSource" ADD VALUE 'PROJECT';
  END IF;
END $$;
