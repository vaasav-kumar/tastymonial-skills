// Tastymonials: edit this file to change what the iPhone scrolls through.
// Review text below is copied verbatim from the business's Google reviews.
//
// To swap in other reviews: replace, add or remove items in `reviews`.
//   name   - display name (first name + last initial is the default)
//   stars  - 1 to 5
//   date   - shown as written on Google (e.g. "3 months ago")
//   tags   - optional chips (service, city, ...). Only add what the review states.
//   gender - "male", "female" or "" for the neutral icon shown before the name. Never guess it
//            from a name: use what the reviewer stated, or what you know.
//   text   - the review, word for word
// Speed: `secondsPerReview` (bigger = slower). Loop length = reviews x secondsPerReview.
window.TASTYMONIALS = {
  title: "What our patients say",
  // Header images, linked from the business's Google photos (not copied to disk).
  // Swap in any image URLs. If a link stops working, that image is simply hidden.
  logo: "https://lh6.googleusercontent.com/-mifweJpqIEw/AAAAAAAAAAI/AAAAAAAAAAA/pZSZzvLgiPg/s160-c-k-mo/photo.jpg",
  photos: [
    "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5wBg-_yWFBtJZSQqClD8J7bKMo4cRl5rt6f17IFJfrZHroXmo_kXsxAY93XYNRs_wuhQ4Nbf1Jef8mKh9cP0C6x6CJt5JQ_JeayHvhEo7Vs3X6PxoEE1F0_dwNZwUSwMG5-u3qsCjngzRQ=w600-h400-n-k-no",
    "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5bGTuFAyUyW5pM0GYF5fdB41I2CKMOQYrlVXQgj4Lwoe4iXDigb8IvlCQ--9z7FbVnJry1Rw7KasDOHlc9ky1n-lSU6egkG-NZyVaVqKoaaQVCQ0U0pDe9m1mtylLGlcQgQF5xk78psVLP=w600-h400-n-k-no"
  ],
  rating: "5.0",
  sourceLabel: "Google review",
  secondsPerReview: 12,
  reviews: [
    { name: "N S K.", gender: "", stars: 5, date: "3 months ago", tags: ["Panchakarma"],
      text: "I had panchakarma therapy at HARSHA VEDIC AYURVEDA CLINIC AND WELLNESS CENTER. Dr Harsita madam guided me on prakriti assessment, lifestyle guidance, yoga, meditation and Diet guidance. Small clinic but well organised. Therapist is also very Good. Overall Very Good. Must visit for therapy and consultation." },
    { name: "Anish N.", gender: "male", stars: 5, date: "3 months ago", tags: ["Consultation"],
      text: "Excellent consultation and very good service at Harsha Vedic Ayurveda Clinic & Wellness Center. The clinic is clean, peaceful, and very well maintained. Overall, a very pleasant experience. Highly recommended!" },
    { name: "Gautam G.", gender: "male", stars: 5, date: "3 months ago", tags: ["Consultation"],
      text: "Very good Ayurvedic clinic with a calm and pleasant atmosphere. Dr. Harsita explained everything clearly and made the consultation very comfortable." },
    { name: "Vinotha M.", gender: "female", stars: 5, date: "4 months ago", tags: ["Pharmacy"],
      text: "Exceptional doctor. Visited harsha vedic pharmacy nd had a very good experience. The medicines were well explained, the services was quick nd friendly and Dr Harsita was very helpful in explaining each medicine." },
    { name: "Praveen K.", gender: "male", stars: 5, date: "2 days ago", tags: ["Consultation"],
      text: "Excellent experience! The doctor is friendly, knowledgeable and explains everything clearly. Very good care and a holistic approach to health. Highly recommend this Ayurveda clinic👍👍" },
    { name: "Gowsalya D.", gender: "female", stars: 5, date: "a month ago", tags: ["Panchakarma", "Pharmacy"],
      text: "Excellent place to have panchakarma treatment. They have Consultation, Pharmacy and Treatment all together at one place. Thankyou Dr Harsita." },
    { name: "Roshan K.", gender: "male", stars: 5, date: "3 weeks ago", tags: ["Abhyanga"],
      text: "Had a wonderful Abhyanga experience at Harsha Vedic. The therapy was done carefully and the overall environment was very comfortable." },
    { name: "Aravind R.", gender: "male", stars: 5, date: "3 months ago", tags: ["Consultation", "Pharmacy"],
      text: "Had my consultation and therapy at Harsha Vedic and also got the prescribed medicines from their pharmacy. Very convenient and well organized." }
  ]
};
