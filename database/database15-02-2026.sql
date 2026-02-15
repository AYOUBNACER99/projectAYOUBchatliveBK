/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: atars
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `atars` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `path` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 69 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: back
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `back` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `path` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 103 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: band
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `band` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name_band` varchar(255) DEFAULT NULL,
  `type` varchar(255) DEFAULT NULL,
  `reponse` varchar(255) DEFAULT NULL,
  `device` varchar(255) DEFAULT NULL,
  `ip` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `country` varchar(2) DEFAULT NULL,
  `date` varchar(255) DEFAULT 'دائم',
  `created` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: bars
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `bars` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `bcc` text DEFAULT '',
  `likes` text DEFAULT '',
  `bg` varchar(255) DEFAULT NULL,
  `copic` varchar(255) DEFAULT NULL,
  `ucol` varchar(255) DEFAULT NULL,
  `mcol` varchar(255) DEFAULT NULL,
  `bid` varchar(255) DEFAULT NULL,
  `owner` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT NULL,
  `pic` varchar(255) DEFAULT NULL,
  `data` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: bots
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `bots` (
  `idreg` int(11) NOT NULL AUTO_INCREMENT,
  `msg` varchar(255) DEFAULT '(عضو جديد)',
  `pic` varchar(255) DEFAULT 'pic.png',
  `power` varchar(255) DEFAULT '',
  `country` varchar(255) DEFAULT '',
  `room` varchar(255) DEFAULT '',
  `ip` varchar(255) DEFAULT '',
  `id` varchar(255) DEFAULT '',
  `stat` int(11) DEFAULT 0,
  `likebot` int(11) DEFAULT 0,
  `timestart` int(11) DEFAULT 0,
  `timestop` int(11) DEFAULT 0,
  `autostart` int(11) DEFAULT 0,
  `bg` varchar(255) DEFAULT '#FFFFFF',
  `mcol` varchar(255) DEFAULT '#000000',
  `ucol` varchar(255) DEFAULT '#000000',
  `topic` varchar(255) DEFAULT '',
  PRIMARY KEY (`idreg`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: bsb
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `bsb` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `browsers` text DEFAULT '',
  `systems` varchar(255) DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: cuts
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `cuts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `msg` varchar(255) DEFAULT NULL,
  `reponse` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: dro3s
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `dro3s` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `path` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 158 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: emos
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `emos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `type` varchar(255) DEFAULT NULL,
  `path` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 94 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: histletter
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `histletter` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `ip` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `v` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: intromsg
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `intromsg` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category` varchar(255) DEFAULT NULL,
  `adresse` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: logs
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `logs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `state` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `ip` varchar(255) DEFAULT NULL,
  `country` varchar(255) DEFAULT NULL,
  `device` varchar(255) DEFAULT NULL,
  `isin` varchar(255) DEFAULT NULL,
  `date` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: msgtletter
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `msgtletter` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `v` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `topic2` varchar(255) DEFAULT NULL,
  `joinuser` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: names
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `names` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `device` varchar(255) DEFAULT NULL,
  `ip` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: nonames
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `nonames` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: notext
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `notext` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `type` varchar(255) DEFAULT NULL,
  `path` varchar(255) DEFAULT NULL,
  `v` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: powers
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `powers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) DEFAULT NULL,
  `powers` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: rooms
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `rooms` (
  `idroom` int(11) NOT NULL AUTO_INCREMENT,
  `about` varchar(255) DEFAULT NULL,
  `user` varchar(255) DEFAULT NULL,
  `pass` varchar(255) DEFAULT NULL,
  `id` varchar(255) DEFAULT NULL,
  `owner` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `color` varchar(255) DEFAULT NULL,
  `colorpicroom` varchar(255) DEFAULT NULL,
  `colormsgroom` varchar(255) DEFAULT NULL,
  `baccolor` varchar(255) DEFAULT NULL,
  `pic` varchar(255) DEFAULT NULL,
  `backroom` varchar(255) DEFAULT NULL,
  `bordroom` varchar(255) DEFAULT NULL,
  `banroom` varchar(255) DEFAULT NULL,
  `rmli` int(11) DEFAULT 0,
  `welcome` varchar(255) DEFAULT NULL,
  `broadcast` tinyint(1) DEFAULT 0,
  `nohide` tinyint(1) DEFAULT 0,
  `camera` tinyint(1) DEFAULT 0,
  `deleted` tinyint(1) DEFAULT 0,
  `needpass` tinyint(1) DEFAULT 0,
  `max` int(11) DEFAULT 0,
  `has` int(11) DEFAULT 1,
  `created` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`idroom`)
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: settings
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `settings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `logo` varchar(255) DEFAULT 'logo.png',
  `roompic` varchar(255) DEFAULT 'room.png',
  `sitepic` varchar(255) DEFAULT 'site.png',
  `userpic` varchar(255) DEFAULT 'user.png',
  `bg` varchar(255) DEFAULT '8f8589',
  `background` varchar(255) DEFAULT 'FFFFFF',
  `buttons` varchar(255) DEFAULT '8f8589',
  `hostname` varchar(255) DEFAULT NULL,
  `register` tinyint(1) DEFAULT 0,
  `gust` tinyint(1) DEFAULT 0,
  `bars` tinyint(1) DEFAULT 0,
  `replaybc` tinyint(1) DEFAULT 0,
  `likebc` tinyint(1) DEFAULT 1,
  `vpn` tinyint(1) DEFAULT 0,
  `datafinish` datetime DEFAULT current_timestamp(),
  `maxrep` int(11) DEFAULT 10,
  `maxlogin` int(11) DEFAULT 3,
  `maxek` int(11) DEFAULT 3,
  `callmic` tinyint(1) DEFAULT 0,
  `callsot` tinyint(1) DEFAULT 0,
  `showsto` tinyint(1) DEFAULT 0,
  `showtop` tinyint(1) DEFAULT 0,
  `showyot` tinyint(1) DEFAULT 0,
  `room` varchar(255) DEFAULT NULL,
  `script` varchar(255) DEFAULT 'script.txt',
  `maxdaymsg` int(11) DEFAULT 3,
  `maxlikeroom` int(11) DEFAULT 0,
  `maxlikebc` int(11) DEFAULT 100,
  `maxuploadfile` int(11) DEFAULT 100,
  `bctime` int(11) DEFAULT 0,
  `maxlikename` int(11) DEFAULT 10,
  `maxlikepic` int(11) DEFAULT 10,
  `maxlikeyot` int(11) DEFAULT 10,
  `maxlikecover` int(11) DEFAULT 10,
  `maxlikecam` int(11) DEFAULT 2000,
  `maxlikemic` int(11) DEFAULT 2000,
  `maxlikestory` int(11) DEFAULT 2000,
  `maxlikepm` int(11) DEFAULT 50,
  `maxlikealert` int(11) DEFAULT 50,
  `maxlikesendpicpm` int(11) DEFAULT 100,
  `lengthroom` int(11) DEFAULT 255,
  `lengthpm` int(11) DEFAULT 255,
  `lengthbc` int(11) DEFAULT 255,
  `registermin` int(11) DEFAULT 5,
  `gustmin` int(11) DEFAULT 5,
  `replay` tinyint(1) DEFAULT 0,
  `isbanner` tinyint(1) DEFAULT 0,
  `reconnect` tinyint(1) DEFAULT 0,
  `offline` tinyint(1) DEFAULT 0,
  `banner` varchar(255) DEFAULT 'banner.png',
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: sicos
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `sicos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `path` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 187 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: stats
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `stats` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `state` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `room` varchar(255) DEFAULT NULL,
  `ip` varchar(255) DEFAULT NULL,
  `time` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: story
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `story` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `owner` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `pic` varchar(255) DEFAULT NULL,
  `views` text DEFAULT '',
  `type` varchar(255) DEFAULT NULL,
  `time` int(11) DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL,
  `date` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: sub
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `sub` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sub` varchar(255) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `timestart` varchar(255) DEFAULT NULL,
  `timefinish` varchar(255) DEFAULT NULL,
  `timeis` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# SCHEMA DUMP FOR TABLE: users
# ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `users` (
  `idreg` int(11) NOT NULL AUTO_INCREMENT,
  `bg` varchar(255) DEFAULT '#FFFFFF',
  `copic` varchar(255) DEFAULT '#FFFFFF',
  `mscol` varchar(255) DEFAULT '#000000',
  `mcol` varchar(255) DEFAULT '#000000',
  `ucol` varchar(255) DEFAULT '#000000',
  `evaluation` int(11) DEFAULT 0,
  `ico` varchar(255) DEFAULT '',
  `ip` varchar(255) DEFAULT '',
  `device` varchar(255) DEFAULT '',
  `id` varchar(255) DEFAULT NULL,
  `lid` varchar(255) DEFAULT NULL,
  `uid` varchar(255) DEFAULT NULL,
  `msg` varchar(255) DEFAULT '(عضو جديد)',
  `youtube` varchar(255) DEFAULT '',
  `pic` varchar(255) DEFAULT 'site/pic.png',
  `power` varchar(255) DEFAULT '',
  `atar` varchar(255) DEFAULT '',
  `back` varchar(255) DEFAULT '',
  `rep` bigint(20) DEFAULT 0,
  `topic` varchar(255) NOT NULL,
  `username` text DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `loginG` tinyint(1) DEFAULT 0,
  `loginG2` tinyint(1) DEFAULT 0,
  `loginG3` tinyint(1) DEFAULT 0,
  `muted` tinyint(1) DEFAULT 0,
  `verification` int(11) DEFAULT 0,
  `ifedit` int(11) DEFAULT 0,
  `lastssen` text DEFAULT NULL,
  `joinuser` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`idreg`)
) ENGINE = InnoDB AUTO_INCREMENT = 3 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: atars
# ------------------------------------------------------------

INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (1, '.trashed-1768363824-40.gif');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (2, '.trashed-1768363825-33.gif');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (3, '.trashed-1768363826-18.gif');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (4, '.trashed-1768363828-50.gif');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (5, '.trashed-1768372325-12.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (6, '.trashed-1768372325-13.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (7, '.trashed-1768372325-16.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (8, '.trashed-1768372325-21.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (9, '.trashed-1768372325-23.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (10, '.trashed-1768372325-25.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (11, '.trashed-1768372325-26.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (12, '.trashed-1768372325-27.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (13, '.trashed-1768372325-35.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (14, '.trashed-1768372325-38.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (15, '.trashed-1768372325-4.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (16, '.trashed-1768372325-5.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (17, '.trashed-1768562712-12.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (18, '.trashed-1768562712-13.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (19, '.trashed-1768562712-16.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (20, '.trashed-1768562712-18.gif');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (21, '.trashed-1768562712-21.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (22, '.trashed-1768562712-23.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (23, '.trashed-1768562712-25.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (24, '.trashed-1768562712-26.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (25, '.trashed-1768562712-27.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (26, '.trashed-1768562712-33.gif');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (27, '.trashed-1768562712-35.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (28, '.trashed-1768562712-38.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (29, '.trashed-1768562712-4.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (30, '.trashed-1768562712-40.gif');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (31, '.trashed-1768562712-5.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (32, '.trashed-1768562712-50.gif');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (33, '.trashed-1768562713-1765834317046.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (34, '.trashed-1768562713-1765834325848.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (35, '.trashed-1768562713-1765834558538.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (36, '.trashed-1768562713-1765834568226.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (37, '.trashed-1768562713-1765834577042.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (38, '.trashed-1768562713-1765834584706.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (39, '.trashed-1768562713-1765834595048.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (40, '.trashed-1768562713-1765834858615.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (41, '.trashed-1768562713-1765834863328.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (42, '.trashed-1768562713-1765834869440.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (43, '.trashed-1768562713-1765834875123.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (44, '.trashed-1768562713-1765834881162.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (45, '.trashed-1768562713-1765834892661.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (46, '.trashed-1768562713-1765835358546.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (47, '12.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (48, '13.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (49, '16.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (50, '1765834558538.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (51, '1765834577042.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (52, '1765834595048.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (53, '1765834863328.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (54, '1765834875123.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (55, '1765834892661.jpg');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (56, '18.gif');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (57, '21.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (58, '23.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (59, '25.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (60, '26.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (61, '27.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (62, '33.gif');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (63, '35.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (64, '38.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (65, '4.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (66, '40.gif');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (67, '5.png');
INSERT INTO
  `atars` (`id`, `path`)
VALUES
  (68, '50.gif');

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: back
# ------------------------------------------------------------

INSERT INTO
  `back` (`id`, `path`)
VALUES
  (1, '.trashed-1768363823-1755983546179.gif');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (2, '.trashed-1768363823-40.gif');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (3, '.trashed-1768363824-28.jpg');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (4, '.trashed-1768363824-36.gif');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (5, '.trashed-1768363824-46.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (6, '.trashed-1768372325-1.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (7, '.trashed-1768372325-11.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (8, '.trashed-1768372325-15.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (9, '.trashed-1768372325-16.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (10, '.trashed-1768372325-17.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (11, '.trashed-1768372325-18.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (12, '.trashed-1768372325-19.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (13, '.trashed-1768372325-2.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (14, '.trashed-1768372325-20.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (15, '.trashed-1768372325-27.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (16, '.trashed-1768372325-29.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (17, '.trashed-1768372325-3.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (18, '.trashed-1768372325-30.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (19, '.trashed-1768372325-31.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (20, '.trashed-1768372325-32.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (21, '.trashed-1768372325-33.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (22, '.trashed-1768372325-35.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (23, '.trashed-1768372325-37.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (24, '.trashed-1768372325-38.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (25, '.trashed-1768372325-39.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (26, '.trashed-1768372325-4.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (27, '.trashed-1768372325-44.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (28, '.trashed-1768372325-45.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (29, '.trashed-1768372325-5.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (30, '.trashed-1768372325-6.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (31, '.trashed-1768372325-7.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (32, '.trashed-1768372325-8.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (33, '.trashed-1768372325-9.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (34, '.trashed-1768372331-41.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (35, '.trashed-1768562711-15.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (36, '.trashed-1768562711-17.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (37, '.trashed-1768562711-27.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (38, '.trashed-1768562711-30.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (39, '.trashed-1768562711-32.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (40, '.trashed-1768562711-35.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (41, '.trashed-1768562711-39.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (42, '.trashed-1768562711-44.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (43, '.trashed-1768562712-1.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (44, '.trashed-1768562712-11.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (45, '.trashed-1768562712-16.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (46, '.trashed-1768562712-1755983546179.gif');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (47, '.trashed-1768562712-18.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (48, '.trashed-1768562712-19.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (49, '.trashed-1768562712-2.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (50, '.trashed-1768562712-20.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (51, '.trashed-1768562712-28.jpg');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (52, '.trashed-1768562712-29.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (53, '.trashed-1768562712-3.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (54, '.trashed-1768562712-31.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (55, '.trashed-1768562712-33.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (56, '.trashed-1768562712-36.gif');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (57, '.trashed-1768562712-37.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (58, '.trashed-1768562712-38.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (59, '.trashed-1768562712-4.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (60, '.trashed-1768562712-40.gif');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (61, '.trashed-1768562712-41.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (62, '.trashed-1768562712-45.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (63, '.trashed-1768562712-46.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (64, '.trashed-1768562712-5.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (65, '.trashed-1768562712-6.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (66, '.trashed-1768562712-7.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (67, '.trashed-1768562712-8.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (68, '.trashed-1768562712-9.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (69, '1.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (70, '11.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (71, '15.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (72, '16.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (73, '17.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (74, '1755983546179.gif');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (75, '18.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (76, '19.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (77, '2.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (78, '20.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (79, '27.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (80, '28.jpg');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (81, '29.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (82, '3.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (83, '30.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (84, '31.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (85, '32.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (86, '33.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (87, '35.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (88, '36.gif');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (89, '37.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (90, '38.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (91, '39.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (92, '4.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (93, '40.gif');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (94, '41.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (95, '44.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (96, '45.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (97, '46.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (98, '5.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (99, '6.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (100, '7.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (101, '8.png');
INSERT INTO
  `back` (`id`, `path`)
VALUES
  (102, '9.png');

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: band
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: bars
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: bots
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: bsb
# ------------------------------------------------------------

INSERT INTO
  `bsb` (`id`, `browsers`, `systems`)
VALUES
  (
    1,
    '{\"browser1\":false,\"browser2\":false,\"browser3\":false,\"browser4\":false,\"browser5\":false,\"browser6\":false,\"browser7\":false,\"browser8\":false,\"browser9\":true}',
    '{\"system1\":false,\"system2\":false,\"system3\":false,\"system4\":false,\"system5\":false,\"system6\":false,\"system7\":true}'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: cuts
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: dro3s
# ------------------------------------------------------------

INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (1, '.trashed-1768363826-1765757025003.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (2, '.trashed-1768562712-1765757025003.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (3, '.trashed-1768562712-1765835140986.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (4, '.trashed-1768562712-1765835881517.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (5, '.trashed-1768562712-1765835898258.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (6, '.trashed-1768562712-1765835906915.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (7, '.trashed-1768562712-1765835922897.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (8, '.trashed-1768562712-1765835933915.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (9, '.trashed-1768562712-1765835946212.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (10, '.trashed-1768562712-1765835955797.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (11, '.trashed-1768562712-1765835965841.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (12, '.trashed-1768562712-1765835981562.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (13, '.trashed-1768562712-1765835992904.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (14, '.trashed-1768562712-1765836003811.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (15, '.trashed-1768562712-1765836036495.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (16, '.trashed-1768562712-1765836045060.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (17, '.trashed-1768562712-1765836060450.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (18, '.trashed-1768562712-1765836076628.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (19, '.trashed-1768562712-1765836089706.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (20, '.trashed-1768562712-1765836127504.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (21, '.trashed-1768562712-1765836137414.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (22, '.trashed-1768562712-1765836147166.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (23, '.trashed-1768562712-1765882724580.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (24, '.trashed-1768562712-1765882739403.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (25, '.trashed-1768562712-1765882757142.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (26, '.trashed-1768562712-1765882776109.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (27, '.trashed-1768562712-1765882789932.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (28, '.trashed-1768562712-1765882805834.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (29, '.trashed-1768562712-1765882827194.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (30, '.trashed-1768562712-1765882846187.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (31, '.trashed-1768562712-1765882864481.jpg');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (32, '.trashed-1768562712-1765882876910.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (33, '.trashed-1768562712-1765882897118.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (34, '.trashed-1768562712-1765882914224.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (35, '.trashed-1768562712-1765882925526.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (36, '.trashed-1768562712-1765882941197.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (37, '.trashed-1768562712-1765882955359.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (38, '.trashed-1768562712-1765882975915.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (39, '.trashed-1768562712-1765882992028.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (40, '.trashed-1768562712-1765883004753.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (41, '.trashed-1768562712-1765883019337.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (42, '.trashed-1768562712-1765883034435.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (43, '.trashed-1768562712-1765883046170.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (44, '.trashed-1768562712-1765883058710.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (45, '.trashed-1768562712-1765883072357.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (46, '.trashed-1768562712-1765883088461.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (47, '.trashed-1768562712-1765883103645.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (48, '.trashed-1768562712-1765883117365.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (49, '.trashed-1768562712-1765883128783.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (50, '.trashed-1768562712-1765883143493.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (51, '.trashed-1768562712-1765883157551.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (52, '.trashed-1768562712-1765883174365.jpg');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (53, '.trashed-1768562712-1765883188732.jpg');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (54, '1765757025003.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (55, '1765835140986.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (56, '1765835881517.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (57, '1765835898258.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (58, '1765835906915.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (59, '1765835922897.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (60, '1765835933915.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (61, '1765835946212.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (62, '1765835955797.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (63, '1765835965841.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (64, '1765835981562.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (65, '1765835992904.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (66, '1765836003811.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (67, '1765836036495.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (68, '1765836045060.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (69, '1765836060450.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (70, '1765836076628.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (71, '1765836089706.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (72, '1765836127504.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (73, '1765836137414.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (74, '1765836147166.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (75, '1765882724580.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (76, '1765882739403.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (77, '1765882757142.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (78, '1765882776109.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (79, '1765882789932.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (80, '1765882805834.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (81, '1765882827194.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (82, '1765882846187.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (83, '1765882864481.jpg');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (84, '1765882876910.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (85, '1765882897118.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (86, '1765882914224.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (87, '1765882925526.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (88, '1765882941197.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (89, '1765882955359.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (90, '1765882975915.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (91, '1765882992028.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (92, '1765883004753.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (93, '1765883019337.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (94, '1765883034435.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (95, '1765883046170.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (96, '1765883058710.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (97, '1765883072357.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (98, '1765883088461.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (99, '1765883103645.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (100, '1765883117365.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (101, '1765883128783.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (102, '1765883143493.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (103, '1765883157551.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (104, '1765883174365.jpg');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (105, '1765883188732.jpg');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (106, '1765920439753.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (107, '1765920450466.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (108, '1765920471277.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (109, '1765920483789.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (110, '1765920500177.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (111, '1765920528524.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (112, '1765920551960.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (113, '1765920562519.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (114, '1765920588953.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (115, '1765920602654.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (116, '1765920631081.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (117, '1765920644246.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (118, '1765920663978.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (119, '1765920680154.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (120, '1765920695992.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (121, '1765920708850.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (122, '1765920717680.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (123, '1765920732416.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (124, '1765920742041.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (125, '1765920752498.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (126, '1765920773438.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (127, '1765920791275.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (128, '1765920802740.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (129, '1765920814676.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (130, '1765920834241.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (131, '1765920846085.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (132, '1765920859903.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (133, '1765920880029.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (134, '1765920948331.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (135, '1765922704050.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (136, '1765922710960.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (137, '1765922718128.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (138, '1765922725785.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (139, '1765922731695.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (140, '1765922739324.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (141, '1765922755787.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (142, '1765922763364.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (143, '1765922792093.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (144, '1765922803541.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (145, '1765922815253.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (146, '1765922825901.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (147, '1765922843041.jpg');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (148, '1765922853762.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (149, '1765922868190.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (150, '1765922886930.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (151, '1765922918726.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (152, '1765922939838.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (153, '1765923126996.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (154, '1765923134708.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (155, '1765923207393.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (156, '1765923245236.gif');
INSERT INTO
  `dro3s` (`id`, `path`)
VALUES
  (157, '1765923329843.gif');

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: emos
# ------------------------------------------------------------

INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (1, '1', '.trashed-1768562712-1765832746690.jpg');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (2, '2', '.trashed-1768562712-1765832754167.jpg');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (3, '3', '.trashed-1768562712-1765832761615.jpg');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (4, '4', '.trashed-1768562712-1765835104413.jpg');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (5, '5', '.trashed-1768562712-1765836636965.jpg');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (6, '6', '.trashed-1768562712-1765836647895.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (7, '7', '.trashed-1768562712-1765836657273.jpg');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (8, '8', '1765969582299.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (9, '9', '1765969583605.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (10, '10', '1765969585965.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (11, '11', '1765969588991.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (12, '12', '1765969589476.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (13, '13', '1765969593489.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (14, '14', '1765969602883.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (15, '15', '1765969603985.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (16, '16', '1765969613054.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (17, '17', '1765969617728.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (18, '18', '1765969626108.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (19, '19', '1765969630735.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (20, '20', '1765969634455.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (21, '21', '1765969791348.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (22, '22', '1765969807959.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (23, '23', '1765969814858.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (24, '24', '1765969819100.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (25, '25', '1765969825603.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (26, '26', '1765969829440.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (27, '27', '1765969833544.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (28, '28', '1765969838883.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (29, '29', '1765969848469.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (30, '30', '1765969856176.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (31, '31', '1765969863559.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (32, '32', '1765969869268.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (33, '33', '1765969873244.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (34, '34', '1765969877164.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (35, '35', '1765969880819.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (36, '36', '1765969885376.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (37, '37', '1765969889934.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (38, '38', '1765969894109.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (39, '39', '1765969899134.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (40, '40', '1765969906670.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (41, '41', '1765969910825.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (42, '42', '1765969915298.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (43, '43', '1765969924132.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (44, '44', '1765969929940.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (45, '45', '1765969936310.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (46, '46', '1765969940999.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (47, '47', '1765969945499.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (48, '48', '1765969950163.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (49, '49', '1765969956995.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (50, '50', '1765969961833.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (51, '51', '1765969966816.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (52, '52', '1765969973837.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (53, '53', '1765969978873.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (54, '54', '1765969983775.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (55, '55', '1765969990314.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (56, '56', '1765969995570.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (57, '57', '1765970000063.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (58, '58', '1765970004736.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (59, '59', '1765970009955.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (60, '60', '1765970014571.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (61, '61', '1765970019740.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (62, '62', '1765970026548.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (63, '63', '1765970031538.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (64, '64', '1765970036666.jpg');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (65, '65', '1765970040839.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (66, '66', '1765970046055.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (67, '67', '1765970052840.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (68, '68', '1765970057237.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (69, '69', '1765970063130.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (70, '70', '1765970067688.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (71, '71', '1765970071995.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (72, '72', '1765970077388.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (73, '73', '1765970086261.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (74, '74', '1765970096528.jpg');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (75, '75', '1765970104671.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (76, '76', '1765970110144.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (77, '77', '1765970114635.jpg');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (78, '78', '1765970120218.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (79, '79', '1765970129843.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (80, '80', '1765970136854.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (81, '81', '1765970144458.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (82, '82', '1765970149593.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (83, '83', '1765970155583.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (84, '84', '1765970164013.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (85, '85', '1765970176596.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (86, '86', '1765970181714.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (87, '87', '1765970190032.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (88, '88', '1765970202353.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (89, '89', '1765970207945.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (90, '90', '1765970213063.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (91, '91', '1765970223379.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (92, '92', '1765970228050.gif');
INSERT INTO
  `emos` (`id`, `type`, `path`)
VALUES
  (93, '93', '1765970237531.gif');

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: histletter
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: intromsg
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: logs
# ------------------------------------------------------------

INSERT INTO
  `logs` (
    `id`,
    `state`,
    `topic`,
    `username`,
    `ip`,
    `country`,
    `device`,
    `isin`,
    `date`
  )
VALUES
  (
    1,
    'زائر',
    'nacer',
    'nacer',
    '89.187.162.182',
    'SG',
    'Windows.10ERR.712oo217.Chrome',
    '',
    '1771108344701'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: msgtletter
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: names
# ------------------------------------------------------------

INSERT INTO
  `names` (`id`, `device`, `ip`, `topic`, `username`)
VALUES
  (
    1,
    'Windows.10ERR.712oo217.Chrome',
    '89.187.162.182',
    'nacer',
    'nacer'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: nonames
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: notext
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: powers
# ------------------------------------------------------------

INSERT INTO
  `powers` (`id`, `name`, `powers`)
VALUES
  (
    1,
    'gochat',
    '{\"rank\":9999,\"name\":\"gochat\",\"ico\":\"\",\"kick\":1,\"delbc\":1,\"alert\":1,\"mynick\":1,\"unick\":1,\"ban\":1,\"publicmsg\":1,\"forcepm\":1,\"roomowner\":1,\"createroom\":1,\"rooms\":1,\"edituser\":1,\"setpower\":1,\"upgrades\":1,\"history\":1,\"cp\":1,\"stealth\":1,\"owner\":1,\"meiut\":1,\"loveu\":1,\"ulike\":1,\"bootedit\":1,\"flter\":1,\"subs\":1,\"shrt\":1,\"msgs\":1,\"broadcast\":1,\"camera\":1,\"grupes\":1,\"delmsg\":1,\"delpic\":1,\"delcover\":1,\"report\":1,\"ureport\":1}'
  );
INSERT INTO
  `powers` (`id`, `name`, `powers`)
VALUES
  (
    2,
    'chat3na',
    '{\"rank\":10001,\"name\":\"chat3na\",\"ico\":\"\",\"kick\":1,\"delbc\":1,\"alert\":1,\"mynick\":1,\"unick\":1,\"ban\":1,\"publicmsg\":1,\"forcepm\":1,\"roomowner\":1,\"createroom\":1,\"rooms\":1,\"edituser\":1,\"setpower\":1,\"upgrades\":1,\"history\":1,\"cp\":1,\"stealth\":1,\"owner\":1,\"meiut\":1,\"loveu\":1,\"ulike\":1,\"bootedit\":1,\"flter\":1,\"subs\":1,\"shrt\":1,\"msgs\":1,\"broadcast\":1,\"camera\":1,\"grupes\":1,\"delmsg\":1,\"delpic\":1,\"delcover\":1,\"report\":1,\"ureport\":1}'
  );
INSERT INTO
  `powers` (`id`, `name`, `powers`)
VALUES
  (
    3,
    'admin',
    '{\"rank\":9000,\"name\":\"admin\",\"ico\":\"\",\"kick\":1,\"delbc\":1,\"alert\":1,\"mynick\":1,\"unick\":1,\"ban\":1,\"publicmsg\":1,\"forcepm\":1,\"roomowner\":1,\"createroom\":1,\"rooms\":1,\"edituser\":1,\"setpower\":1,\"upgrades\":1,\"history\":1,\"cp\":1,\"stealth\":1,\"owner\":1,\"meiut\":1,\"loveu\":1,\"ulike\":1,\"bootedit\":1,\"flter\":1,\"subs\":1,\"shrt\":1,\"msgs\":1,\"broadcast\":1,\"camera\":1,\"grupes\":1,\"delmsg\":1,\"delpic\":1,\"delcover\":1,\"report\":1,\"ureport\":1}'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: rooms
# ------------------------------------------------------------

INSERT INTO
  `rooms` (
    `idroom`,
    `about`,
    `user`,
    `pass`,
    `id`,
    `owner`,
    `topic`,
    `color`,
    `colorpicroom`,
    `colormsgroom`,
    `baccolor`,
    `pic`,
    `backroom`,
    `bordroom`,
    `banroom`,
    `rmli`,
    `welcome`,
    `broadcast`,
    `nohide`,
    `camera`,
    `deleted`,
    `needpass`,
    `max`,
    `has`,
    `created`
  )
VALUES
  (
    1,
    'غرفه عامة',
    'gochat',
    '',
    '3ihxjl18it',
    '#1',
    'الغرفة العامة',
    '#000000',
    '#000000',
    '#fff000',
    '#fff',
    '/site/room.png',
    '/imgs/file.png',
    '/imgs/file.png',
    NULL,
    0,
    'مرحبا بيكم في الغرفة العامة',
    0,
    0,
    1,
    1,
    0,
    300,
    1,
    '2026-02-13 21:29:47'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: settings
# ------------------------------------------------------------

INSERT INTO
  `settings` (
    `id`,
    `logo`,
    `roompic`,
    `sitepic`,
    `userpic`,
    `bg`,
    `background`,
    `buttons`,
    `hostname`,
    `register`,
    `gust`,
    `bars`,
    `replaybc`,
    `likebc`,
    `vpn`,
    `datafinish`,
    `maxrep`,
    `maxlogin`,
    `maxek`,
    `callmic`,
    `callsot`,
    `showsto`,
    `showtop`,
    `showyot`,
    `room`,
    `script`,
    `maxdaymsg`,
    `maxlikeroom`,
    `maxlikebc`,
    `maxuploadfile`,
    `bctime`,
    `maxlikename`,
    `maxlikepic`,
    `maxlikeyot`,
    `maxlikecover`,
    `maxlikecam`,
    `maxlikemic`,
    `maxlikestory`,
    `maxlikepm`,
    `maxlikealert`,
    `maxlikesendpicpm`,
    `lengthroom`,
    `lengthpm`,
    `lengthbc`,
    `registermin`,
    `gustmin`,
    `replay`,
    `isbanner`,
    `reconnect`,
    `offline`,
    `banner`
  )
VALUES
  (
    1,
    'localhostlogo.png',
    'localhostroom.png',
    'localhostsite.png',
    'localhostuser.png',
    '8f8589',
    'FFFFFF',
    '8f8589',
    'localhost',
    0,
    0,
    0,
    0,
    1,
    0,
    '2026-02-14 23:29:38',
    10,
    3,
    3,
    0,
    0,
    0,
    0,
    0,
    '3ihxjl18it',
    'localhost.txt',
    3,
    0,
    100,
    100,
    0,
    10,
    10,
    10,
    10,
    2000,
    2000,
    2000,
    50,
    50,
    100,
    255,
    255,
    255,
    5,
    5,
    0,
    0,
    0,
    0,
    'banner.png'
  );

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: sicos
# ------------------------------------------------------------

INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (1, '.trashed-1768363826-1765756377116.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (2, '.trashed-1768363826-1765756420381.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (3, '.trashed-1768562712-1765756377116.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (4, '.trashed-1768562712-1765756420381.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (5, '.trashed-1768562712-1765832618873.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (6, '.trashed-1768562712-1765833194721.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (7, '.trashed-1768562712-1765833295492.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (8, '.trashed-1768562712-1765833471623.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (9, '.trashed-1768562712-1765833487040.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (10, '.trashed-1768562712-1765833557430.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (11, '.trashed-1768562712-1765833718243.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (12, '.trashed-1768562712-1765833788712.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (13, '.trashed-1768562712-1765833941698.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (14, '.trashed-1768562713-1765832628911.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (15, '.trashed-1768562713-1765832638330.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (16, '.trashed-1768562713-1765832690756.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (17, '.trashed-1768562713-1765832705535.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (18, '.trashed-1768562713-1765832713781.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (19, '.trashed-1768562713-1765832857623.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (20, '.trashed-1768562713-1765832865691.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (21, '.trashed-1768562713-1765832874369.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (22, '.trashed-1768562713-1765833026442.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (23, '.trashed-1768562713-1765833031495.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (24, '.trashed-1768562713-1765833038811.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (25, '.trashed-1768562713-1765833053018.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (26, '.trashed-1768562713-1765833062944.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (27, '.trashed-1768562713-1765833089658.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (28, '.trashed-1768562713-1765833102205.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (29, '.trashed-1768562713-1765833117745.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (30, '.trashed-1768562713-1765833129675.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (31, '.trashed-1768562713-1765833152327.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (32, '.trashed-1768562713-1765833161292.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (33, '.trashed-1768562713-1765833166576.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (34, '.trashed-1768562713-1765833187699.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (35, '.trashed-1768562713-1765833201533.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (36, '.trashed-1768562713-1765833209571.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (37, '.trashed-1768562713-1765833229104.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (38, '.trashed-1768562713-1765833235776.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (39, '.trashed-1768562713-1765833242739.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (40, '.trashed-1768562713-1765833254056.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (41, '.trashed-1768562713-1765833265683.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (42, '.trashed-1768562713-1765833280829.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (43, '.trashed-1768562713-1765833310988.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (44, '.trashed-1768562713-1765833319520.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (45, '.trashed-1768562713-1765833333481.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (46, '.trashed-1768562713-1765833354771.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (47, '.trashed-1768562713-1765833367014.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (48, '.trashed-1768562713-1765833376552.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (49, '.trashed-1768562713-1765833387825.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (50, '.trashed-1768562713-1765833408024.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (51, '.trashed-1768562713-1765833418437.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (52, '.trashed-1768562713-1765833433219.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (53, '.trashed-1768562713-1765833445061.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (54, '.trashed-1768562713-1765833453528.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (55, '.trashed-1768562713-1765833498408.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (56, '.trashed-1768562713-1765833511000.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (57, '.trashed-1768562713-1765833518490.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (58, '.trashed-1768562713-1765833528589.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (59, '.trashed-1768562713-1765833542723.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (60, '.trashed-1768562713-1765833572496.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (61, '.trashed-1768562713-1765833589773.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (62, '.trashed-1768562713-1765833608445.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (63, '.trashed-1768562713-1765833627394.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (64, '.trashed-1768562713-1765833640217.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (65, '.trashed-1768562713-1765833683895.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (66, '.trashed-1768562713-1765833690774.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (67, '.trashed-1768562713-1765833697535.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (68, '.trashed-1768562713-1765833710553.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (69, '.trashed-1768562713-1765833730880.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (70, '.trashed-1768562713-1765833738369.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (71, '.trashed-1768562713-1765833748955.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (72, '.trashed-1768562713-1765833760067.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (73, '.trashed-1768562713-1765833768323.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (74, '.trashed-1768562713-1765833779341.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (75, '.trashed-1768562713-1765833802010.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (76, '.trashed-1768562713-1765833818012.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (77, '.trashed-1768562713-1765833833287.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (78, '.trashed-1768562713-1765833843691.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (79, '.trashed-1768562713-1765833852634.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (80, '.trashed-1768562713-1765833861913.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (81, '.trashed-1768562713-1765833869873.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (82, '.trashed-1768562713-1765833878566.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (83, '.trashed-1768562713-1765833961417.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (84, '.trashed-1768562713-1765833971678.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (85, '.trashed-1768562713-1765833979167.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (86, '.trashed-1768562713-1765833984572.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (87, '.trashed-1768562713-1765834032411.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (88, '.trashed-1768562713-1765834047581.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (89, '.trashed-1768562713-1765834058897.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (90, '.trashed-1768562713-1765834089809.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (91, '.trashed-1768562713-1765834846204.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (92, '1765756377116.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (93, '1765756420381.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (94, '1765832618873.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (95, '1765832628911.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (96, '1765832638330.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (97, '1765832690756.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (98, '1765832705535.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (99, '1765832713781.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (100, '1765832857623.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (101, '1765832865691.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (102, '1765832874369.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (103, '1765833026442.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (104, '1765833031495.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (105, '1765833038811.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (106, '1765833053018.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (107, '1765833062944.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (108, '1765833089658.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (109, '1765833102205.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (110, '1765833117745.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (111, '1765833129675.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (112, '1765833152327.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (113, '1765833161292.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (114, '1765833166576.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (115, '1765833187699.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (116, '1765833194721.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (117, '1765833201533.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (118, '1765833209571.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (119, '1765833229104.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (120, '1765833235776.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (121, '1765833242739.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (122, '1765833254056.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (123, '1765833265683.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (124, '1765833280829.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (125, '1765833295492.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (126, '1765833310988.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (127, '1765833319520.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (128, '1765833333481.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (129, '1765833354771.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (130, '1765833367014.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (131, '1765833376552.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (132, '1765833387825.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (133, '1765833408024.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (134, '1765833418437.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (135, '1765833433219.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (136, '1765833445061.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (137, '1765833453528.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (138, '1765833471623.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (139, '1765833487040.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (140, '1765833498408.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (141, '1765833511000.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (142, '1765833518490.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (143, '1765833528589.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (144, '1765833542723.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (145, '1765833557430.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (146, '1765833572496.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (147, '1765833589773.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (148, '1765833608445.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (149, '1765833627394.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (150, '1765833640217.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (151, '1765833683895.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (152, '1765833690774.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (153, '1765833697535.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (154, '1765833710553.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (155, '1765833718243.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (156, '1765833730880.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (157, '1765833738369.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (158, '1765833748955.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (159, '1765833760067.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (160, '1765833768323.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (161, '1765833779341.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (162, '1765833788712.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (163, '1765833802010.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (164, '1765833818012.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (165, '1765833833287.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (166, '1765833843691.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (167, '1765833852634.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (168, '1765833861913.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (169, '1765833869873.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (170, '1765833878566.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (171, '1765833941698.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (172, '1765833961417.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (173, '1765833971678.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (174, '1765833979167.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (175, '1765833984572.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (176, '1765834032411.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (177, '1765834047581.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (178, '1765834058897.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (179, '1765834089809.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (180, '1765834846204.jpg');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (181, '1765922258436.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (182, '1765922267367.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (183, '1765922267369.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (184, '1765922268971.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (185, '1765922272727.gif');
INSERT INTO
  `sicos` (`id`, `path`)
VALUES
  (186, '1765922332995.gif');

# ------------------------------------------------------------
# DATA DUMP FOR TABLE: stats
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: story
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: sub
# ------------------------------------------------------------


# ------------------------------------------------------------
# DATA DUMP FOR TABLE: users
# ------------------------------------------------------------

INSERT INTO
  `users` (
    `idreg`,
    `bg`,
    `copic`,
    `mscol`,
    `mcol`,
    `ucol`,
    `evaluation`,
    `ico`,
    `ip`,
    `device`,
    `id`,
    `lid`,
    `uid`,
    `msg`,
    `youtube`,
    `pic`,
    `power`,
    `atar`,
    `back`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `loginG`,
    `loginG2`,
    `loginG3`,
    `muted`,
    `verification`,
    `ifedit`,
    `lastssen`,
    `joinuser`
  )
VALUES
  (
    1,
    '#FFFFFF',
    '#FFFFFF',
    '#000000',
    '#000000',
    '#000000',
    0,
    '',
    '80.168.120.11',
    '',
    '',
    'j8li25bivxsynurf9sm2megrmrqd2yg',
    'q3th1dp6gkivo1ksj3e1r5',
    '(عضو جديد)',
    '',
    'site/pic.png',
    'gochat',
    NULL,
    NULL,
    0,
    'gochat',
    'gochat',
    'sha1$d0f8f584$1$274c253c87b8295c4bf12c03631e7fcb10e7f150',
    'lvz74eslkkwad7wpmxnrs9l75ydumghdeadvf0dltxokuc3pzet53123gue4mquy9eovvpg42nkavb5k5hcu77i7hctwbssrzh19o769oe92fxseecrtnhd8w8sfzuklksjvx0uoic2wbr6nyr8erao558rj85yfjv9z7byelks8sy3t0',
    0,
    0,
    0,
    0,
    1,
    NULL,
    NULL,
    '2026-02-13 21:29:47'
  );
INSERT INTO
  `users` (
    `idreg`,
    `bg`,
    `copic`,
    `mscol`,
    `mcol`,
    `ucol`,
    `evaluation`,
    `ico`,
    `ip`,
    `device`,
    `id`,
    `lid`,
    `uid`,
    `msg`,
    `youtube`,
    `pic`,
    `power`,
    `atar`,
    `back`,
    `rep`,
    `topic`,
    `username`,
    `password`,
    `token`,
    `loginG`,
    `loginG2`,
    `loginG3`,
    `muted`,
    `verification`,
    `ifedit`,
    `lastssen`,
    `joinuser`
  )
VALUES
  (
    2,
    '#FFFFFF',
    '#FFFFFF',
    '#000000',
    '#000000',
    '#000000',
    0,
    '',
    '80.168.120.11',
    '',
    '',
    '4xfskzozcgs8cegx745t9fujfvy59f6',
    'fq94korcca2bit3qpd7fs6',
    '(عضو جديد)',
    '',
    'site/pic.png',
    'admin',
    NULL,
    NULL,
    0,
    'admin',
    'admin1',
    'sha1$1a56a0fc$1$af265a583fcbbe226f154308da4368a2ca318629',
    'qylx4g0raqaivbmt7sd474ss8ko6jz5o1mejaa4a2ycq7b1oreniznmjaqilgglpz1jwloooy4icbi3dubudt7ab0exfw745jfqetzbty4c4arhzw7qrx49m89onipsjd74ejc107p94vieyuq083a1o610995jh89cqz5chx9abtoqt6',
    0,
    0,
    0,
    0,
    1,
    NULL,
    NULL,
    '2026-02-13 21:29:47'
  );

/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
