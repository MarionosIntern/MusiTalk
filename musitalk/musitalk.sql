create table if not exists users(
  id              serial,
  username        varchar(50) unique not null,
  email           varchar(255) unique not null,
  password        text not null,
  created_at      timestamp not null default now(),
  primary key(id)
);

create table if not exists songs(
  spotify_id      varchar(32),
  title           text not null,
  artists         text not null,
  album           text,
  image_url       text,
  spotify_url     text,
  created_at      timestamp not null default now(),
  primary key(spotify_id)
);

create table if not exists liked_songs(
  user_id         int not null,
  song_id         varchar(32) not null,
  liked_at        timestamp not null default now(),
  primary key(user_id, song_id),
  foreign key(user_id) references users(id) on delete cascade,
  foreign key(song_id) references songs(spotify_id) on delete cascade
);

create table if not exists reviews(
  id             serial,
  user_id        int not null,
  song_id        varchar(32) not null, 
  rating         int not null check(rating between 1 and 5),
  comment        text  check(char_length(comment) <= 1000),
  created_at     timestamp  not null default now(),
  updated_at     timestamp  not null default now(),
  unique(user_id, song_id),
  primary key(id),
  foreign key(user_id) references users(id) on delete cascade,
  foreign key(song_id) references songs(spotify_id) on delete cascade
  );

create index if not exists idx_reviews_song on reviews(song_id);