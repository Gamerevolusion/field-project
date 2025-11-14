const cyberSafetyData = [
            {
                name: "Strong, Unique Passwords",
                shortDesc: "Create complex, unique passwords for every account.",
                fullDesc: "Ensure every online account has a unique password that combines letters (upper and lower case), numbers, and symbols. Never reuse passwords. Use a reputable password manager to securely store and generate these credentials.",
                videoLink:"https://youtu.be/xUp5S0nBnfc?si=J7NDOVHG_SBR168T"
            },
            {
                name: "Multi-Factor Authentication (MFA)",
                shortDesc: "Activate 2FA/MFA on all sensitive accounts (email, banking, social media).",
                fullDesc: "Multi-Factor Authentication (MFA) requires a second form of verification (like a code from your phone) in addition to your password. This is the single most effective defense against credential theft.",
                videoLink:"https://youtu.be/L3alw3iXaio?si=6iHwh97djMt1wkuT"
            },
            {
                name: "Update Software Regularly",
                shortDesc: "Always install operating system and application updates immediately.",
                fullDesc: "Updates often contain crucial security patches that fix 'vulnerabilities' that hackers could exploit. Running outdated software is the most common entry point for malware and exploits.",
                videoLink:"https://youtu.be/DJyPLy07icw?si=qAYNQ6DhgpW9nawP"
            },
            {
                name: "Wary of Phishing Emails",
                shortDesc: "Verify the sender, check links, and never give out personal info via email.",
                fullDesc: "Inspect the sender's email address for slight misspellings, hover over links to see the true URL destination, and be suspicious of messages creating a sense of urgency or demanding financial details.",
                videoLink:"https://youtu.be/o0btqyGWIQw?si=uSNQ8wJEf1_LQymy"
            },
            {
                name: "Antivirus and Anti-Malware",
                shortDesc: "Keep security software installed, running, and updated on all devices.",
                fullDesc: "Install comprehensive anti-malware software that can perform real-time scans and detect malicious files, spyware, and viruses before they can infect your system. Ensure its definitions are current.",
                videoLink:"https://youtu.be/67-5bzc_GKE?si=jeWZm932ZY93c0wH"
            },
            {
                name: "Secure Your Wi-Fi Network",
                shortDesc: "Use WPA3/WPA2 encryption and change the router’s default password.",
                fullDesc: "Encrypt your home Wi-Fi network using WPA3 (or WPA2-PSK AES if WPA3 isn't available). Change the router's default administrative login credentials immediately to prevent unauthorized access.",
                videoLink:"https://youtu.be/_WHynHcXm7c?si=svjq3cUhI_zZ-efq"
            },
            {
                name: "Back Up Your Data",
                shortDesc: "Regularly back up important files using the 3-2-1 rule.",
                fullDesc: "Follow the 3-2-1 rule: Keep 3 copies of your data, on 2 different media types, with 1 copy off-site (like cloud storage). This is crucial for recovering from ransomware and hardware failure.",
                videoLink:"https://youtu.be/Po5GEuk0Qfk?si=ASaaHh63CYnEno9G"
            },
            {
                name: "Use a VPN on Public Wi-Fi",
                shortDesc: "Encrypt your connection whenever using public hotspots.",
                fullDesc: "Public Wi-Fi networks (at cafes, airports) are often insecure. Use a Virtual Private Network (VPN) to encrypt all your internet traffic, preventing Eavesdropping Attacks and Man-in-the-Middle attacks.",
                videoLink:"https://youtu.be/nHWT59HZk10?si=EuuP9wLbRp_l9xfg"
            },
            {
                name: "Limit Personal Information Sharing",
                shortDesc: "Share minimal personal details on social media and unknown websites.",
                fullDesc: "Be cautious about what you post online. Attackers use personal details (like pet names, birthdates, or hometowns) shared on social media to guess security questions or launch targeted spear phishing attacks.",
                videoLink:"https://youtu.be/yrjT8m0hcKU?si=GbptO3kTNUaM_boM"
            },
            {
                name: "Disable Bluetooth When Not in Use",
                shortDesc: "Turn off Bluetooth to reduce the risk of unauthorized connections.",
                fullDesc: "Keeping Bluetooth on unnecessarily creates an open wireless doorway to your device. Disable it in public places to prevent potential connections from malicious nearby devices.",
                videoLink:"https://youtu.be/_pl58rBSraM?si=c2-tIk26B640kzcZ"
            },
            {
                name: "Delete Unused Accounts and Apps",
                shortDesc: "Close or delete old accounts and uninstall apps you no longer use.",
                fullDesc: "Inactive accounts are potential liability risks. Deleting them and uninstalling unused apps reduces your digital footprint and minimizes the attack surface available to hackers.",
                videoLink:"https://youtu.be/gKF5Sgrntus?si=4YPNcJqtglJMvjo5"
            },
            {
                name: "Review Account Permissions",
                shortDesc: "Regularly check and restrict the access permissions of apps and software.",
                fullDesc: "Check which apps have access to your camera, microphone, location, and contacts. Grant only the minimum permissions necessary for an app to function to limit what data a compromised app can steal.",
                videoLink:"https://youtu.be/9KUsDed6Bd8?si=0ncvsIa0b_KEDx-O"
            },
            {
                name: "Use Encrypted Messaging",
                shortDesc: "Communicate using end-to-end encrypted messaging services.",
                fullDesc: "For sensitive communications, use messaging apps that offer end-to-end encryption. This ensures that only the sender and the intended recipient can read the message, even if data is intercepted.",
                videoLink:"https://youtu.be/TImdsUglGv4?si=R_FTJYLTATQLh-Ed"
            },
            {
                name: "Avoid Shady Downloads",
                shortDesc: "Only download software from official, verified app stores and vendor websites.",
                fullDesc: "Avoid software downloads from third-party sites, torrents, or suspicious email attachments, as these are primary vectors for Trojans, viruses, and other malware.",
                videoLink:"https://youtu.be/bnFA7Uv9_ZA?si=VYCRlFF9lopaeNSQ"
            },
            {
                name: "Monitor Your Credit Reports",
                shortDesc: "Regularly check credit reports for unauthorized activity.",
                fullDesc: "Checking your credit report frequently helps you spot early signs of identity theft or financial fraud resulting from a data breach or Corporate Account Takeover (CATO).",
                videoLink:"https://youtu.be/vLUcekKecTc?si=mA_ZRrjQXr0PUw1k"
            },
            {
                name: "Clear Browser History and Cookies",
                shortDesc: "Periodically clear browsing data to remove tracking cookies.",
                fullDesc: "Clearing cookies and cache helps prevent extensive online tracking used by advertisers and reduces the amount of data saved on your device that could be exploited if your browser is compromised.",
                videoLink:"https://youtu.be/M52Nd5lHUxY?si=tSlHYcdoksE_BhKk"
            },
            {
                name: "Know the Source of News",
                shortDesc: "Verify information from reputable sources to avoid misinformation campaigns.",
                fullDesc: "Cyber threats aren't just technical; they include attempts at psychological manipulation. Avoid clicking links in unverified news or social media posts to prevent falling for baiting or disinformation attacks.",
                videoLink:"https://youtu.be/Ca_0cRg1dKg?si=MvJEUboPWtsg8gFE"
            },
            {
                name: "Change IoT Device Defaults",
                shortDesc: "Immediately change default usernames and passwords on all smart devices.",
                fullDesc: "Internet of Things (IoT) devices (smart TVs, security cameras, smart locks) often come with weak default credentials. Failing to change these makes them easy targets for attackers to form malicious botnets.",
                videoLink:"https://youtu.be/7zWVxrjjIpE?si=D3qfsP5aAVba8KFg"
            },
            {
                name: "Physically Secure Your Devices",
                shortDesc: "Use screen locks and never leave devices unattended in public.",
                fullDesc: "A cyber threat can be physical. Always use a strong PIN or biometric lock on your phone and laptop, and avoid leaving your devices unattended where they could be easily stolen or tampered with.",
                videoLink:"https://youtu.be/O0SOkl29FBo?si=pL0OA-u00pTlM5DK"
            },
            {
                name: "Segment Critical Networks",
                shortDesc: "Separate your most critical data and devices onto a dedicated network.",
                fullDesc: "For businesses or high-security home setups, network segmentation prevents an attacker who compromises one device (like an IoT camera) from having direct access to more valuable devices (like a financial server or main computer).",
                videoLink:"https://youtu.be/6dghYSZzcF8?si=gxAenWXewqzf1DQ2"
            }
        ];

        const listContainer = document.getElementById('tipsContainer'); // Updated ID to tipsContainer
        const modalOverlay = document.getElementById('threatModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        const closeModalBtn = document.getElementById('closeModal');
        const modalVideoLink = document.getElementById('modalVideoLink');

        // Function to render the list items
        function renderTips() {
            cyberSafetyData.forEach((tip, index) => {
                const listItem = document.createElement('li');
                listItem.innerHTML = `
                    <h3>${index + 1}. ${tip.name}</h3>
                    <p>${tip.shortDesc}</p>
                    <button class="read-more-btn" data-tip-index="${index}">Read More</button>
                `;
                listContainer.appendChild(listItem);
            });
        }

        // Event listener for the "Read More" buttons (using event delegation)
        listContainer.addEventListener('click', function(event) {
            if (event.target.classList.contains('read-more-btn')) {
                const tipIndex = event.target.dataset.tipIndex;
                const tip = cyberSafetyData[tipIndex];
                
                modalTitle.textContent = tip.name;
                modalDescription.textContent = tip.fullDesc;
                modalVideoLink.href = tip.videoLink;
                
                modalOverlay.classList.add('active'); // Show modal
            }
        });

        // Event listener for closing the modal
        closeModalBtn.addEventListener('click', function() {
            modalOverlay.classList.remove('active'); // Hide modal
        });

        // Close modal if user clicks outside of the content
        modalOverlay.addEventListener('click', function(event) {
            if (event.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });

        // Initial render when the page loads
        renderTips();