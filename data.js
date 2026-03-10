// Base de données des joueurs
// UPDATE 50 joueurs
const PLAYERS_DATA = [
    {
        id: 1,
        name: "Dimitar Berbatov",
        career: [
            {year: "1998-2001", club: "CSKA Sofia", country: "bg", matches: 50, goals: 26},
            {year: "2001-2006", club: "Bayer Leverkusen", country: "de", matches: 154, goals: 69},
            {year: "2006-2008", club: "Tottenham Hotspur", country: "gb", matches: 70, goals: 27},
            {year: "2008-2012", club: "Manchester United", country: "gb", matches: 108, goals: 48},
            {year: "2012-2014", club: "Fulham", country: "gb", matches: 51, goals: 10},
            {year: "2014-2015", club: "AS Monaco", country: "fr", matches: 23, goals: 3},
            {year: "2015-2016", club: "PAOK", country: "gr", matches: 12, goals: 3}
        ]
    },
    {
        id: 2,
        name: "Florent Malouda",
        career: [
            {year: "2001-2003", club: "Châteauroux", country: "fr", matches: 62, goals: 14},
            {year: "2003-2007", club: "Lyon", country: "fr", matches: 130, goals: 35},
            {year: "2007-2013", club: "Chelsea", country: "gb", matches: 186, goals: 45},
            {year: "2013-2014", club: "Trabzonspor", country: "tr", matches: 19, goals: 4},
            {year: "2014-2015", club: "Metz", country: "fr", matches: 22, goals: 1},
            {year: "2015-2016", club: "Delhi Dynamos", country: "in", matches: 14, goals: 3}
        ]
    },
    {
        id: 3,
        name: "Yoann Gourcuff",
        career: [
            {year: "2003-2006", club: "Rennes", country: "fr", matches: 69, goals: 7},
            {year: "2006-2008", club: "AC Milan", country: "it", matches: 9, goals: 0},
            {year: "2008-2010", club: "Bordeaux", country: "fr", matches: 70, goals: 16},
            {year: "2010-2015", club: "Lyon", country: "fr", matches: 105, goals: 17},
            {year: "2015-2018", club: "Rennes", country: "fr", matches: 60, goals: 6},
            {year: "2018-2019", club: "Dijon", country: "fr", matches: 16, goals: 1}
        ]
    },
    {
        id: 4,
        name: "Samir Nasri",
        career: [
            {year: "2004-2008", club: "Marseille", country: "fr", matches: 126, goals: 11},
            {year: "2008-2011", club: "Arsenal", country: "gb", matches: 86, goals: 18},
            {year: "2011-2017", club: "Manchester City", country: "gb", matches: 130, goals: 18},
            {year: "2017-2018", club: "Antalyaspor", country: "tr", matches: 16, goals: 2},
            {year: "2019-2020", club: "West Ham United", country: "gb", matches: 5, goals: 0},
            {year: "2020-2021", club: "Anderlecht", country: "be", matches: 15, goals: 0}
        ]
    },
    {
        id: 5,
        name: "Hatem Ben Arfa",
        career: [
            {year: "2004-2008", club: "Lyon", country: "fr", matches: 71, goals: 10},
            {year: "2008-2010", club: "Marseille", country: "fr", matches: 49, goals: 11},
            {year: "2010-2015", club: "Newcastle United", country: "gb", matches: 86, goals: 14},
            {year: "2015-2016", club: "Nice", country: "fr", matches: 34, goals: 17},
            {year: "2016-2018", club: "Paris Saint-Germain", country: "fr", matches: 22, goals: 4},
            {year: "2018-2019", club: "Rennes", country: "fr", matches: 24, goals: 7},
            {year: "2019-2021", club: "Bordeaux", country: "fr", matches: 26, goals: 3}
        ]
    },
    {
        id: 6,
        name: "Mathieu Valbuena",
        career: [
            {year: "2006-2014", club: "Marseille", country: "fr", matches: 267, goals: 46},
            {year: "2014-2015", club: "Dynamo Moscow", country: "ru", matches: 22, goals: 4},
            {year: "2015-2017", club: "Lyon", country: "fr", matches: 72, goals: 12},
            {year: "2017-2021", club: "Fenerbahçe", country: "tr", matches: 96, goals: 20},
            {year: "2021-2023", club: "Olympiacos", country: "gr", matches: 58, goals: 8}
        ]
    },
    {
        id: 7,
        name: "Loïc Rémy",
        career: [
            {year: "2008-2010", club: "Nice", country: "fr", matches: 64, goals: 27},
            {year: "2010-2013", club: "Marseille", country: "fr", matches: 67, goals: 23},
            {year: "2013-2014", club: "Newcastle United", country: "gb", matches: 26, goals: 14},
            {year: "2014-2016", club: "Chelsea", country: "gb", matches: 23, goals: 5},
            {year: "2016-2017", club: "Crystal Palace", country: "gb", matches: 8, goals: 0},
            {year: "2017-2019", club: "Getafe", country: "es", matches: 33, goals: 4},
            {year: "2019-2020", club: "Lille", country: "fr", matches: 12, goals: 2}
        ]
    },
    {
        id: 8,
        name: "Djibril Cissé",
        career: [
            {year: "1998-2004", club: "AJ Auxerre", country: "fr", matches: 166, goals: 90},
            {year: "2004-2006", club: "Liverpool", country: "gb", matches: 41, goals: 10},
            {year: "2006-2008", club: "Marseille", country: "fr", matches: 55, goals: 28},
            {year: "2008-2009", club: "Sunderland", country: "gb", matches: 27, goals: 10},
            {year: "2009-2011", club: "Panathinaikos", country: "gr", matches: 40, goals: 23},
            {year: "2011-2012", club: "Lazio", country: "it", matches: 11, goals: 2},
            {year: "2012-2015", club: "Bastia", country: "fr", matches: 60, goals: 20}
        ]
    },
    {
        id: 9,
        name: "Sidney Govou",
        career: [
            {year: "1999-2010", club: "Lyon", country: "fr", matches: 412, goals: 77},
            {year: "2010-2013", club: "Panathinaikos", country: "gr", matches: 45, goals: 6},
            {year: "2013-2015", club: "Évian", country: "fr", matches: 42, goals: 4}
        ]
    },
    {
        id: 10,
        name: "Bacary Sagna",
        career: [
            {year: "2004-2007", club: "AJ Auxerre", country: "fr", matches: 87, goals: 4},
            {year: "2007-2014", club: "Arsenal", country: "gb", matches: 213, goals: 5},
            {year: "2014-2017", club: "Manchester City", country: "gb", matches: 86, goals: 1},
            {year: "2017-2018", club: "Benevento", country: "it", matches: 22, goals: 0},
            {year: "2018-2019", club: "Montreal Impact", country: "us", matches: 18, goals: 0}
        ]
    }
];
    ,
    {
        id: 11,
        name: "Gaël Clichy",
        career: [
            {year: "2003-2011", club: "Arsenal", country: "gb", matches: 187, goals: 3},
            {year: "2011-2017", club: "Manchester City", country: "gb", matches: 142, goals: 2},
            {year: "2017-2019", club: "Istanbul Başakşehir", country: "tr", matches: 47, goals: 0},
            {year: "2019-2020", club: "Servette", country: "ch", matches: 18, goals: 1}
        ]
    },
    {
        id: 12,
        name: "William Gallas",
        career: [
            {year: "1997-2001", club: "Marseille", country: "fr", matches: 76, goals: 3},
            {year: "2001-2006", club: "Chelsea", country: "gb", matches: 140, goals: 8},
            {year: "2006-2010", club: "Arsenal", country: "gb", matches: 125, goals: 10},
            {year: "2010-2013", club: "Tottenham", country: "gb", matches: 58, goals: 1},
            {year: "2013-2014", club: "Perth Glory", country: "au", matches: 14, goals: 1}
        ]
    },
    {
        id: 13,
        name: "Patrice Evra",
        career: [
            {year: "2000-2002", club: "Nice", country: "fr", matches: 49, goals: 1},
            {year: "2002-2006", club: "Monaco", country: "fr", matches: 94, goals: 3},
            {year: "2006-2014", club: "Manchester United", country: "gb", matches: 273, goals: 7},
            {year: "2014-2017", club: "Juventus", country: "it", matches: 68, goals: 1},
            {year: "2017-2018", club: "Marseille", country: "fr", matches: 12, goals: 0},
            {year: "2018-2019", club: "West Ham United", country: "gb", matches: 5, goals: 0}
        ]
    },
    {
        id: 14,
        name: "Éric Abidal",
        career: [
            {year: "2000-2002", club: "Monaco", country: "fr", matches: 46, goals: 0},
            {year: "2002-2004", club: "Lille", country: "fr", matches: 63, goals: 1},
            {year: "2004-2007", club: "Lyon", country: "fr", matches: 88, goals: 2},
            {year: "2007-2013", club: "Barcelona", country: "es", matches: 139, goals: 2},
            {year: "2013-2014", club: "Monaco", country: "fr", matches: 16, goals: 0}
        ]
    },
    {
        id: 15,
        name: "Sylvain Wiltord",
        career: [
            {year: "1991-1997", club: "Rennes", country: "fr", matches: 106, goals: 28},
            {year: "1997-2000", club: "Bordeaux", country: "fr", matches: 96, goals: 43},
            {year: "2000-2004", club: "Arsenal", country: "gb", matches: 104, goals: 31},
            {year: "2004-2007", club: "Lyon", country: "fr", matches: 78, goals: 17},
            {year: "2007-2008", club: "Marseille", country: "fr", matches: 32, goals: 6},
            {year: "2008-2011", club: "Rennes", country: "fr", matches: 51, goals: 7}
        ]
    },
    {
        id: 16,
        name: "Nicolas Anelka",
        career: [
            {year: "1996-1997", club: "Paris Saint-Germain", country: "fr", matches: 17, goals: 2},
            {year: "1997-1999", club: "Arsenal", country: "gb", matches: 65, goals: 28},
            {year: "1999-2000", club: "Real Madrid", country: "es", matches: 19, goals: 7},
            {year: "2000-2002", club: "Paris Saint-Germain", country: "fr", matches: 63, goals: 20},
            {year: "2002-2005", club: "Manchester City", country: "gb", matches: 89, goals: 37},
            {year: "2005-2006", club: "Fenerbahçe", country: "tr", matches: 30, goals: 13},
            {year: "2006-2008", club: "Bolton Wanderers", country: "gb", matches: 53, goals: 23},
            {year: "2008-2012", club: "Chelsea", country: "gb", matches: 125, goals: 38},
            {year: "2012-2013", club: "Shanghai Shenhua", country: "cn", matches: 22, goals: 3},
            {year: "2013-2015", club: "West Bromwich Albion", country: "gb", matches: 28, goals: 2}
        ]
    },
    {
        id: 17,
        name: "Ashley Young",
        career: [
            {year: "2003-2007", club: "Watford", country: "gb", matches: 110, goals: 23},
            {year: "2007-2011", club: "Aston Villa", country: "gb", matches: 157, goals: 30},
            {year: "2011-2020", club: "Manchester United", country: "gb", matches: 203, goals: 19},
            {year: "2020-2021", club: "Inter Milan", country: "it", matches: 26, goals: 1},
            {year: "2021-2024", club: "Aston Villa", country: "gb", matches: 38, goals: 1}
        ]
    },
    {
        id: 18,
        name: "Craig Bellamy",
        career: [
            {year: "1996-2000", club: "Norwich City", country: "gb", matches: 84, goals: 26},
            {year: "2000-2001", club: "Coventry City", country: "gb", matches: 34, goals: 6},
            {year: "2001-2005", club: "Newcastle United", country: "gb", matches: 94, goals: 33},
            {year: "2005-2006", club: "Blackburn Rovers", country: "gb", matches: 27, goals: 7},
            {year: "2006-2007", club: "Liverpool", country: "gb", matches: 36, goals: 7},
            {year: "2007-2009", club: "West Ham United", country: "gb", matches: 48, goals: 9},
            {year: "2009-2011", club: "Manchester City", country: "gb", matches: 41, goals: 8},
            {year: "2011-2012", club: "Liverpool", country: "gb", matches: 27, goals: 6},
            {year: "2012-2014", club: "Cardiff City", country: "gb", matches: 56, goals: 7}
        ]
    },
    {
        id: 19,
        name: "Michael Carrick",
        career: [
            {year: "1999-2004", club: "West Ham United", country: "gb", matches: 128, goals: 5},
            {year: "2004-2006", club: "Tottenham", country: "gb", matches: 64, goals: 2},
            {year: "2006-2018", club: "Manchester United", country: "gb", matches: 316, goals: 17}
        ]
    },
    {
        id: 20,
        name: "Daniel Sturridge",
        career: [
            {year: "2006-2009", club: "Manchester City", country: "gb", matches: 21, goals: 4},
            {year: "2009-2013", club: "Chelsea", country: "gb", matches: 63, goals: 24},
            {year: "2013-2019", club: "Liverpool", country: "gb", matches: 116, goals: 50},
            {year: "2019-2020", club: "Trabzonspor", country: "tr", matches: 9, goals: 4},
            {year: "2021", club: "Perth Glory", country: "au", matches: 6, goals: 1}
        ]
    ,
    {
        id: 21,
        name: "Theo Walcott",
        career: [
            {year: "2005-2006", club: "Southampton", country: "gb", matches: 21, goals: 4},
            {year: "2006-2018", club: "Arsenal", country: "gb", matches: 270, goals: 65},
            {year: "2018-2020", club: "Everton", country: "gb", matches: 85, goals: 11},
            {year: "2020-2023", club: "Southampton", country: "gb", matches: 78, goals: 8}
        ]
    },
    {
        id: 22,
        name: "Andy Carroll",
        career: [
            {year: "2006-2011", club: "Newcastle United", country: "gb", matches: 80, goals: 31},
            {year: "2011-2013", club: "Liverpool", country: "gb", matches: 44, goals: 6},
            {year: "2012-2019", club: "West Ham United", country: "gb", matches: 142, goals: 34},
            {year: "2019-2021", club: "Newcastle United", country: "gb", matches: 17, goals: 1},
            {year: "2021-2022", club: "Reading", country: "gb", matches: 18, goals: 1},
            {year: "2022-2023", club: "Amiens", country: "fr", matches: 15, goals: 2}
        ]
    },
    {
        id: 23,
        name: "Peter Crouch",
        career: [
            {year: "2000-2002", club: "Queens Park Rangers", country: "gb", matches: 42, goals: 10},
            {year: "2002-2004", club: "Aston Villa", country: "gb", matches: 42, goals: 6},
            {year: "2004-2005", club: "Southampton", country: "gb", matches: 37, goals: 16},
            {year: "2005-2008", club: "Liverpool", country: "gb", matches: 85, goals: 22},
            {year: "2008-2011", club: "Tottenham", country: "gb", matches: 93, goals: 24},
            {year: "2011-2019", club: "Stoke City", country: "gb", matches: 261, goals: 62},
            {year: "2019", club: "Burnley", country: "gb", matches: 6, goals: 0}
        ]
    },
    {
        id: 24,
        name: "Jermain Defoe",
        career: [
            {year: "1999-2004", club: "West Ham United", country: "gb", matches: 93, goals: 29},
            {year: "2004-2008", club: "Tottenham", country: "gb", matches: 139, goals: 66},
            {year: "2008-2009", club: "Portsmouth", country: "gb", matches: 30, goals: 14},
            {year: "2009-2014", club: "Tottenham", country: "gb", matches: 152, goals: 47},
            {year: "2014-2015", club: "Toronto FC", country: "us", matches: 19, goals: 11},
            {year: "2015-2017", club: "Sunderland", country: "gb", matches: 70, goals: 34},
            {year: "2017-2019", club: "Bournemouth", country: "gb", matches: 30, goals: 4},
            {year: "2019-2021", club: "Rangers", country: "gb", matches: 43, goals: 15}
        ]
    },
    {
        id: 25,
        name: "Joe Cole",
        career: [
            {year: "1998-2003", club: "West Ham United", country: "gb", matches: 126, goals: 10},
            {year: "2003-2010", club: "Chelsea", country: "gb", matches: 194, goals: 40},
            {year: "2010-2013", club: "Liverpool", country: "gb", matches: 28, goals: 1},
            {year: "2013-2014", club: "West Ham United", country: "gb", matches: 13, goals: 2},
            {year: "2014-2015", club: "Aston Villa", country: "gb", matches: 16, goals: 0},
            {year: "2016-2017", club: "Coventry City", country: "gb", matches: 16, goals: 2},
            {year: "2018", club: "Tampa Bay Rowdies", country: "us", matches: 15, goals: 1}
        ]
    },
    {
        id: 26,
        name: "Ashley Cole",
        career: [
            {year: "1999-2006", club: "Arsenal", country: "gb", matches: 156, goals: 9},
            {year: "2006-2014", club: "Chelsea", country: "gb", matches: 229, goals: 7},
            {year: "2014-2016", club: "AS Roma", country: "it", matches: 16, goals: 0},
            {year: "2016-2019", club: "LA Galaxy", country: "us", matches: 71, goals: 0},
            {year: "2019-2020", club: "Derby County", country: "gb", matches: 12, goals: 0}
        ]
    },
    {
        id: 27,
        name: "David Silva",
        career: [
            {year: "2004-2005", club: "Valencia B", country: "es", matches: 35, goals: 3},
            {year: "2005-2010", club: "Valencia", country: "es", matches: 119, goals: 21},
            {year: "2010-2020", club: "Manchester City", country: "gb", matches: 309, goals: 60},
            {year: "2020-2023", club: "Real Sociedad", country: "es", matches: 101, goals: 11}
        ]
    },
    {
        id: 28,
        name: "Juan Mata",
        career: [
            {year: "2006-2007", club: "Real Madrid B", country: "es", matches: 35, goals: 10},
            {year: "2007-2011", club: "Valencia", country: "es", matches: 135, goals: 33},
            {year: "2011-2014", club: "Chelsea", country: "gb", matches: 82, goals: 18},
            {year: "2014-2022", club: "Manchester United", country: "gb", matches: 218, goals: 37},
            {year: "2022-2024", club: "Galatasaray", country: "tr", matches: 47, goals: 5}
        ]
    },
    {
        id: 29,
        name: "Santi Cazorla",
        career: [
            {year: "2003-2011", club: "Villarreal", country: "es", matches: 180, goals: 26},
            {year: "2011-2012", club: "Málaga", country: "es", matches: 35, goals: 9},
            {year: "2012-2018", club: "Arsenal", country: "gb", matches: 129, goals: 25},
            {year: "2018-2020", club: "Villarreal", country: "es", matches: 70, goals: 12},
            {year: "2020-2024", club: "Al-Sadd", country: "qa", matches: 89, goals: 16}
        ]
    },
    {
        id: 30,
        name: "Fernando Torres",
        career: [
            {year: "2001-2007", club: "Atlético Madrid", country: "es", matches: 174, goals: 75},
            {year: "2007-2011", club: "Liverpool", country: "gb", matches: 102, goals: 65},
            {year: "2011-2015", club: "Chelsea", country: "gb", matches: 110, goals: 20},
            {year: "2014-2016", club: "AC Milan", country: "it", matches: 33, goals: 1},
            {year: "2015-2018", club: "Atlético Madrid", country: "es", matches: 82, goals: 9},
            {year: "2018-2019", club: "Sagan Tosu", country: "jp", matches: 35, goals: 4}
        ]
    }
    ,
    {
        id: 31,
        name: "David Villa",
        career: [
            {year: "2001-2003", club: "Sporting Gijón", country: "es", matches: 80, goals: 38},
            {year: "2003-2005", club: "Real Zaragoza", country: "es", matches: 68, goals: 32},
            {year: "2005-2010", club: "Valencia", country: "es", matches: 166, goals: 107},
            {year: "2010-2013", club: "Barcelona", country: "es", matches: 77, goals: 33},
            {year: "2013-2014", club: "Atlético Madrid", country: "es", matches: 36, goals: 13},
            {year: "2014-2018", club: "New York City FC", country: "us", matches: 124, goals: 80},
            {year: "2018-2019", club: "Vissel Kobe", country: "jp", matches: 23, goals: 13}
        ]
    },
    {
        id: 32,
        name: "Andrea Pirlo",
        career: [
            {year: "1995-1998", club: "Brescia", country: "it", matches: 47, goals: 5},
            {year: "1998-2001", club: "Inter Milan", country: "it", matches: 22, goals: 0},
            {year: "2001-2011", club: "AC Milan", country: "it", matches: 284, goals: 32},
            {year: "2011-2015", club: "Juventus", country: "it", matches: 119, goals: 19},
            {year: "2015-2017", club: "New York City FC", country: "us", matches: 62, goals: 1}
        ]
    },
    {
        id: 33,
        name: "Claudio Marchisio",
        career: [
            {year: "2006-2007", club: "Empoli", country: "it", matches: 28, goals: 2},
            {year: "2007-2018", club: "Juventus", country: "it", matches: 273, goals: 36},
            {year: "2018-2019", club: "Zenit", country: "ru", matches: 13, goals: 1}
        ]
    },
    {
        id: 34,
        name: "Thiago Motta",
        career: [
            {year: "2001-2004", club: "Barcelona B", country: "es", matches: 59, goals: 5},
            {year: "2004-2005", club: "Barcelona", country: "es", matches: 14, goals: 0},
            {year: "2005-2007", club: "Atlético Madrid", country: "es", matches: 31, goals: 1},
            {year: "2007-2008", club: "Genoa", country: "it", matches: 25, goals: 0},
            {year: "2008-2012", club: "Inter Milan", country: "it", matches: 117, goals: 6},
            {year: "2012-2018", club: "Paris Saint-Germain", country: "fr", matches: 185, goals: 6}
        ]
    },
    {
        id: 35,
        name: "Mario Balotelli",
        career: [
            {year: "2007-2010", club: "Inter Milan", country: "it", matches: 59, goals: 20},
            {year: "2010-2013", club: "Manchester City", country: "gb", matches: 54, goals: 20},
            {year: "2013-2014", club: "AC Milan", country: "it", matches: 43, goals: 26},
            {year: "2014-2016", club: "Liverpool", country: "gb", matches: 16, goals: 1},
            {year: "2015-2016", club: "AC Milan", country: "it", matches: 20, goals: 1},
            {year: "2016-2018", club: "Nice", country: "fr", matches: 51, goals: 26},
            {year: "2018-2019", club: "Marseille", country: "fr", matches: 12, goals: 8},
            {year: "2019-2020", club: "Brescia", country: "it", matches: 19, goals: 5},
            {year: "2020-2021", club: "Monza", country: "it", matches: 14, goals: 7},
            {year: "2021-2022", club: "Adana Demirspor", country: "tr", matches: 33, goals: 19}
        ]
    },
    {
        id: 36,
        name: "Antonio Cassano",
        career: [
            {year: "1999-2001", club: "Bari", country: "it", matches: 51, goals: 13},
            {year: "2001-2006", club: "AS Roma", country: "it", matches: 116, goals: 39},
            {year: "2006-2008", club: "Real Madrid", country: "es", matches: 29, goals: 4},
            {year: "2008-2011", club: "Sampdoria", country: "it", matches: 94, goals: 36},
            {year: "2011-2012", club: "AC Milan", country: "it", matches: 25, goals: 6},
            {year: "2012-2013", club: "Inter Milan", country: "it", matches: 32, goals: 5},
            {year: "2013-2015", club: "Parma", country: "it", matches: 46, goals: 12},
            {year: "2015", club: "Sampdoria", country: "it", matches: 10, goals: 1},
            {year: "2017-2018", club: "Verona", country: "it", matches: 6, goals: 0}
        ]
    },
    {
        id: 37,
        name: "Bastian Schweinsteiger",
        career: [
            {year: "2002-2015", club: "Bayern Munich", country: "de", matches: 342, goals: 45},
            {year: "2015-2017", club: "Manchester United", country: "gb", matches: 18, goals: 1},
            {year: "2017-2019", club: "Chicago Fire", country: "us", matches: 85, goals: 8}
        ]
    },
    {
        id: 38,
        name: "Lukas Podolski",
        career: [
            {year: "2003-2006", club: "FC Köln", country: "de", matches: 81, goals: 46},
            {year: "2006-2009", club: "Bayern Munich", country: "de", matches: 69, goals: 18},
            {year: "2009-2012", club: "FC Köln", country: "de", matches: 88, goals: 48},
            {year: "2012-2015", club: "Arsenal", country: "gb", matches: 60, goals: 19},
            {year: "2015-2017", club: "Galatasaray", country: "tr", matches: 56, goals: 22},
            {year: "2017-2020", club: "Vissel Kobe", country: "jp", matches: 76, goals: 31},
            {year: "2020-2021", club: "Antalyaspor", country: "tr", matches: 23, goals: 6},
            {year: "2021-2022", club: "Górnik Zabrze", country: "pl", matches: 18, goals: 9}
        ]
    },
    {
        id: 39,
        name: "Miroslav Klose",
        career: [
            {year: "2001-2004", club: "Kaiserslautern", country: "de", matches: 98, goals: 52},
            {year: "2004-2007", club: "Werder Bremen", country: "de", matches: 89, goals: 53},
            {year: "2007-2011", club: "Bayern Munich", country: "de", matches: 98, goals: 24},
            {year: "2011-2016", club: "Lazio", country: "it", matches: 120, goals: 48}
        ]
    },
    {
        id: 40,
        name: "Dirk Kuyt",
        career: [
            {year: "1998-2003", club: "Utrecht", country: "nl", matches: 122, goals: 43},
            {year: "2003-2006", club: "Feyenoord", country: "nl", matches: 91, goals: 71},
            {year: "2006-2012", club: "Liverpool", country: "gb", matches: 208, goals: 51},
            {year: "2012-2015", club: "Fenerbahçe", country: "tr", matches: 76, goals: 14},
            {year: "2015-2017", club: "Feyenoord", country: "nl", matches: 62, goals: 13}
        ]
    }
    ,
    {
        id: 41,
        name: "Rafael van der Vaart",
        career: [
            {year: "2000-2005", club: "Ajax", country: "nl", matches: 137, goals: 52},
            {year: "2005-2008", club: "Hamburg", country: "de", matches: 76, goals: 28},
            {year: "2008-2010", club: "Real Madrid", country: "es", matches: 44, goals: 8},
            {year: "2010-2012", club: "Tottenham", country: "gb", matches: 63, goals: 24},
            {year: "2012-2015", club: "Hamburg", country: "de", matches: 73, goals: 23},
            {year: "2015-2018", club: "Real Betis", country: "es", matches: 28, goals: 2}
        ]
    },
    {
        id: 42,
        name: "Arjen Robben",
        career: [
            {year: "2000-2002", club: "Groningen", country: "nl", matches: 46, goals: 8},
            {year: "2002-2004", club: "PSV", country: "nl", matches: 56, goals: 17},
            {year: "2004-2007", club: "Chelsea", country: "gb", matches: 67, goals: 15},
            {year: "2007-2009", club: "Real Madrid", country: "es", matches: 50, goals: 11},
            {year: "2009-2019", club: "Bayern Munich", country: "de", matches: 201, goals: 99},
            {year: "2020-2021", club: "Groningen", country: "nl", matches: 7, goals: 0}
        ]
    },
    {
        id: 43,
        name: "Wesley Sneijder",
        career: [
            {year: "2002-2007", club: "Ajax", country: "nl", matches: 127, goals: 40},
            {year: "2007-2009", club: "Real Madrid", country: "es", matches: 52, goals: 11},
            {year: "2009-2013", club: "Inter Milan", country: "it", matches: 117, goals: 22},
            {year: "2013-2017", club: "Galatasaray", country: "tr", matches: 119, goals: 31},
            {year: "2017-2018", club: "Nice", country: "fr", matches: 8, goals: 0},
            {year: "2018-2019", club: "Al-Gharafa", country: "qa", matches: 16, goals: 7}
        ]
    },
    {
        id: 44,
        name: "Vincent Kompany",
        career: [
            {year: "2003-2006", club: "Anderlecht", country: "be", matches: 73, goals: 4},
            {year: "2006-2008", club: "Hamburg", country: "de", matches: 46, goals: 2},
            {year: "2008-2019", club: "Manchester City", country: "gb", matches: 265, goals: 18},
            {year: "2019-2020", club: "Anderlecht", country: "be", matches: 15, goals: 1}
        ]
    },
    {
        id: 45,
        name: "Nemanja Vidić",
        career: [
            {year: "2001-2004", club: "Red Star Belgrade", country: "rs", matches: 45, goals: 4},
            {year: "2004-2006", club: "Spartak Moscow", country: "ru", matches: 39, goals: 5},
            {year: "2006-2014", club: "Manchester United", country: "gb", matches: 211, goals: 15},
            {year: "2014-2016", club: "Inter Milan", country: "it", matches: 28, goals: 1}
        ]
    },
    {
        id: 46,
        name: "Javier Mascherano",
        career: [
            {year: "2003-2005", club: "River Plate", country: "ar", matches: 35, goals: 0},
            {year: "2005-2006", club: "Corinthians", country: "br", matches: 30, goals: 0},
            {year: "2006-2007", club: "West Ham United", country: "gb", matches: 5, goals: 0},
            {year: "2007-2010", club: "Liverpool", country: "gb", matches: 94, goals: 1},
            {year: "2010-2018", club: "Barcelona", country: "es", matches: 203, goals: 3},
            {year: "2018-2020", club: "Hebei Fortune", country: "cn", matches: 43, goals: 0}
        ]
    },
    {
        id: 47,
        name: "Carlos Tévez",
        career: [
            {year: "2001-2004", club: "Boca Juniors", country: "ar", matches: 76, goals: 26},
            {year: "2004-2006", club: "Corinthians", country: "br", matches: 46, goals: 25},
            {year: "2006-2007", club: "West Ham United", country: "gb", matches: 26, goals: 7},
            {year: "2007-2009", club: "Manchester United", country: "gb", matches: 63, goals: 19},
            {year: "2009-2013", club: "Manchester City", country: "gb", matches: 113, goals: 58},
            {year: "2013-2015", club: "Juventus", country: "it", matches: 66, goals: 21},
            {year: "2015-2018", club: "Boca Juniors", country: "ar", matches: 75, goals: 25},
            {year: "2018-2019", club: "Shanghai Shenhua", country: "cn", matches: 20, goals: 4},
            {year: "2019-2021", club: "Boca Juniors", country: "ar", matches: 38, goals: 6}
        ]
    },
    {
        id: 48,
        name: "Alexis Sánchez",
        career: [
            {year: "2006-2011", club: "Udinese", country: "it", matches: 95, goals: 20},
            {year: "2011-2014", club: "Barcelona", country: "es", matches: 88, goals: 39},
            {year: "2014-2018", club: "Arsenal", country: "gb", matches: 122, goals: 60},
            {year: "2018-2020", club: "Manchester United", country: "gb", matches: 32, goals: 3},
            {year: "2019-2022", club: "Inter Milan", country: "it", matches: 108, goals: 20},
            {year: "2022-2023", club: "Marseille", country: "fr", matches: 18, goals: 3},
            {year: "2023-2025", club: "Inter Milan", country: "it", matches: 42, goals: 6}
        ]
    },
    {
        id: 49,
        name: "Luis Suárez",
        career: [
            {year: "2005-2006", club: "Nacional", country: "uy", matches: 27, goals: 10},
            {year: "2006-2007", club: "Groningen", country: "nl", matches: 29, goals: 10},
            {year: "2007-2011", club: "Ajax", country: "nl", matches: 110, goals: 81},
            {year: "2011-2014", club: "Liverpool", country: "gb", matches: 110, goals: 69},
            {year: "2014-2020", club: "Barcelona", country: "es", matches: 190, goals: 147},
            {year: "2020-2022", club: "Atlético Madrid", country: "es", matches: 68, goals: 32},
            {year: "2022-2023", club: "Grêmio", country: "br", matches: 38, goals: 17},
            {year: "2023-2024", club: "Inter Miami", country: "us", matches: 27, goals: 20}
        ]
    },
    {
        id: 50,
        name: "Raul Meireles",
        career: [
            {year: "2003-2006", club: "Boavista", country: "pt", matches: 79, goals: 8},
            {year: "2006-2010", club: "FC Porto", country: "pt", matches: 122, goals: 20},
            {year: "2010-2011", club: "Liverpool", country: "gb", matches: 44, goals: 3},
            {year: "2011-2012", club: "Chelsea", country: "gb", matches: 38, goals: 5},
            {year: "2012-2016", club: "Fenerbahçe", country: "tr", matches: 112, goals: 16}
        ]
    }
];
