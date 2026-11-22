DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.tables
    WHERE table_schema = current_schema()
      AND table_name = 'AboutSection'
  ) THEN
    UPDATE "AboutSection"
    SET "content" = RTRIM(REPLACE(
      "content",
      ' For further information or enquiries regarding any of the projects featured, please feel free to contact me.',
      ''
    ))
    WHERE "content" LIKE '%please feel free to contact me%';
  END IF;
END $$;

DROP TABLE IF EXISTS "Profile";
