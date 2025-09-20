document.addEventListener('DOMContentLoaded', function () {
            var calendarGrid = document.getElementById('calendar-grid');
            var prayerTimesContent = document.getElementById('prayer-times-content');
            
            // --- Configuration ---
            var ramadanStartDate = new Date('2026-02-27T00:00:00'); // Note: Set to Feb 27 to make Feb 28 Day 1
            
            // Simulate current date for demonstration. In a real scenario, you'd use new Date().
            // Let's simulate the 5th day of Ramadan 2026 (March 3, 2026)
            var today = new Date('2026-03-03T12:00:00');

            var timeDiff = today.getTime() - ramadanStartDate.getTime();
            var currentRamadanDay = timeDiff > 0 ? Math.ceil(timeDiff / (1000 * 3600 * 24)) : 0;

            var dailyReflections = [
                { quote: "The month of Ramadhan is that in which the Qur'an was revealed, a guidance for the people and clear proofs of guidance and criterion.", source: "Quran 2:185" },
                { quote: "Fasting is a shield, it will protect you from the hellfire and prevent you from sins.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "Verily, with hardship, there is relief.", source: "Quran 94:6" },
                { quote: "The best charity is that given in Ramadan.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "He has succeeded who purifies himself.", source: "Quran 87:14" },
                { quote: "Whoever prays at night in Ramadan out of faith and in the hope of reward, his previous sins will be forgiven.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "So remember Me; I will remember you. And be grateful to Me and do not deny Me.", source: "Quran 2:152" },
                { quote: "A kind word is a form of charity.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "Indeed, the most noble of you in the sight of Allah is the most righteous of you.", source: "Quran 49:13" },
                { quote: "Do not belittle any good deed, even meeting your brother with a cheerful face.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "And whoever fears Allah - He will make for him a way out.", source: "Quran 65:2" },
                { quote: "The deeds most loved by Allah are those done regularly, even if they are small.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "Is there any reward for good other than good?", source: "Quran 55:60" },
                { quote: "Control your tongue, let your house be enough for you, and weep for your sins.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "And hold firmly to the rope of Allah all together and do not become divided.", source: "Quran 3:103" },
                { quote: "Whoever feeds a fasting person will have a reward like that of the fasting person, without any reduction in his reward.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "Call upon Me; I will respond to you.", source: "Quran 40:60" },
                { quote: "The strong man is not the one who can wrestle, but the strong man is the one who can control himself when he is angry.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "And We have already created man and know what his soul whispers to him, and We are closer to him than his jugular vein.", source: "Quran 50:16" },
                { quote: "Make things easy for the people, and do not make it difficult for them.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "Indeed, my prayer, my rites of sacrifice, my living and my dying are for Allah, Lord of the worlds.", source: "Quran 6:162" },
                { quote: "The upper hand is better than the lower hand.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "So which of the favors of your Lord would you deny?", source: "Quran 55:13" },
                { quote: "Take benefit of five before five: Your youth before your old age, your health before your sickness, your wealth before your poverty, your free time before you are preoccupied, and your life before your death.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "And whoever relies upon Allah - then He is sufficient for him.", source: "Quran 65:3" },
                { quote: "The seeking of knowledge is obligatory for every Muslim.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.", source: "Quran 2:153" },
                { quote: "Allah is Gentle and loves gentleness.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "There is a gate in Paradise called Ar-Raiyan, and those who observe fasts will enter through it on the Day of Resurrection.", source: "Prophet Muhammad (ﷺ)" },
                { quote: "On that night, the angels and the Spirit descend by the permission of their Lord for every matter. Peace it is until the emergence of dawn.", source: "Quran 97:4-5" }
            ];

            // --- Generate Calendar Days ---
            for (let i = 1; i <= 30; i++) {
                const dayCard = document.createElement('div');
                dayCard.className = 'calendar-day';
                
                const dayDate = new Date(ramadanStartDate);
                dayDate.setDate(ramadanStartDate.getDate() + i);
                
                const formattedDate = dayDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                
                dayCard.innerHTML = `
                    <div class="day-number">${i}</div>
                    <div class="day-date">${formattedDate}</div>
                `;
                
                if (i === currentRamadanDay) {
                    dayCard.classList.add('active');
                }

                // Add modal trigger
                dayCard.setAttribute('data-bs-toggle', 'modal');
                dayCard.setAttribute('data-bs-target', '#dayModal');
                dayCard.setAttribute('data-quote', dailyReflections[i-1].quote);
                dayCard.setAttribute('data-source', dailyReflections[i-1].source);
                
                calendarGrid.appendChild(dayCard);
            }

            // --- Fetch Prayer Times ---
            async function getPrayerTimes() {
                var city = 'Karachi';
                var country = 'Pakistan';
                var method = 2; // ISNA
                var todayFormatted = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;

                var apiUrl = `https://api.aladhan.com/v1/timingsByCity/${todayFormatted}?city=${city}&country=${country}&method=${method}`;

                try {
                   var response = await fetch(apiUrl);
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    var data = await response.json();
                    var timings = data.data.timings;

                    var prayerOrder = {
                        Fajr: 'fa-cloud-moon',
                        Dhuhr: 'fa-sun',
                        Asr: 'fa-cloud-sun',
                        Maghrib: 'fa-cloud-arrow-down',
                        Isha: 'fa-moon'
                    };

                    let content = '';
                    for (const prayer in prayerOrder) {
                        content += `
                            <div class="prayer-time">
                                <span class="prayer-name"><i class="fas ${prayerOrder[prayer]} me-2 text-secondary"></i>${prayer}</span>
                                <span class="prayer-value">${timings[prayer]}</span>
                            </div>
                        `;
                    }
                    prayerTimesContent.innerHTML = content;

                } catch (error) {
                    console.error("Could not fetch prayer times:", error);
                    prayerTimesContent.innerHTML = '<div class="text-danger">Could not load prayer times. Please try again later.</div>';
                }
            }

            getPrayerTimes();
            
            // --- Modal Logic ---
            var dayModal = document.getElementById('dayModal');
            dayModal.addEventListener('show.bs.modal', function (event) {
                var button = event.relatedTarget;
                var quote = button.getAttribute('data-quote');
                var source = button.getAttribute('data-source');

                var modalQuote = dayModal.querySelector('#modal-quote');
                var modalSource = dayModal.querySelector('#modal-source');

                modalQuote.textContent = `"${quote}"`;
                modalSource.textContent = source;
            });
        });
