 const cyberThreatsData = [
            {
                name: "Malware",
                shortDesc: "Any software designed to cause harm to a computer system or steal data.",
                fullDesc: "Malware (malicious software) is an umbrella term for any intrusive software designed to damage, disrupt, or gain unauthorized access to computer systems. It includes viruses, worms, Trojans, spyware, and more. It often aims to compromise confidentiality, integrity, or availability of data.",
                videoLink:"https://youtu.be/mqzP7gJDM2s?si=drv0C6JLNL39t7UH"
            },
            {
                name: "Ransomware",
                shortDesc: "Encrypts files and demands payment for decryption.",
                fullDesc: "Ransomware is a type of malware that encrypts a victim's files or locks down their entire system, then demands a ransom payment (usually in cryptocurrency) in exchange for the decryption key or unlocking the system. Failure to pay often results in permanent data loss.",
                videoLink:"https://youtu.be/imNfrtvYYbw?si=lzqEvYJPgiPxa-1t"
            },
            {
                name: "Phishing",
                shortDesc: "Tricking users via fake communications to reveal info.",
                fullDesc: "Phishing is a social engineering technique where attackers send fraudulent communications (often emails) that appear to come from a legitimate source. The goal is to trick individuals into revealing sensitive information like passwords, credit card numbers, or to click on malicious links.",
                videoLink:"https://youtu.be/gWGhUdHItto?si=-5DcLPJW9iSL6tsm"
            },
            {
                name: "DDoS Attack",
                shortDesc: "Overwhelming a server with traffic to disrupt service.",
                fullDesc: "A Distributed Denial-of-Service (DDoS) attack is a malicious attempt to disrupt the normal traffic of a targeted server, service, or network by overwhelming it with a flood of internet traffic from multiple compromised computer systems (botnets). This makes the service unavailable to legitimate users.",
                videoLink:"https://youtu.be/z503nLsfe5s?si=fqZp0R_Q4V0NzLIV"
            },
            {
                name: "Man-in-the-Middle (MitM) Attack",
                shortDesc: "Intercepting communication between two parties.",
                fullDesc: "In a Man-in-the-Middle (MitM) attack, an attacker secretly intercepts and relays communications between two parties who believe they are communicating directly with each other. This allows the attacker to eavesdrop or even alter the conversation or data without either party knowing.",
                videoLink:"https://youtu.be/-enHfpHMBo4?si=3BhwMcg3tHMdIYS6"
            },
            {
                name: "SQL Injection (SQLi)",
                shortDesc: "Injecting malicious SQL queries into database inputs.",
                fullDesc: "SQL Injection (SQLi) is a web security vulnerability that allows an attacker to interfere with the queries an application makes to its database. This can enable the attacker to view data that they are not normally able to retrieve, alter database data, or even execute commands on the database server.",
                videoLink:"https://youtu.be/2OPVViV-GQk?si=88FKpc99kAyP1L7x"
            },
            {
                name: "Insider Threats",
                shortDesc: "Security risks from within an organization.",
                fullDesc: "Insider threats are security risks that originate from within the targeted organization. This could be a current or former employee, contractor, or business associate who has access to the organization's systems and intentionally or unintentionally causes harm (e.g., data theft, system sabotage).",
                videoLink:"https://youtu.be/kjBuztgXyRM?si=AEXfOkP8zQzmpSpr"
            },
            {
                name: "Password Attacks",
                shortDesc: "Attempts to gain unauthorized access via passwords.",
                fullDesc: "Password attacks involve various techniques to crack or guess user passwords. Common methods include Brute Force (trying every possible combination), Dictionary Attacks (using common words), and Credential Stuffing (using leaked username/password pairs from other breaches).",
                videoLink:"https://youtu.be/vKPGZHoHX8k?si=nG5MKKffX52tq_g3"
            },
            {
                name: "Spoofing",
                shortDesc: "Disguising communication from an unknown source as trusted.",
                fullDesc: "Spoofing is when an attacker disguises communication from an unknown source as being from a known, trusted source. This can apply to emails (email spoofing), IP addresses (IP spoofing), or even websites (website spoofing) to trick recipients into believing they are interacting with someone they trust.",
                videoLink:"https://youtu.be/NNdCaNiqqTo?si=fd16YFrutGM4YoCY"
            },
            {
                name: "Supply Chain Attacks",
                shortDesc: "Targeting a less secure element in a product's development.",
                fullDesc: "A supply chain attack targets less secure elements in a software product's development or delivery pipeline. Attackers compromise one component (e.g., a software library, a build tool, or an update mechanism) to covertly distribute malware or backdoors to the legitimate customers of the software.",
                videoLink:"https://www.youtube.com/live/LIkxOiNOkec?si=PK3JA28NaVTmlG_W"
            },
            {
                name: "Zero-Day Exploits",
                shortDesc: "Attacks exploiting a software vulnerability before the vendor knows about it or releases a fix.",
                fullDesc: "A Zero-Day Exploit targets a **vulnerability that is unknown to the software vendor** and for which no security patch (a 'fix') currently exists. This makes the attack highly dangerous as traditional security defenses are often powerless until the vendor releases an emergency patch.",
                videoLink:"https://youtu.be/w5MV1Jeo76g?si=AUUZ3NrYbf2KiHf2"
            },
            {
                name: "Cross-Site Scripting (XSS)",
                shortDesc: "Injecting malicious client-side scripts (like JavaScript) into a legitimate website.",
                fullDesc: "XSS is a web security flaw where an attacker inserts **malicious code into a trusted website**. When a user visits the compromised page, their browser executes the script, allowing the attacker to steal user cookies, session tokens, or redirect the user to a malicious site.",
                videoLink:"https://youtu.be/z4LhLJnmoZ0?si=8KDYhZrlQMgnwlWJ"
            },
            {
                name: "Advanced Persistent Threats (APTs)",
                shortDesc: "Long-term, highly targeted attacks where the intruder remains hidden for extended periods.",
                fullDesc: "An APT is a stealthy, ongoing campaign where a well-funded threat actor (often a nation-state) gains unauthorized access to a network and maintains a **persistent presence** over a long time. The primary goal is usually continuous data exfiltration (theft) or espionage, not destruction.",
                videoLink:"https://youtu.be/49iU-0Focsk?si=bbgxJJz0vXrlUBQ0"
            },
            {
                name: "Business Email Compromise (BEC)",
                shortDesc: "Scams using compromised email to trick employees into transferring funds.",
                fullDesc: "BEC involves an attacker compromising a legitimate corporate email account and using it to send fraudulent requests, typically targeting finance departments. The goal is to deceive employees or partners into making an **unauthorized wire transfer** to the attacker's account.",
                videoLink:"https://youtu.be/GoQHsMnQJ9c?si=prrfFlO9iWpwS0Fv"
            },
            {
                name: "Vishing and Smishing",
                shortDesc: "Social engineering conducted via fraudulent voice calls (Vishing) or text messages (Smishing).",
                fullDesc: "These are specialized phishing attacks. Vishing uses phone systems to trick targets into giving up personal data. Smishing uses SMS text messages containing malicious links or requests for credentials, exploiting urgency or fear to make the victim act quickly.",
                videoLink:"https://youtu.be/ZOZGQeG8avQ?si=vazcqxyIPACqONPj"
            },
            {
                name: "Eavesdropping Attack (Sniffing)",
                shortDesc: "Intercepting and monitoring network traffic to capture unencrypted data.",
                fullDesc: "An Eavesdropping Attack involves monitoring data packets traveling across a network. If the communication is not secured with strong encryption (like HTTPS), the attacker can 'sniff' the traffic and **read sensitive information** (passwords, private messages) as it passes through the network.",
                videoLink:"https://youtu.be/SRBXcbCZPUw?si=FE2NvMziOP-pB7FY"
            },
            {
                name: "Cryptojacking",
                shortDesc: "Secretly hijacking a victim's computing power to mine cryptocurrency for the attacker.",
                fullDesc: "Cryptojacking occurs when an attacker deploys hidden code (either via a malicious website or malware) that uses the victim's CPU and GPU resources to **mine virtual currency**. This slows down the victim's device, increases electricity bills, and generates passive income for the hacker.",
                videoLink:"https://youtu.be/C3oN9kXTbhw?si=sxeWCQd_K65L7WgG"
            },
            {
                name: "Typosquatting/URL Hijacking",
                shortDesc: "Registering slightly misspelled domain names to capture mistyped website traffic.",
                fullDesc: "This threat involves registering domain names that are **common misspellings** of popular, legitimate websites (e.g., 'amazonn.com'). Users who make a typo are redirected to the attacker's site, which is often used for phishing, serving malware, or displaying intrusive ads.",
                videoLink:"https://youtu.be/ZhihI1Pfqw8?si=PxLfGE-9EwSWS2xt"
            },
            {
                name: "Watering Hole Attack",
                shortDesc: "Infecting a third-party website frequently visited by a specific target group.",
                fullDesc: "A Watering Hole Attack is highly targeted. The attacker identifies a website their target group (e.g., employees of a certain company) regularly visits, compromises that site with malware, and **waits for the victim to visit** to infect their machine.",
                videoLink:"https://youtu.be/pjjZ5yr3e3Y?si=YE-NG2FVhSsZk2Vs"
            },
            {
                name: "Fileless Malware Attack",
                shortDesc: "Malicious code that resides only in memory (RAM) and uses native system tools, avoiding traditional antivirus detection.",
                fullDesc: "This stealthy attack avoids leaving file artifacts on the hard drive. The malicious code runs directly in system memory (RAM), using legitimate operating system tools and processes (like PowerShell or WMI) to carry out its functions, making it exceptionally difficult for signature-based security software to detect.",
                videoLink:"https://youtu.be/F0RpOUxe1Z8?si=jZpA91x9IIIIFLTG"
            }
        ];

        const listContainer = document.getElementById('threatsContainer');
        const modalOverlay = document.getElementById('threatModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        const closeModalBtn = document.getElementById('closeModal');
        const modalVideoLink = document.getElementById('modalVideoLink');

        // Function to render the list items
        function renderThreats() {
            cyberThreatsData.forEach((threat, index) => {
                const listItem = document.createElement('li');
                listItem.innerHTML = `
                    <h3>${index + 1}. ${threat.name}</h3>
                    <p>${threat.shortDesc}</p>
                    <button class="read-more-btn" data-threat-index="${index}">Read More</button>
                `;
                listContainer.appendChild(listItem);
            });
        }

    
        listContainer.addEventListener('click', function(event) {
            if (event.target.classList.contains('read-more-btn')) {
                const threatIndex = event.target.dataset.threatIndex;
                const threat = cyberThreatsData[threatIndex];
                
                modalTitle.textContent = threat.name;
                modalDescription.textContent = threat.fullDesc;
                modalVideoLink.href = threat.videoLink; 
                modalOverlay.classList.add('active'); 
            }
        });

        closeModalBtn.addEventListener('click', function() {
            modalOverlay.classList.remove('active'); 
        });

        modalOverlay.addEventListener('click', function(event) {
            if (event.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });

        // Initial render when the page loads
        renderThreats();