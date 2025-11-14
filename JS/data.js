const questionsData = [
    { id: 1, text: "Do you use the same password for multiple accounts ?", image: "images/Charts/Q1.jpg", summary: `The data addressing the question, "Do you use the same password for multiple accounts?", reveals a significant and risky inconsistency in security behavior among respondents. A slight majority of participants, accounting for 51.1\%, admit to recycling passwords across different accounts. However, a very close 48.9\% reported using unique passwords. This near-even split indicates a high prevalence of poor password practices, meaning roughly half of the user base is vulnerable to cascading security breaches should one of their accounts be compromised. `},
    { id: 2, text: "How often do you update your software or apps ?", image: "images/Charts/Q2.jpg", summary: `The survey results on how often software and apps are updated show that most respondents delay security maintenance.The largest group, nearly half at 46.7\%, updates "Within a few days" of an update release. A further 26.7\% wait even longer, updating "After a few weeks." Only one-fifth of users (20\%) update "Immediately," which is the most secure practice. A small but concerning 6.7\% "Never" updates their software. Overall, the data indicates a common tendency to delay security updates.`},
    { id: 3, text: "A free Wi-Fi is available in a cafe.What should you avoid doing while connected ?", image: "images/Charts/Q3.jpg", summary: `The pie chart clearly shows that users are highly aware of the risks involved in performing sensitive tasks on public Wi-Fi.An overwhelming majority of respondents, 68.9\%, correctly identified that they should avoid "Logging into online banking or shopping sites" while connected to a free cafe Wi-Fi. This indicates strong general knowledge about the dangers of transmitting personal financial information on unsecured networks. The remaining activities—watching videos (17.8\%), reading news (11.1\%), and browsing educational websites (2.2\%) are viewed as much lower risk.`},
    { id: 4, text: "Do you use 2FA(Two-Factor  Authentication) for accounts ?", image: "images/Charts/Q4.jpg", summary: `The pie chart addressing the question, "Do you use 2FA (Two-Factor Authentication) for accounts?", demonstrates that a significant majority of respondents utilize this security feature.Specifically, 66.7\% of participants answered "Yes," indicating they employ 2FA to protect their accounts. Only one-third, 33.3\%, responded "No," leaving their accounts vulnerable to password-only compromises. This finding suggests that while 2FA adoption is strong among those surveyed, a notable portion still neglects this critical layer of security.` },
    { id: 5, text: "Have you ever shared your password with someone else ?", image: "images/Charts/Q5.jpg", summary: `The survey results for the question, "Have you ever shared your password with someone else?", indicate that a majority maintains password secrecy.The largest response was "No" at 57.8\%, meaning most participants have successfully avoided sharing their credentials. However, a significant portion, 42.2\%, admitted to sharing a password at least once ("Yes"). This result suggests that while the practice of password sharing is not the majority behavior, it is common enough to be a major security vulnerability across the surveyed group.` },
    { id: 6, text: "Do you use a strong password for your online accounts ?", image: "images/Charts/Q6.jpg", summary: `The chart for the question, "Do you use a strong password for your online accounts?", shows that most participants believe they are secure, but a large number are inconsistent.A 57.8\% majority answered "Yes," indicating they generally use strong passwords. However, a significant portion, 35.6\%, admitted they only use strong passwords "Sometimes," leaving some accounts vulnerable. Only 6.7\% answered "No," confirming low overall rejection of the practice. The results highlight that while intent is good, consistency in creating strong passwords remains a major challenge.`},
    { id: 7, text: "Do you have antivirus software installed on your devices ?", image: "images/Charts/Q7.jpg", summary: `The pie chart addressing the question, "Do you have antivirus software installed on your devices?", shows that a clear majority of participants do not currently rely on traditional antivirus solutions.The largest group, at 46.7\%, answered "No," indicating they lack dedicated antivirus protection. Only 31.1\% confirmed they have it installed ("Yes"). A significant portion, 22.2\%, selected "Maybe," suggesting uncertainty or reliance on built-in operating system security features. Overall, the data points to a high level of potential vulnerability due to the low adoption of traditional security software.`},
    { id: 8, text: "Do you check the sender's email address before clicking on links in emails ?", image: "images/Charts/Q8.jpg", summary: `The pie chart addressing the question, "Do you check the sender's email address before clicking on links in emails?", shows a strong prevalence of safe practice.The vast majority, 73.3\%, answered "Yes," indicating they follow this crucial anti-phishing security step before interacting with email links. Only 26.7\% responded "No," admitting they click links without first verifying the sender's address. This high rate of vigilance suggests good awareness of email security among the participants.`},
    { id: 9, text: "Have you ever received a message on WhatsApp or SMS with a suspicious link ?", image: "images/Charts/Q9.jpg", summary: `The survey results for the question, "Have you ever received a message on WhatsApp or SMS with a suspicious link?", confirm that suspicious messages are an extremely common threat.A vast majority of 60\% of respondents confirmed they have received such messages ("Yes"). A fifth of the participants (22.2\%) have not received them ("No"), and 17.8\% were uncertain ("Maybe"). This data shows that users frequently encounter phishing attempts via messaging apps, emphasizing the need for constant vigilance against social engineering scams.`},
    { id: 10, text: "Do you believe cybercrime could affect you personally or mentally ?", image: "images/Charts/Q10.jpg", summary: `The data for the question, "Do you believe cybercrime could affect you personally or mentally?", demonstrates a strong collective awareness of the potential non-financial costs of digital attacks.An overwhelming 75.6\% of participants answered "Yes," indicating they believe cybercrime has the capacity to impact them on a personal or psychological level. An additional 20\% selected "Maybe," acknowledging the possibility of such harm. Only a negligible 4.4\% answered "No." This widespread sentiment confirms that security risks are perceived as a serious threat to mental well-being and personal life, not just finances.`},
    { id: 11, text: "Do you think your personal data could be misused if your phone is lost or stolen ?", image: "images/Charts/Q11.jpg", summary: `The pie chart addressing the question, "Do you think your personal data could be misused if your phone is lost or stolen?", demonstrates a high level of security awareness among respondents.An overwhelming 75.6% of participants answered "Yes," confirming their strong belief that losing a phone poses a direct threat of personal data misuse. Another 20% selected "Maybe," indicating some level of concern or situational uncertainty. A negligible 4.4% answered "No." This widespread perception of risk suggests users understand the necessity of physical and digital security measures for their devices.`},
    { id: 12, text: "Have you ever skipped reading the terms and conditions before installing an app ?", image: "images/Charts/Q12.jpg", summary: `The data for the question, "Have you ever skipped reading the terms and conditions before installing an app?", shows that most respondents often agree to conditions blindly.An overwhelming 62.2\% answered "Yes," admitting they skip reading the terms and conditions. While a quarter (24.4\%) were unsure or felt they might have skipped sometimes ("Maybe"), only a small minority of 13.3\% stated "No." This widespread behavior indicates a significant risk, as users are agreeing to contractual terms and data permissions without understanding them.`},
    { id: 13, text: "Have you ever expericence anything related to CyberCrime or Heard by someone eg:(Account hack,Digital frauds,etc...) ?", image: "images/Charts/Q13.jpg", summary: "The most common incidents reported involve financial and personal security breaches, including digital fraud, successful OTP scams resulting in substantial monetary loss (up to 50,000 rupees), and the hacking of social media platforms like Instagram and Facebook. Furthermore, respondents noted instances of personal harassment (mobile number misuse for fraudulent calls) and the emerging threat of AI-based manipulation. While not everyone had direct experience, the breadth of reported crimes underscores a high level of digital risk." }
];

