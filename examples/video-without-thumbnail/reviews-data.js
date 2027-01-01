// Tastymonials: edit this file to change what the iPhone scrolls through.
// Review text below is copied verbatim from Sri Sai Computers' Google reviews.
//
// To swap in other reviews: replace, add or remove items in `reviews` (max 10 are shown).
//   name   - display name (as shown on Google, shortened)
//   stars  - 1 to 5
//   date   - shown as written on Google (e.g. "3 months ago")
//   tags   - optional chips (service, city, ...). Only add what the review states.
//   gender - "male", "female" or "" for the neutral icon shown before the name. Never guess it
//            from a name: use what the reviewer stated, or what you know.
//   text   - the review, word for word
// Speed: `secondsPerReview` (bigger = slower). Loop length = reviews x secondsPerReview.
// Photos: add `logo: "<image url>"` and `photos: ["<image url>", ...]` to show a header strip.
window.TASTYMONIALS = {
  title: "What our customers say",
  rating: "4.9",
  sourceLabel: "Google review",
  secondsPerReview: 12,
  reviews: [
    { name: "Vidya", gender: "female", stars: 5, date: "3 months ago", tags: ["Password recovery"],
      text: "I forgot my laptop password and he recovered it in 20 mins with minimal fee. Will definitely recommend for any issue related to laptops." },
    { name: "G. S.", gender: "", stars: 5, date: "7 months ago", tags: ["SSD upgrade"],
      text: "Recently, I changed the SSD on my HP laptop. He guided me really well and is a very knowledgeable person. The price was affordable, and the service was genuine. Thank you!" },
    { name: "Shrisaran", gender: "male", stars: 5, date: "a month ago", tags: ["Repair"],
      text: "He was very genuine on what the issue was and resolved at the earliest. I would highly recommend this shop to anyone who has any electronics issues with my complete assurance" },
    { name: "Anthony D.", gender: "male", stars: 5, date: "a year ago", tags: ["Windows 11 upgrade"],
      text: "Ukesh helped me address issues which I faced during my Windows 11 upgrade on my PC. He has in-depth knowledge and has a solution for any problems with computers. I will definitely recommend him to anyone with any issues with Computers." },
    { name: "Arun P.", gender: "male", stars: 5, date: "a year ago", tags: ["Gaming mouse"],
      text: "Had issues in gaming mouse and requested help with ukesh for fix.. He was so kind and genuine. he fixed the issues by replacing digikey, Reasonable price for service too.." },
    { name: "Silent T.", gender: "", stars: 5, date: "3 years ago", tags: ["SSD install"],
      text: "I got an SSD installed with him in my laptop. The work was done very quickly. Then I had a small issue for which i had to go back to, which was attended quickly. I insisted for him to take some money but he didn't. The service is very affordable too. Finally I think I found a reliable guy for my PC/ laptop stuff." },
    { name: "Dhivakar", gender: "male", stars: 5, date: "a year ago", tags: ["Laptop service"],
      text: "The way he handled the service for my laptop is so perfect. He is a very friendly and knowledgeable person. Definitely go to him for your PC & Laptop to service." },
    { name: "Jeevakumar M.", gender: "male", stars: 5, date: "3 years ago", tags: ["Laptop service"],
      text: "Very professional and work is perfect as per the commitment provided. I was looking for a good service and finally ended up with Sri Sai computers and laptop. Communication was also good. Thanks for your service" }
  ]
};
