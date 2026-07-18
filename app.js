document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app');
    const homeLink = document.getElementById('home-link');
    let worldCupData = [
        ...worldCupDataRaw.editions.slice(0, 3),
        ...(typeof worldCupData2010s !== 'undefined' ? worldCupData2010s : []),
        ...(typeof worldCupData1990s !== 'undefined' ? worldCupData1990s : []),
        ...(typeof worldCupData1970s !== 'undefined' ? worldCupData1970s : []),
        ...(typeof worldCupDataClassic !== 'undefined' ? worldCupDataClassic : [])
    ];

    // Retroactively apply the modern 3-point system to all historical data for standard visualization
    worldCupData.forEach(edition => {
        if (edition.groups) {
            edition.groups.forEach(group => {
                group.teams.forEach(team => {
                    if (team.w !== undefined && team.d !== undefined) {
                        team.pts = (team.w * 3) + team.d;
                    }
                });
            });
        }
    });

    const countryCodes = {
        "Netherlands": "nl", "Senegal": "sn", "Ecuador": "ec", "Qatar": "qa",
        "England": "gb-eng", "United States": "us", "Iran": "ir", "Wales": "gb-wls",
        "Argentina": "ar", "Poland": "pl", "Mexico": "mx", "Saudi Arabia": "sa",
        "France": "fr", "Australia": "au", "Tunisia": "tn", "Denmark": "dk",
        "Japan": "jp", "Spain": "es", "Germany": "de", "Costa Rica": "cr",
        "Morocco": "ma", "Croatia": "hr", "Belgium": "be", "Canada": "ca",
        "Brazil": "br", "Switzerland": "ch", "Cameroon": "cm", "Serbia": "rs",
        "Portugal": "pt", "South Korea": "kr", "Uruguay": "uy", "Ghana": "gh",
        "Russia": "ru", "Egypt": "eg", "Peru": "pe", "Nigeria": "ng", "Iceland": "is",
        "Sweden": "se", "Colombia": "co", "Panama": "pa", "Chile": "cl",
        "Greece": "gr", "Ivory Coast": "ci", "Italy": "it", "Honduras": "hn",
        "Bosnia and Herzegovina": "ba", "Algeria": "dz", "West Germany": "de",
        "Czechoslovakia": "cz", "Hungary": "hu", "Soviet Union": "ru"
    };

    function getFlagHtml(teamName) {
        const code = countryCodes[teamName];
        if (code) {
            return `<img src="https://flagcdn.com/24x18/${code}.png" class="flag-icon" alt="${teamName} flag">`;
        }
        return `<span class="flag-placeholder">🏳️</span>`;
    }

    // Initial render
    renderHome();

    homeLink.addEventListener('click', () => {
        renderHome();
    });

    function renderHome() {
        appContainer.innerHTML = `
            <div class="details-header">
                <h1>All World Cup Editions</h1>
            </div>
            <div class="editions-grid" id="editions-grid"></div>
        `;

        const grid = document.getElementById('editions-grid');

        worldCupData.forEach((edition, index) => {
            const card = document.createElement('div');
            card.className = 'edition-card';
            card.innerHTML = `
                <div class="edition-year">${edition.year}</div>
                <div class="edition-host">${edition.host}</div>
                <div class="edition-winner">🏆 ${getFlagHtml(edition.winner)} ${edition.winner}</div>
            `;
            card.addEventListener('click', () => renderEdition(index));
            grid.appendChild(card);
        });
    }

    function renderEdition(index) {
        const edition = worldCupData[index];
        
        let html = `
            <button class="back-btn" id="back-btn">← Back to All Editions</button>
            <div class="details-header">
                <h1>${edition.year} FIFA World Cup™</h1>
                <p>Hosted by ${edition.host}</p>
                <h2>🏆 Winner: ${getFlagHtml(edition.winner)} ${edition.winner}</h2>
                <p>Runner-up: ${getFlagHtml(edition.runnerUp)} ${edition.runnerUp}</p>
            </div>
        `;

        if (edition.detailed) {
            html += renderGroups(edition.groups);
            html += renderKnockout(edition.knockout);
        } else {
            html += `
                <div class="no-data">
                    <p>Detailed group and knockout data for this edition is not yet available in the local database.</p>
                </div>
            `;
        }

        appContainer.innerHTML = html;

        document.getElementById('back-btn').addEventListener('click', renderHome);
    }

    function renderGroups(groups) {
        if (!groups || groups.length === 0) return '';
        
        let html = `
            <h2 class="section-title">Group Stage</h2>
            <div class="groups-container">
        `;

        groups.forEach(group => {
            html += `
                <div class="group-table-wrap">
                    <h3>${group.name}</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Team</th>
                                <th>MP</th>
                                <th>W</th>
                                <th>D</th>
                                <th>L</th>
                                <th>Pts</th>
                            </tr>
                        </thead>
                        <tbody>
            `;

            // Assume top 2 qualify
            group.teams.forEach((team, idx) => {
                const qualifiedClass = idx < 2 ? 'qualified' : '';
                html += `
                    <tr class="${qualifiedClass}">
                        <td class="team-name-cell">${getFlagHtml(team.name)} ${team.name}</td>
                        <td>${team.mp !== undefined ? team.mp : '-'}</td>
                        <td>${team.w !== undefined ? team.w : '-'}</td>
                        <td>${team.d !== undefined ? team.d : '-'}</td>
                        <td>${team.l !== undefined ? team.l : '-'}</td>
                        <td><strong>${team.pts !== undefined ? team.pts : '-'}</strong></td>
                    </tr>
                `;
            });

            html += `
                        </tbody>
                    </table>
            `;

            if (group.matches && group.matches.length > 0) {
                html += `<div class="matches-list">`;
                group.matches.forEach(match => {
                    html += `
                        <div class="match-item">
                            <span>${getFlagHtml(match.team1)} ${match.team1}</span>
                            <span><strong>${match.score1} - ${match.score2}</strong></span>
                            <span>${match.team2} ${getFlagHtml(match.team2)}</span>
                        </div>
                    `;
                });
                html += `</div>`;
            }

            html += `
                </div>
            `;
        });

        html += `</div>`;
        return html;
    }

    function renderKnockout(knockout) {
        if (!knockout) return '';

        let html = `
            <h2 class="section-title">Knockout Stage</h2>
            <div class="bracket-wrapper">
                <div class="bracket">
        `;

        const rounds = [
            { key: 'roundOf16', title: 'Round of 16' },
            { key: 'quarterFinals', title: 'Quarter-finals' },
            { key: 'semiFinals', title: 'Semi-finals' },
            { key: 'final', title: 'Final' }
        ];

        function determineWinner(s1, s2) {
            function parseScore(s) {
                if (typeof s !== 'string') s = String(s);
                const parts = s.split('(');
                const goals = parseInt(parts[0].trim(), 10) || 0;
                const pens = parts.length > 1 ? parseInt(parts[1].replace(')', '').trim(), 10) : -1;
                return { goals, pens };
            }
            const p1 = parseScore(s1);
            const p2 = parseScore(s2);
            if (p1.goals > p2.goals) return 1;
            if (p2.goals > p1.goals) return 2;
            if (p1.pens > p2.pens) return 1;
            if (p2.pens > p1.pens) return 2;
            return 0;
        }

        rounds.forEach(round => {
            if (knockout[round.key]) {
                html += `
                    <div class="round ${round.key}">
                        <h4>${round.title}</h4>
                `;

                knockout[round.key].forEach(match => {
                    const winner = determineWinner(match.score1, match.score2);
                    const t1Class = winner === 1 ? 'winner-bg' : (winner === 2 ? 'loser-bg' : '');
                    const t2Class = winner === 2 ? 'winner-bg' : (winner === 1 ? 'loser-bg' : '');

                    html += `
                        <div class="matchup">
                            <div class="team ${t1Class}">
                                <span class="team-name-cell">${getFlagHtml(match.team1)} ${match.team1}</span>
                                <span class="score">${match.score1}</span>
                            </div>
                            <div class="team ${t2Class}">
                                <span class="team-name-cell">${getFlagHtml(match.team2)} ${match.team2}</span>
                                <span class="score">${match.score2}</span>
                            </div>
                        </div>
                    `;
                });

                html += `</div>`;
            }
        });

        html += `</div></div>`;
        
        if (knockout.thirdPlace) {
             html += `
                <div style="margin-top: 3rem;">
                    <h2 class="section-title">Third Place Play-off</h2>
                    <div class="bracket">
                        <div class="round" style="min-width: 300px;">
             `;
             knockout.thirdPlace.forEach(match => {
                const winner = determineWinner(match.score1, match.score2);
                const t1Class = winner === 1 ? 'winner-bg' : (winner === 2 ? 'loser-bg' : '');
                const t2Class = winner === 2 ? 'winner-bg' : (winner === 1 ? 'loser-bg' : '');

                html += `
                    <div class="matchup">
                        <div class="team ${t1Class}">
                            <span class="team-name-cell">${getFlagHtml(match.team1)} ${match.team1}</span>
                            <span class="score">${match.score1}</span>
                        </div>
                        <div class="team ${t2Class}">
                            <span class="team-name-cell">${getFlagHtml(match.team2)} ${match.team2}</span>
                            <span class="score">${match.score2}</span>
                        </div>
                    </div>
                `;
            });
            html += `</div></div></div>`;
        }

        return html;
    }
});