const questionList = document.getElementById('question-list');
const dataModal = document.getElementById('data-modal');
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-image');
const modalSummary = document.getElementById('modal-summary');
const cursorGlow = document.getElementById('cursor-glow');

function showMessage(text, isError = false) {
    const messageBox = document.getElementById('message-box');
    
    messageBox.textContent = text;
    messageBox.style.backgroundColor = isError ? '#ef4444' : 'aqua';
    messageBox.style.color = isError ? 'white' : 'black';
    messageBox.style.opacity = '1';
    
    setTimeout(() => {
        messageBox.style.opacity = '0';
    }, 3000);
}

function openModal(data) {
    modalTitle.textContent = data.text;
    modalImage.src = data.image;
    modalImage.onerror = () => modalImage.src = 'https://placehold.co/600x450/0a0a0a/fff?text=Image+Load+Error';
    modalSummary.textContent = data.summary;
    
    dataModal.classList.add('active');
}

function closeModal() {
    dataModal.classList.remove('active');
}

function renderQuestions() {
    if (questionsData.length === 0) {
        questionList.innerHTML = `<p style="text-align: center; color: white; grid-column: 1 / -1;">Noquestions loaded.</p>`;
        return;
    }

    questionsData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'question-card';
        card.innerHTML = `<p>${item.text}</p>`;
        card.addEventListener('click', () => {
            openModal(item);
            showMessage(`Revealing details for question ${item.id}...`);
        });

        questionList.appendChild(card);
    });
}

document.addEventListener('mousemove', (e) => {
    if (cursorGlow) {
        let currentX = parseFloat(cursorGlow.style.left) || 0;
        let currentY = parseFloat(cursorGlow.style.top) || 0;
        
        const targetX = e.clientX;
        const targetY = e.clientY;
        const lerpFactor = 0.15; 

        cursorGlow.style.left = `${currentX + (targetX - currentX) * lerpFactor}px`;
        cursorGlow.style.top = `${currentY + (targetY - currentY) * lerpFactor}px`;
        
        const target = e.target.closest('button, .question-card');
        if (target) {
             cursorGlow.style.width = '80px';
             cursorGlow.style.height = '80px';
             cursorGlow.style.opacity = '1';
        } else {
             cursorGlow.style.width = '150px';
             cursorGlow.style.height = '150px';
             cursorGlow.style.opacity = '0.9';
        }
    }
});

document.addEventListener('DOMContentLoaded', renderQuestions);

window.closeModal = closeModal;
