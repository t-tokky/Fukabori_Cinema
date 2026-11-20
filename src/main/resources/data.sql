INSERT INTO movie (title) VALUES ('アイアンマン');

INSERT INTO theory (
    title, 
    username, 
    movie_id, 
    content, 
    favorite_count, 
    is_spoiler
)
VALUES (
    'theory title',
    'theory user',
    1,
    'theory content',
    '10',
    TRUE
);

INSERT INTO comment (theory_id, username, content)
VALUES (1, 'comment user', 'comment content');
