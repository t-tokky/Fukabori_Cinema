INSERT INTO movie (title) VALUES ('アイアンマン');
INSERT INTO movie (title) VALUES ('インターステラー');
INSERT INTO movie (title) VALUES ('アクアマン');
INSERT INTO movie (title) VALUES ('もののけ姫');

INSERT INTO theory (
    title,
    username,
    movie_id,
    content,
    favorite_count,
    is_spoiler
)
VALUES (
    'theory title1',
    'theory user1',
    1,
    'theory content1',
    1,
    TRUE
);

INSERT INTO theory (
    title,
    username,
    movie_id,
    content,
    favorite_count,
    is_spoiler
)
VALUES (
    'theory title2',
    'theory user2',
    2,
    'theory content2',
    20,
    FALSE
);

INSERT INTO theory (
    title,
    username,
    movie_id,
    content,
    favorite_count,
    is_spoiler
)
VALUES (
    'theory title3',
    'theory user3',
    3,
    'theory content3',
    15,
    TRUE
);

INSERT INTO theory (
    title,
    username,
    movie_id,
    content,
    favorite_count,
    is_spoiler
)
VALUES (
    'theory title4',
    'theory user4',
    1,
    'theory content4',
    12,
    FALSE
);

INSERT INTO comment (theory_id, username, content)
VALUES (1, 'comment user', 'comment content');
INSERT INTO comment (theory_id, username, content)
VALUES (2, 'comment user2', 'comment content2');
INSERT INTO comment (theory_id, username, content)
VALUES (4, 'comment user4', 'comment content4');
INSERT INTO comment (theory_id, username, content)
VALUES (1, 'comment user5', 'comment content5');
