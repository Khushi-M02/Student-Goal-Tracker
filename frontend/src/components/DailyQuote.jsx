import React from "react";

const quotes = [
    { text: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
    { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { text: "Your future is created by what you do today, not tomorrow.", author: "Robert Kiyosaki" },
    { text: "Dream big, start small, but most importantly, start.", author: "Simon Sinek" },
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { text: "Little progress each day adds up to big results.", author: "" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { text: "Don't limit your challenges. Challenge your limits.", author: "" },
    { text: "Push yourself, because no one else is going to do it for you.", author: "" },
    { text: "Your only limit is your mind.", author: "" },
    { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "" },
    { text: "Stay focused. Stay determined. Never give up.", author: "" },
    { text: "Every accomplishment starts with the decision to try.", author: "John F. Kennedy" },
    { text: "Education is the most powerful weapon you can use to change the world.", author: "Nelson Mandela" },
    { text: "Learning never exhausts the mind.", author: "Leonardo da Vinci" },
    { text: "The beautiful thing about learning is nobody can take it away from you.", author: "B.B. King" },
    { text: "Work hard in silence. Let your success make the noise.", author: "Frank Ocean" },
    { text: "Don't stop until you're proud.", author: "" },
    { text: "Difficult roads often lead to beautiful destinations.", author: "" },
    { text: "A little progress is better than no progress.", author: "" },
    { text: "You are capable of amazing things.", author: "" },
    { text: "Make today so awesome that yesterday gets jealous.", author: "" },
    { text: "Focus on the step in front of you, not the whole staircase.", author: "" },
    { text: "Discipline is choosing what you want most over what you want now.", author: "" },
    { text: "One day or day one. You decide.", author: "" },
    { text: "Your goals are the roadmap to your dreams.", author: "" },
    { text: "Be stronger than your excuses.", author: "" },
    { text: "Keep going. Everything you need will come to you at the perfect time.", author: "" }
];

function DailyQuote() {
    const today = new Date();

    const start = new Date(today.getFullYear(), 0, 0);

    const dayNumber = Math.floor(
        (today - start) / (1000 * 60 * 60 * 24)
    );

    const quoteIndex = dayNumber % quotes.length;

    const quote = quotes[quoteIndex];

    return (
        <div className="daily-quote-card">

            <div className="quote-icon">
                ❝
            </div>

            <div className="quote-content">

                <span className="quote-label">
                    DAILY MOTIVATION
                </span>

                <h2>
                    A Little Motivation for Today 💜
                </h2>

                <p className="quote-text">
                    "{quote.text}"
                </p>

                {quote.author && (
                    <p className="quote-author">
                        — {quote.author}
                    </p>
                )}

                <div className="quote-footer">
                    Believe in yourself. Keep moving forward!
                </div>

            </div>

        </div>
    );
}

export default DailyQuote;
