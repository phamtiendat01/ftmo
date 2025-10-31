import React from "react";
import styles from "./TestimonialCard.module.css";
import QuoteMarks from "./QuoteMarks";

type Props = {
    avatarUrl: string;
    name: string;
    title: string;
    content: string[];
    reverse?: boolean; // ✅ Thêm option để đảo vị trí
};

const TestimonialCard: React.FC<Props> = ({
    avatarUrl,
    name,
    title,
    content,
    reverse = false,
}) => {
    return (
        <article
            className={`${styles.card} ${reverse ? styles.reverse : ""}`}
            aria-labelledby="testimonial-title"
        >
            {/* Quote mark (trái hoặc phải tùy reverse) */}
            <div className={styles.quoteMark} aria-hidden>
                <QuoteMarks reverse={!reverse} />
            </div>

            {/* Nội dung chính */}
            <div className={styles.header}>
                <div className={styles.avatarWrap}>
                    <img src={avatarUrl} alt={`${name} avatar`} className={styles.avatar} style={{
                        maxWidth: '120px',maxHeight: '120px', borderRadius: '50%'
                    }} />
                </div>

                <div className={styles.meta}>
                    <h3 id="testimonial-title" className={styles.name}>{name}</h3>
                    <p className={styles.role}>{title}</p>
                    <div className={styles.underline} aria-hidden />
                </div>
            </div>

            <div className={styles.body}>
                {content.map((paragraph, index) => (
                    <p key={index} className={styles.text}>{paragraph}</p>
                ))}
            </div>

            <footer className={styles.footer + reverse ? ' reverse': "" } aria-hidden>
                <div className={styles.dots}>
                    <span className={styles.dot} />
                    <span className={styles.dot} />
                    <span className={styles.dot} />
                </div>
            </footer>
        </article>
    );
};

export default TestimonialCard;
