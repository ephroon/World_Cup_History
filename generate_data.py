import json

data = {
  'editions': [
    {
      'year': 2022,
      'host': 'Qatar',
      'winner': 'Argentina',
      'runnerUp': 'France',
      'detailed': True,
      'groups': [
        {'name': 'Group A', 'teams': [{'name': 'Netherlands', 'pts': 7, 'mp': 3, 'w': 2, 'd': 1, 'l': 0}, {'name': 'Senegal', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Ecuador', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Qatar', 'pts': 0, 'mp': 3, 'w': 0, 'd': 0, 'l': 3}], 'matches': []},
        {'name': 'Group B', 'teams': [{'name': 'England', 'pts': 7, 'mp': 3, 'w': 2, 'd': 1, 'l': 0}, {'name': 'United States', 'pts': 5, 'mp': 3, 'w': 1, 'd': 2, 'l': 0}, {'name': 'Iran', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'Wales', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []},
        {'name': 'Group C', 'teams': [{'name': 'Argentina', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Poland', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Mexico', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Saudi Arabia', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}], 'matches': []},
        {'name': 'Group D', 'teams': [{'name': 'France', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Australia', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Tunisia', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Denmark', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []},
        {'name': 'Group E', 'teams': [{'name': 'Japan', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Spain', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Germany', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Costa Rica', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}], 'matches': []},
        {'name': 'Group F', 'teams': [{'name': 'Morocco', 'pts': 7, 'mp': 3, 'w': 2, 'd': 1, 'l': 0}, {'name': 'Croatia', 'pts': 5, 'mp': 3, 'w': 1, 'd': 2, 'l': 0}, {'name': 'Belgium', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Canada', 'pts': 0, 'mp': 3, 'w': 0, 'd': 0, 'l': 3}], 'matches': []},
        {'name': 'Group G', 'teams': [{'name': 'Brazil', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Switzerland', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Cameroon', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Serbia', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []},
        {'name': 'Group H', 'teams': [{'name': 'Portugal', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'South Korea', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Uruguay', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Ghana', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}], 'matches': []}
      ],
      'knockout': {
        'roundOf16': [
          {'team1': 'Netherlands', 'score1': '3', 'team2': 'United States', 'score2': '1'},
          {'team1': 'Argentina', 'score1': '2', 'team2': 'Australia', 'score2': '1'},
          {'team1': 'Japan', 'score1': '1 (1)', 'team2': 'Croatia', 'score2': '1 (3)'},
          {'team1': 'Brazil', 'score1': '4', 'team2': 'South Korea', 'score2': '1'},
          {'team1': 'England', 'score1': '3', 'team2': 'Senegal', 'score2': '0'},
          {'team1': 'France', 'score1': '3', 'team2': 'Poland', 'score2': '1'},
          {'team1': 'Morocco', 'score1': '0 (3)', 'team2': 'Spain', 'score2': '0 (0)'},
          {'team1': 'Portugal', 'score1': '6', 'team2': 'Switzerland', 'score2': '1'}
        ],
        'quarterFinals': [
          {'team1': 'Netherlands', 'score1': '2 (3)', 'team2': 'Argentina', 'score2': '2 (4)'},
          {'team1': 'Croatia', 'score1': '1 (4)', 'team2': 'Brazil', 'score2': '1 (2)'},
          {'team1': 'England', 'score1': '1', 'team2': 'France', 'score2': '2'},
          {'team1': 'Morocco', 'score1': '1', 'team2': 'Portugal', 'score2': '0'}
        ],
        'semiFinals': [
          {'team1': 'Argentina', 'score1': '3', 'team2': 'Croatia', 'score2': '0'},
          {'team1': 'France', 'score1': '2', 'team2': 'Morocco', 'score2': '0'}
        ],
        'thirdPlace': [
          {'team1': 'Croatia', 'score1': '2', 'team2': 'Morocco', 'score2': '1'}
        ],
        'final': [
          {'team1': 'Argentina', 'score1': '3 (4)', 'team2': 'France', 'score2': '3 (2)'}
        ]
      }
    },
    {
      'year': 2018,
      'host': 'Russia',
      'winner': 'France',
      'runnerUp': 'Croatia',
      'detailed': True,
      'groups': [
         {'name': 'Group A', 'teams': [{'name': 'Uruguay', 'pts': 9, 'mp': 3, 'w': 3, 'd': 0, 'l': 0}, {'name': 'Russia', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Saudi Arabia', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'Egypt', 'pts': 0, 'mp': 3, 'w': 0, 'd': 0, 'l': 3}], 'matches': []},
         {'name': 'Group B', 'teams': [{'name': 'Spain', 'pts': 5, 'mp': 3, 'w': 1, 'd': 2, 'l': 0}, {'name': 'Portugal', 'pts': 5, 'mp': 3, 'w': 1, 'd': 2, 'l': 0}, {'name': 'Iran', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Morocco', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []},
         {'name': 'Group C', 'teams': [{'name': 'France', 'pts': 7, 'mp': 3, 'w': 2, 'd': 1, 'l': 0}, {'name': 'Denmark', 'pts': 5, 'mp': 3, 'w': 1, 'd': 2, 'l': 0}, {'name': 'Peru', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'Australia', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []},
         {'name': 'Group D', 'teams': [{'name': 'Croatia', 'pts': 9, 'mp': 3, 'w': 3, 'd': 0, 'l': 0}, {'name': 'Argentina', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Nigeria', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'Iceland', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []},
         {'name': 'Group E', 'teams': [{'name': 'Brazil', 'pts': 7, 'mp': 3, 'w': 2, 'd': 1, 'l': 0}, {'name': 'Switzerland', 'pts': 5, 'mp': 3, 'w': 1, 'd': 2, 'l': 0}, {'name': 'Serbia', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'Costa Rica', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []},
         {'name': 'Group F', 'teams': [{'name': 'Sweden', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Mexico', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'South Korea', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'Germany', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}], 'matches': []},
         {'name': 'Group G', 'teams': [{'name': 'Belgium', 'pts': 9, 'mp': 3, 'w': 3, 'd': 0, 'l': 0}, {'name': 'England', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Tunisia', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'Panama', 'pts': 0, 'mp': 3, 'w': 0, 'd': 0, 'l': 3}], 'matches': []},
         {'name': 'Group H', 'teams': [{'name': 'Colombia', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Japan', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Senegal', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Poland', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}], 'matches': []}
      ],
      'knockout': {
        'roundOf16': [
          {'team1': 'Uruguay', 'score1': '2', 'team2': 'Portugal', 'score2': '1'},
          {'team1': 'France', 'score1': '4', 'team2': 'Argentina', 'score2': '3'},
          {'team1': 'Brazil', 'score1': '2', 'team2': 'Mexico', 'score2': '0'},
          {'team1': 'Belgium', 'score1': '3', 'team2': 'Japan', 'score2': '2'},
          {'team1': 'Spain', 'score1': '1 (3)', 'team2': 'Russia', 'score2': '1 (4)'},
          {'team1': 'Croatia', 'score1': '1 (3)', 'team2': 'Denmark', 'score2': '1 (2)'},
          {'team1': 'Sweden', 'score1': '1', 'team2': 'Switzerland', 'score2': '0'},
          {'team1': 'Colombia', 'score1': '1 (3)', 'team2': 'England', 'score2': '1 (4)'}
        ],
        'quarterFinals': [
          {'team1': 'Uruguay', 'score1': '0', 'team2': 'France', 'score2': '2'},
          {'team1': 'Brazil', 'score1': '1', 'team2': 'Belgium', 'score2': '2'},
          {'team1': 'Russia', 'score1': '2 (3)', 'team2': 'Croatia', 'score2': '2 (4)'},
          {'team1': 'Sweden', 'score1': '0', 'team2': 'England', 'score2': '2'}
        ],
        'semiFinals': [
          {'team1': 'France', 'score1': '1', 'team2': 'Belgium', 'score2': '0'},
          {'team1': 'Croatia', 'score1': '2', 'team2': 'England', 'score2': '1'}
        ],
        'thirdPlace': [
          {'team1': 'Belgium', 'score1': '2', 'team2': 'England', 'score2': '0'}
        ],
        'final': [
          {'team1': 'France', 'score1': '4', 'team2': 'Croatia', 'score2': '2'}
        ]
      }
    },
    {
      'year': 2014,
      'host': 'Brazil',
      'winner': 'Germany',
      'runnerUp': 'Argentina',
      'detailed': True,
      'groups': [
         {'name': 'Group A', 'teams': [{'name': 'Brazil', 'pts': 7, 'mp': 3, 'w': 2, 'd': 1, 'l': 0}, {'name': 'Mexico', 'pts': 7, 'mp': 3, 'w': 2, 'd': 1, 'l': 0}, {'name': 'Croatia', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'Cameroon', 'pts': 0, 'mp': 3, 'w': 0, 'd': 0, 'l': 3}], 'matches': []},
         {'name': 'Group B', 'teams': [{'name': 'Netherlands', 'pts': 9, 'mp': 3, 'w': 3, 'd': 0, 'l': 0}, {'name': 'Chile', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Spain', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'Australia', 'pts': 0, 'mp': 3, 'w': 0, 'd': 0, 'l': 3}], 'matches': []},
         {'name': 'Group C', 'teams': [{'name': 'Colombia', 'pts': 9, 'mp': 3, 'w': 3, 'd': 0, 'l': 0}, {'name': 'Greece', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Ivory Coast', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'Japan', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []},
         {'name': 'Group D', 'teams': [{'name': 'Costa Rica', 'pts': 7, 'mp': 3, 'w': 2, 'd': 1, 'l': 0}, {'name': 'Uruguay', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Italy', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'England', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []},
         {'name': 'Group E', 'teams': [{'name': 'France', 'pts': 7, 'mp': 3, 'w': 2, 'd': 1, 'l': 0}, {'name': 'Switzerland', 'pts': 6, 'mp': 3, 'w': 2, 'd': 0, 'l': 1}, {'name': 'Ecuador', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Honduras', 'pts': 0, 'mp': 3, 'w': 0, 'd': 0, 'l': 3}], 'matches': []},
         {'name': 'Group F', 'teams': [{'name': 'Argentina', 'pts': 9, 'mp': 3, 'w': 3, 'd': 0, 'l': 0}, {'name': 'Nigeria', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Bosnia and Herzegovina', 'pts': 3, 'mp': 3, 'w': 1, 'd': 0, 'l': 2}, {'name': 'Iran', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []},
         {'name': 'Group G', 'teams': [{'name': 'Germany', 'pts': 7, 'mp': 3, 'w': 2, 'd': 1, 'l': 0}, {'name': 'United States', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Portugal', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Ghana', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []},
         {'name': 'Group H', 'teams': [{'name': 'Belgium', 'pts': 9, 'mp': 3, 'w': 3, 'd': 0, 'l': 0}, {'name': 'Algeria', 'pts': 4, 'mp': 3, 'w': 1, 'd': 1, 'l': 1}, {'name': 'Russia', 'pts': 2, 'mp': 3, 'w': 0, 'd': 2, 'l': 1}, {'name': 'South Korea', 'pts': 1, 'mp': 3, 'w': 0, 'd': 1, 'l': 2}], 'matches': []}
      ],
      'knockout': {
        'roundOf16': [
          {'team1': 'Brazil', 'score1': '1 (3)', 'team2': 'Chile', 'score2': '1 (2)'},
          {'team1': 'Colombia', 'score1': '2', 'team2': 'Uruguay', 'score2': '0'},
          {'team1': 'Netherlands', 'score1': '2', 'team2': 'Mexico', 'score2': '1'},
          {'team1': 'Costa Rica', 'score1': '1 (5)', 'team2': 'Greece', 'score2': '1 (3)'},
          {'team1': 'France', 'score1': '2', 'team2': 'Nigeria', 'score2': '0'},
          {'team1': 'Germany', 'score1': '2', 'team2': 'Algeria', 'score2': '1'},
          {'team1': 'Argentina', 'score1': '1', 'team2': 'Switzerland', 'score2': '0'},
          {'team1': 'Belgium', 'score1': '2', 'team2': 'United States', 'score2': '1'}
        ],
        'quarterFinals': [
          {'team1': 'Brazil', 'score1': '2', 'team2': 'Colombia', 'score2': '1'},
          {'team1': 'Netherlands', 'score1': '0 (4)', 'team2': 'Costa Rica', 'score2': '0 (3)'},
          {'team1': 'France', 'score1': '0', 'team2': 'Germany', 'score2': '1'},
          {'team1': 'Argentina', 'score1': '1', 'team2': 'Belgium', 'score2': '0'}
        ],
        'semiFinals': [
          {'team1': 'Brazil', 'score1': '1', 'team2': 'Germany', 'score2': '7'},
          {'team1': 'Netherlands', 'score1': '0 (2)', 'team2': 'Argentina', 'score2': '0 (4)'}
        ],
        'thirdPlace': [
          {'team1': 'Brazil', 'score1': '0', 'team2': 'Netherlands', 'score2': '3'}
        ],
        'final': [
          {'team1': 'Germany', 'score1': '1', 'team2': 'Argentina', 'score2': '0'}
        ]
      }
    },
    { 'year': 2010, 'host': 'South Africa', 'winner': 'Spain', 'runnerUp': 'Netherlands', 'detailed': False },
    { 'year': 2006, 'host': 'Germany', 'winner': 'Italy', 'runnerUp': 'France', 'detailed': False },
    { 'year': 2002, 'host': 'South Korea / Japan', 'winner': 'Brazil', 'runnerUp': 'Germany', 'detailed': False },
    { 'year': 1998, 'host': 'France', 'winner': 'France', 'runnerUp': 'Brazil', 'detailed': False },
    { 'year': 1994, 'host': 'United States', 'winner': 'Brazil', 'runnerUp': 'Italy', 'detailed': False },
    { 'year': 1990, 'host': 'Italy', 'winner': 'West Germany', 'runnerUp': 'Argentina', 'detailed': False },
    { 'year': 1986, 'host': 'Mexico', 'winner': 'Argentina', 'runnerUp': 'West Germany', 'detailed': False },
    { 'year': 1982, 'host': 'Spain', 'winner': 'Italy', 'runnerUp': 'West Germany', 'detailed': False },
    { 'year': 1978, 'host': 'Argentina', 'winner': 'Argentina', 'runnerUp': 'Netherlands', 'detailed': False },
    { 'year': 1974, 'host': 'West Germany', 'winner': 'West Germany', 'runnerUp': 'Netherlands', 'detailed': False },
    { 'year': 1970, 'host': 'Mexico', 'winner': 'Brazil', 'runnerUp': 'Italy', 'detailed': False },
    { 'year': 1966, 'host': 'England', 'winner': 'England', 'runnerUp': 'West Germany', 'detailed': False },
    { 'year': 1962, 'host': 'Chile', 'winner': 'Brazil', 'runnerUp': 'Czechoslovakia', 'detailed': False },
    { 'year': 1958, 'host': 'Sweden', 'winner': 'Brazil', 'runnerUp': 'Sweden', 'detailed': False },
    { 'year': 1954, 'host': 'Switzerland', 'winner': 'West Germany', 'runnerUp': 'Hungary', 'detailed': False },
    { 'year': 1950, 'host': 'Brazil', 'winner': 'Uruguay', 'runnerUp': 'Brazil', 'detailed': False },
    { 'year': 1938, 'host': 'France', 'winner': 'Italy', 'runnerUp': 'Hungary', 'detailed': False },
    { 'year': 1934, 'host': 'Italy', 'winner': 'Italy', 'runnerUp': 'Czechoslovakia', 'detailed': False },
    { 'year': 1930, 'host': 'Uruguay', 'winner': 'Uruguay', 'runnerUp': 'Argentina', 'detailed': False }
  ]
}

with open('data.js', 'w') as f:
    f.write('const worldCupDataRaw = ' + json.dumps(data, indent=2) + ';')
