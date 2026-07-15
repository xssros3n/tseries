interface ArticleData {
  title: string;
  date: string;
  category: string;
  image: string;
  content: string;
}

const articles: Record<string, ArticleData> = {
  "dhamaal-4-worldwide-box-office": {
    title: "Dhamaal 4 Worldwide Box Office crosses Rs. 100 crore mark globally in 4 days",
    date: "July 14, 2026 - 10:59 hrs IST",
    category: "Box Office",
    image: "https://www.tseries.com/sites/default/files/Dhamaal-4-Worldwide.jpeg",
    content:
      "Dhamaal 4 has crossed an important milestone at the worldwide box office, breaching the Rs. 100 crore mark within four days of its release. The comedy entertainer has amassed Rs. 102.58 crore gross globally by the end of Monday.<br><br>The Ajay Devgn-starrer has collected Rs. 73.33 crore nett at the India box office, which translates into a domestic gross total of Rs. 87.30 crore. The film has additionally earned Rs. 15.28 crore gross from the overseas markets.<br><br>Dhamaal 4 began its theatrical run by collecting Rs. 13.72 crore on Friday. It witnessed a significant jump of 63.85% on Saturday, earning Rs. 22.48 crore, followed by another increase on Sunday, when it collected Rs. 28.15 crore. After an impressive opening weekend, the film collected Rs. 8.18 crore on its first Monday, taking its four-day India nett total to Rs. 73.33 crore.",
  },
  "dada-release-may-14-2027": {
    title: "Dada to release on May 14, 2027: Rajkummar Rao brings Sourav Ganguly's historic Lord's moment to life",
    date: "July 9, 2026 - 15:47 hrs IST",
    category: "Cinema",
    image: "https://www.tseries.com/sites/default/files/Rajkummar-Rao-in-Dada-biopic.jpeg",
    content:
      "The makers of Dada: The Sourav Ganguly Story have unveiled the first-look poster of the much-awaited biographical drama on the occasion of former India captain Sourav Ganguly's birthday. Along with the release date announcement, the team shared the poster which recreates Ganguly's iconic Lord's balcony moment.<br><br>Rajkummar Rao transforms into the cricketing legend in what promises to be one of the most anticipated biopics in Indian cinema. The film traces Ganguly's journey from a young boy with a dream to becoming one of India's most successful cricket captains.",
  },
  "exclusive-dhamaal-4-preponed": {
    title: "EXCLUSIVE: Dhamaal 4 preponed; to release on July 10 instead of July 17",
    date: "June 12, 2026 - 15:00 hrs IST",
    category: "Exclusive",
    image: "https://www.tseries.com/sites/default/files/EXCLUSIVE-Dhamaal-4-preponed-to-release-on-July-10-instead-of-July-17.jpeg",
    content:
      '2 weeks ago, Source, reported a breaking news that Alpha, starring Alia Bhatt and Sharvari, will release on July 3 instead of July 10. We have now heard that the makers of Dhamaal 4 have also decided to prepone their release.<br><br>A source close to the film revealed, "Dhamaal 4 was originally scheduled to arrive in cinemas on July 17. It\'ll now release a week earlier, on July 10. There has been buzz in the trade that Alpha is releasing on July 3. So, the July 10 slot is now vacant and hence, the makers of Dhamaal 4 decided to take up the date."<br><br>Directed by Indra Kumar, Dhamaal 4 brings back the franchise\'s core cast, including Ajay Devgn, Riteish Deshmukh, Arshad Warsi, Sanjay Mishra, and Jaaved Jaaferi.',
  },
  "box-office-estimate-pati-patni": {
    title: "Box Office Estimate Day 1: Pati Patni Aur Woh Do takes an average start; collects Rs 3.75 crores",
    date: "May 16, 2026 - 12:14 hrs IST",
    category: "Box Office",
    image: "https://www.tseries.com/sites/default/files/Box-Office-Estimate-Day-1-Pati-Patni-Aur-Woh-Do-takes-an-average-start-Ayushmann-Khurrana-starrer-collects-Rs-3.75-crores.jpg",
    content:
      "The Ayushmann Khurrana-led Pati Patni Aur Woh Do has opened poorly at the Indian box office with early estimates indicating Friday collections in the range of Rs 3.5 crore to Rs 4 crore. The comic entertainer, which released alongside other regional titles, failed to attract significant footfalls in its opening day.<br><br>Despite the low opening, trade analysts remain optimistic about the film's weekend growth potential, given the positive word-of-mouth and the star power of Ayushmann Khurrana.",
  },
  "exclusive-tseries-jungle-trailer": {
    title: "T-Series plans never-seen-before jungle-themed trailer launch for Pati Patni Aur Woh Do",
    date: "April 30, 2026 - 13:01 hrs IST",
    category: "Exclusive",
    image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23665.jpg",
    content:
      "The teaser of Pati Patni Aur Woh Do was launched on April 20 and got a massive response. Motivated by its response and keeping the theme and setting of the film in mind, the makers of the comic entertainer have planned a never-seen-before jungle-themed trailer launch at Sanjay Gandhi National Park on May 2.",
  },
  "ayushmann-khurrana-pati-patni": {
    title: 'Ayushmann Khurrana on Pati Patni Aur Woh Do: "I found Prajapati to be honest"',
    date: "April 29, 2026 - 17:02 hrs IST",
    category: "Interview",
    image: "https://www.tseries.com/sites/default/files/620x450-1247188.jpg.jpeg",
    content:
      'The buzz around Pati Patni Aur Woh Do is rapidly growing, with its songs climbing the charts and the teaser receiving an enthusiastic response from audiences.<br><br>"I found Prajapati to be honest and whose intentions are clean," said Ayushmann, describing his character in the comic entertainer.',
  },
  "operation-sindoor-anniversary": {
    title: "Operation Sindoor makers remember victims on first anniversary of Pahalgam attack",
    date: "April 23, 2026 - 10:58 hrs IST",
    category: "Industry",
    image: "https://www.tseries.com/sites/default/files/Operation-Sindoor-makers-mark-one-year-of-pahalgam-attack.jpeg",
    content:
      "On the first anniversary of the Pahalgam attack, filmmaker Vivek Ranjan Agnihotri and music label T-Series shared emotional tributes remembering the victims of the tragedy that shook the country in 2025.",
  },
  "nora-fatehi-sajan-re": {
    title: "Nora Fatehi drops electrifying 'Sajan Re' teaser, kicking off her international I-Pop project",
    date: "April 20, 2026",
    category: "Exclusive",
    image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23626.jpg",
    content:
      "Nora Fatehi has dropped the electrifying teaser of her upcoming track 'Sajan Re', officially kicking off the rollout of her much-anticipated international I-Pop project.",
  },
  "tseries-fraud-alert": {
    title: "T-Series issues urgent fraud alert after fake emails promise music video opportunities",
    date: "April 18, 2026",
    category: "Industry",
    image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23608.jpg",
    content:
      "T-Series has issued an official public warning after becoming aware of alleged fraudulent activities involving the misuse of the company's name and identity.",
  },
  "border-2-update": {
    title: "Border 2: Filmmakers lock the final cast; shooting to begin in Ladakh this September",
    date: "April 12, 2026",
    category: "Cinema",
    image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-19927.jpg",
    content:
      "The much-anticipated sequel Border 2 is finally taking shape with the filmmakers locking the final cast. The war drama is set to begin shooting in Ladakh this September.",
  },
  "baaghi-4-box-office": {
    title: "Baaghi 4 roars at the box office: Tiger Shroff starrer crosses Rs. 200 crore worldwide",
    date: "March 28, 2026",
    category: "Box Office",
    image: "https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg",
    content:
      "Baaghi 4 continues its dominant run at the box office, crossing the Rs. 200 crore mark worldwide. The action entertainer has become the highest-grossing film of the franchise.",
  },
  "tseries-milestone-billion-views": {
    title: "T-Series crosses 1 billion monthly views on YouTube for the 5th consecutive year",
    date: "March 15, 2026",
    category: "Industry",
    image: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23414.jpg",
    content:
      "T-Series has achieved a remarkable milestone, crossing 1 billion monthly views on YouTube for the fifth consecutive year, cementing its position as the most-watched music label globally.",
  },
};

export type { ArticleData };
export { articles };
