/**
 * copyright 2025 JayMadhvi
 * license Apache 2.0
 */

import ReviewCard from "./ReviewCard";

const reviews = [
    {
        content: 'Exceptional web development! Delivered a seamless, responsive site with clean code and great UX.',
        name: 'Sophia Ramirez',
        imgSrc: '/images/people-1.jpg',
        company: 'PixelForge'
    },
    {
        content: 'Impressive work! Fast loading times, intuitive design, and flawless backend integration. Highly recommend.',
        name: 'Ethan Caldwell',
        imgSrc: '/images/people-2.jpg',
        company: 'NexaWave'
    },
    {
        content: 'Outstanding developer! Built a robust site with perfect functionality. Efficient and detail-oriented.',
        name: 'Liam Bennett',
        imgSrc: '/images/people-3.jpg',
        company: 'CodeCraft'
    },
    {
        content: 'Creative and skilled! Produced a modern, user-friendly site that exceeded expectations. Great communication.',
        name: 'Noah Williams',
        imgSrc: '/images/people-4.jpg',
        company: 'BrightWeb'
    },
    {
        content: 'Professional work! Delivered on time, with a polished design and smooth user experience. Top-notch developer.',
        name: 'Ava Thompson',
        imgSrc: '/images/people-5.jpg',
        company: 'TechMosaic'
    },
    {
        content: 'Excellent project execution! High-quality code, responsive design, and exceptional problem-solving skills.',
        name: 'Jonathan',
        imgSrc: '/images/people-6.jpg',
        company: 'Skyline Digital'
    }
];

const Review = () => {
    return (
        <section id="reviews" className="section">
            <div className="container">
                <h2 className="headline-1 mb-8">Excited to hear from my future collaborators! Stay tuned for testimonials as I work on amazing projects.
                </h2>
               {/**
                * 
                <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
                    {reviews.map(({ company, imgSrc, name, content, classes }, key) => (
                        key={key}
                        <ReviewCard
                        name={name}
                        imgSrc={imgSrc}
                        company={company}
                        content={content}
                        />
                    ))}
                </div>
                        */}
            </div>
        </section>
    )
}

export default Review
