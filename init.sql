CREATE DATABASE IF NOT EXISTS school_db;
USE school_db;

CREATE TABLE IF NOT EXISTS schools (
  id         INT           NOT NULL AUTO_INCREMENT,
  name       VARCHAR(255)  NOT NULL,
  address    VARCHAR(500)  NOT NULL,
  latitude   FLOAT         NOT NULL,
  longitude  FLOAT         NOT NULL,
  created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

-- Optional: seed data for testing
INSERT INTO schools (name, address, latitude, longitude) VALUES
  ('Delhi Public School',      'Sector 45, Gurgaon, Haryana',       28.4744, 77.0966),
  ('Ryan International School','Malad West, Mumbai, Maharashtra',   19.1872, 72.8481),
  ('Kendriya Vidyalaya',       'IIT Campus, Powai, Mumbai',         19.1335, 72.9129),
  ('St. Xavier High School',   'Fort, Mumbai, Maharashtra',         18.9322, 72.8316),
  ('The Cathedral School',     'Fort, Mumbai, Maharashtra',         18.9360, 72.8357);
