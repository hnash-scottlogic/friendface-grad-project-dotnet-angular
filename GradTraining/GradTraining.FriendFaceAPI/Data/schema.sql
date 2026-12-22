-- Creates the friendface database and its tables, matching the models in
-- GradTraining.FriendFaceAPI/Models. Run it once against an empty MySQL or MariaDB server:
--   mysql -uroot -p < schema.sql

CREATE DATABASE IF NOT EXISTS friendface
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE friendface;

CREATE TABLE users (
  id       INT         NOT NULL AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL,
  PRIMARY KEY (id)
);

CREATE TABLE posts (
  id        INT      NOT NULL AUTO_INCREMENT,
  author_id INT      NOT NULL,
  content   LONGTEXT NOT NULL,
  title     TEXT     DEFAULT NULL,
  -- Stored as text, e.g. '17/11/2026', not as a date type.
  date      TEXT     DEFAULT NULL,
  PRIMARY KEY (id),
  -- ON DELETE CASCADE: deleting a user also deletes all of their posts.
  -- DELETE /users/{id} relies on this.
  CONSTRAINT posts_users_fk FOREIGN KEY (author_id) REFERENCES users (id) ON DELETE CASCADE
);

-- If your posts table was created before the cascade was added, update it with:
--   ALTER TABLE posts
--     DROP FOREIGN KEY posts_users_fk,
--     ADD CONSTRAINT posts_users_fk FOREIGN KEY (author_id) REFERENCES users (id) ON DELETE CASCADE;
