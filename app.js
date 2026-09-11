document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app');
    const homeLink = document.getElementById('home-link');
    let worldCupData = [
        ...(typeof worldCupData2020s !== 'undefined' ? worldCupData2020s : []),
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

    const hostThemes = {
        "Qatar": ["#6d1f45", "#f4d9e5"],
        "Russia": ["#075ca8", "#e31d3b"],
        "Brazil": ["#16823b", "#f7c928"],
        "South Africa": ["#d4472f", "#f1c40f"],
        "Germany": ["#22252a", "#d6aa3d"],
        "South Korea / Japan": ["#c92a39", "#2468a2"],
        "France": ["#1d4e9e", "#ed2939"],
        "United States": ["#1f4e9e", "#c73545"],
        "Mexico": ["#006847", "#ce1126"],
        "Argentina": ["#4ca6d8", "#f4c542"],
        "Spain": ["#aa151b", "#f1bf00"],
        "West Germany": ["#333333", "#d6aa3d"],
        "England": ["#173f8a", "#cf142b"],
        "Chile": ["#d52b1e", "#0039a6"],
        "Sweden": ["#1665a3", "#f4c300"],
        "Switzerland": ["#d52b1e", "#ffffff"],
        "Italy": ["#008c45", "#cd212a"],
        "Uruguay": ["#3a9bd9", "#ffffff"]
    };

    const fallbackPhoto = 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=85';
    const photoGallery = [
        { year: '2022', label: 'Lionel Messi · Argentina', image: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Lionel_Messi_20180626.jpg' },
        { year: '2018', label: 'France · Champions', image: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/FIFA_World_Cup_2018_Final_14_Tasnim.jpg' },
        { year: '2014', label: 'Philipp Lahm · Germany', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Germany_champions_2014_FIFA_World_Cup.jpg/960px-Germany_champions_2014_FIFA_World_Cup.jpg' },
        { year: '2010', label: 'Iker Casillas · Spain', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/2010_FIFA_World_Cup_Spain_with_cup.JPG/960px-2010_FIFA_World_Cup_Spain_with_cup.JPG' },
        { year: '2006', label: 'Fabio Cannavaro · Italy', image: 'https://upload.wikimedia.org/wikipedia/commons/7/74/Italy_2006_FIFA_World_Cup_Champion_-_Melandri%2C_Napolitano%2C_Cannavaro_and_Lippi.jpg' },
        { year: '2002', label: 'Ronaldo 9 · Brazil', image: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Ronaldo_2002_cropped.jpg' },
        { year: '1986', label: 'Diego Maradona · Argentina', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Maradona_cup_azteca.jpg/960px-Maradona_cup_azteca.jpg' },
        { year: '1970', label: 'Pelé · Brazil', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Pele_celebrating_1970.jpg/960px-Pele_celebrating_1970.jpg' },
        { year: '1966', label: 'Bobby Moore · England', image: fallbackPhoto },
        { year: '1958', label: 'Pelé · Sweden', image: fallbackPhoto }
    ];

    function imageWithFallback(image, alt) {
        return `<img src="${image}" alt="${alt}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackPhoto}'">`;
    }

    function getEditionImage(year) {
        return photoGallery.find(photo => photo.year === String(year))?.image || fallbackPhoto;
    }

    function applyTheme(host) {
        const [primary, secondary] = hostThemes[host] || ["#0e7490", "#f0b429"];
        document.documentElement.style.setProperty('--edition-primary', primary);
        document.documentElement.style.setProperty('--edition-secondary', secondary);
    }

    function renderLanding() {
        appContainer.innerHTML = `
            <section class="landing-hero">
                <div class="hero-copy">
                    <p class="eyebrow">FIFA WORLD CUP ARCHIVE</p>
                    <h1>Legends of the <span>beautiful game.</span></h1>
                    <p class="hero-description">Walk through every tournament, every era, and the players who made football history unforgettable.</p>
                    <button class="primary-btn" id="explore-btn">Explore the tournaments <span>→</span></button>
                </div>
                <div class="legends-collage" aria-label="Iconic World Cup players">
                    <figure class="legend-card legend-card-main">${imageWithFallback(photoGallery[6].image, photoGallery[6].label)}<figcaption>${photoGallery[6].label}</figcaption></figure>
                    <figure class="legend-card legend-card-top">${imageWithFallback(photoGallery[5].image, photoGallery[5].label)}<figcaption>${photoGallery[5].label}</figcaption></figure>
                    <figure class="legend-card legend-card-bottom">${imageWithFallback(photoGallery[0].image, photoGallery[0].label)}<figcaption>${photoGallery[0].label}</figcaption></figure>
                    <div class="hero-ball">⚽</div>
                </div>
            </section>
            <section class="photo-wall">
                <div class="photo-wall-heading"><p class="eyebrow">THE MOMENTS</p><h2>Champions in focus.</h2><p>Captains, celebrations and the photographs that define each era.</p></div>
                <div class="photo-grid">${photoGallery.map(photo => `<figure class="archive-photo">${imageWithFallback(photo.image, photo.label)}<figcaption><strong>${photo.year}</strong><span>${photo.label}</span></figcaption></figure>`).join('')}</div>
            </section>
            <section class="legacy-strip">
                <div><strong>22</strong><span>tournaments</span></div>
                <div><strong>1930—2022</strong><span>a century of stories</span></div>
                <div><strong>∞</strong><span>unforgettable moments</span></div>
            </section>
        `;
        document.getElementById('explore-btn').addEventListener('click', renderHome);
    }

    renderLanding();

    homeLink.addEventListener('click', () => {
        renderLanding();
    });

    function renderHome() {
        appContainer.innerHTML = `
            <section class="archive-heading">
                <p class="eyebrow">THE ARCHIVE</p>
                <h1>Choose your <span>era.</span></h1>
                <p>Every host, winner, group table and knockout journey in one place.</p>
            </section>
            <div class="editions-grid" id="editions-grid"></div>
        `;

        const grid = document.getElementById('editions-grid');

        worldCupData.forEach((edition, index) => {
            const card = document.createElement('div');
            card.className = 'edition-card';
            const [primary, secondary] = hostThemes[edition.host] || ['#0e7490', '#f0b429'];
            card.style.setProperty('--card-primary', primary);
            card.style.setProperty('--card-secondary', secondary);
            card.innerHTML = `
                <div class="card-ribbon">${edition.detailed ? 'FULL ARCHIVE' : 'TOURNAMENT'}</div>
                <img class="edition-photo" src="${getEditionImage(edition.year)}" alt="${edition.year} World Cup archive" loading="lazy" onerror="this.onerror=null;this.src='${fallbackPhoto}'">
                <div class="edition-year">${edition.year}</div>
                <div class="edition-host">${edition.host}</div>
                <div class="edition-winner">🏆 ${getFlagHtml(edition.winner)} ${edition.winner}</div>
                <span class="card-arrow">↗</span>
            `;
            card.addEventListener('click', () => renderEdition(index));
            grid.appendChild(card);
        });
    }

    function renderEdition(index) {
        const edition = worldCupData[index];
        applyTheme(edition.host);
        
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

        document.getElementById('back-btn').addEventListener('click', () => {
            window.currentKnockoutData = null;
            renderHome();
        });

        if (edition.detailed && edition.knockout) {
            window.currentKnockoutData = edition.knockout;
            setTimeout(() => drawBracketLines(edition.knockout), 50);
        }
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
                            ${match.date || match.venue ? `<small class="match-meta">${match.date || ''}${match.date && match.venue ? ' · ' : ''}${match.venue || ''}</small>` : ''}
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
                <svg class="bracket-lines" id="bracket-lines"></svg>
                <div class="bracket">
        `;

        const rounds = [
            { key: 'roundOf32', title: 'Round of 32' },
            { key: 'roundOf16', title: 'Round of 16' },
            { key: 'quarterFinals', title: 'Quarter-finals' },
            { key: 'semiFinals', title: 'Semi-finals' }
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

        function renderMatch(match, idStr) {
            const winner = determineWinner(match.score1, match.score2);
            const t1Class = winner === 1 ? 'winner-bg' : (winner === 2 ? 'loser-bg' : '');
            const t2Class = winner === 2 ? 'winner-bg' : (winner === 1 ? 'loser-bg' : '');

            return `
                <div class="matchup" id="${idStr}">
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
        }

        // --- LEFT SIDE ---
        html += `<div class="bracket-side left-side">`;
        rounds.forEach(round => {
            if (knockout[round.key]) {
                const matches = knockout[round.key];
                const half = Math.ceil(matches.length / 2);
                const leftMatches = matches.slice(0, half);
                
                if (leftMatches.length > 0) {
                    html += `<div class="round ${round.key}"><h4>${round.title}</h4>`;
                    leftMatches.forEach((match, idx) => { html += renderMatch(match, `match-left-${round.key}-${idx}`); });
                    html += `</div>`;
                }
            }
        });
        html += `</div>`;

        // --- CENTER ---
        html += `<div class="bracket-center">`;
        if (knockout.final) {
            html += `<div class="round final"><h4>Final</h4>`;
            knockout.final.forEach((match, idx) => { html += renderMatch(match, `match-center-final-${idx}`); });
            html += `</div>`;
        }
        if (knockout.thirdPlace) {
            html += `<div class="round thirdPlace"><h4>Third place</h4>`;
            knockout.thirdPlace.forEach((match, idx) => { html += renderMatch(match, `match-center-thirdPlace-${idx}`); });
            html += `</div>`;
        }
        html += `</div>`;

        // --- RIGHT SIDE ---
        html += `<div class="bracket-side right-side">`;
        rounds.forEach(round => {
            if (knockout[round.key]) {
                const matches = knockout[round.key];
                const half = Math.ceil(matches.length / 2);
                const rightMatches = matches.slice(half);
                
                if (rightMatches.length > 0) {
                    html += `<div class="round ${round.key}"><h4>${round.title}</h4>`;
                    rightMatches.forEach((match, idx) => { html += renderMatch(match, `match-right-${round.key}-${idx}`); });
                    html += `</div>`;
                }
            }
        });
        html += `</div>`;

        html += `</div></div>`;
        return html;
    }

    function drawBracketLines(knockout) {
        if (!knockout) return;
        const svg = document.getElementById('bracket-lines');
        if (!svg) return;
        
        const wrapper = svg.parentElement;
        svg.setAttribute('width', wrapper.scrollWidth);
        svg.setAttribute('height', wrapper.scrollHeight);
        svg.innerHTML = '';
        
        const svgRect = svg.getBoundingClientRect();
        
        function drawLine(id1, id2, side) {
            const el1 = document.getElementById(id1);
            const el2 = document.getElementById(id2);
            if (!el1 || !el2) return;
            
            const r1 = el1.getBoundingClientRect();
            const r2 = el2.getBoundingClientRect();
            
            let startX, startY, endX, endY;
            
            if (side === 'left') {
                startX = r1.right - svgRect.left;
                startY = r1.top + r1.height / 2 - svgRect.top;
                endX = r2.left - svgRect.left;
                endY = r2.top + r2.height / 2 - svgRect.top;
            } else {
                startX = r1.left - svgRect.left;
                startY = r1.top + r1.height / 2 - svgRect.top;
                endX = r2.right - svgRect.left;
                endY = r2.top + r2.height / 2 - svgRect.top;
            }
            
            const midX = startX + (endX - startX) / 2;
            
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('d', `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`);
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', getComputedStyle(document.documentElement).getPropertyValue('--edition-primary').trim());
            path.setAttribute('stroke-opacity', '0.35');
            path.setAttribute('stroke-width', '2.5');
            path.setAttribute('stroke-linecap', 'round');
            svg.appendChild(path);
        }

        const rounds = ['roundOf32', 'roundOf16', 'quarterFinals', 'semiFinals'];
        
        for (let i = 0; i < rounds.length - 1; i++) {
            const currentRound = rounds[i];
            const nextRound = rounds[i+1];
            if (!knockout[currentRound] || !knockout[nextRound]) continue;
            
            const matches = knockout[currentRound];
            const half = Math.ceil(matches.length / 2);
            
            for (let j = 0; j < half; j++) {
                drawLine(`match-left-${currentRound}-${j}`, `match-left-${nextRound}-${Math.floor(j/2)}`, 'left');
            }
            
            for (let j = 0; j < matches.length - half; j++) {
                drawLine(`match-right-${currentRound}-${j}`, `match-right-${nextRound}-${Math.floor(j/2)}`, 'right');
            }
        }
        
        if (knockout.semiFinals && knockout.final) {
            drawLine('match-left-semiFinals-0', 'match-center-final-0', 'left');
            drawLine('match-right-semiFinals-0', 'match-center-final-0', 'right');
        }
    }

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.currentKnockoutData) {
                drawBracketLines(window.currentKnockoutData);
            }
        }, 100);
    });
});
